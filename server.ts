import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const MODEL_NAME = 'gemini-4-hydrogen';

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function handleAiError(err: unknown, res: express.Response) {
  console.error('Gemini API error:', err);
  const message = err instanceof Error ? err.message : 'Lỗi không xác định khi gọi Gemini AI.';
  const status =
    message.includes('API_KEY') || message.includes('403') || message.includes('PERMISSION_DENIED')
      ? 401
      : message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
      ? 429
      : 500;

  let friendlyMessage = 'Không thể kết nối với trợ lý AI lúc này. Vui lòng thử lại sau hoặc dùng ngân hàng câu hỏi có sẵn.';
  if (status === 401) {
    friendlyMessage = 'Khóa API Gemini chưa được cấu hình hợp lệ trong Settings > Secrets.';
  } else if (status === 429) {
    friendlyMessage = 'Hệ thống AI đang quá tải hoặc vượt hạn mức lượt gọi. Vui lòng đợi giây lát rồi thử lại.';
  }

  res.status(status).json({
    error: friendlyMessage,
    details: message,
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '25mb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    const ai = getAiClient();
    res.json({
      status: 'ok',
      aiConfigured: Boolean(ai),
      model: MODEL_NAME,
    });
  });

  // 1. AI Chat Assistant
  app.post('/api/ai/chat', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Bạn vẫn có thể sử dụng đầy đủ thư viện bài học và ngân hàng câu hỏi có sẵn.',
      });
      return;
    }

    try {
      const { message, history = [], textbookContext = '', studentContext = '' } = req.body as {
        message: string;
        history?: Array<{ role: 'user' | 'model'; text: string }>;
        textbookContext?: string;
        studentContext?: string;
      };

      if (!message || !message.trim()) {
        res.status(400).json({ error: 'Vui lòng nhập nội dung câu hỏi.' });
        return;
      }

      const systemInstruction = `Bạn là AI STUDY ASSISTANT – trợ lý học tập thông minh môn Giáo dục Kinh tế và Pháp luật 10 (bộ sách Kết nối tri thức với cuộc sống) của Trường THCS, THPT Ngôi Sao.

NGUYÊN TẮC BẮT BUỘC:
1. Trả lời 100% bằng tiếng Việt chuẩn mực, dễ hiểu, phù hợp với học sinh lớp 10.
2. Luôn bám sát nội dung Sách giáo khoa (SGK) Giáo dục Kinh tế và Pháp luật 10 được cung cấp dưới đây.
3. TUYỆT ĐỐI KHÔNG tự bịa nội dung bài học, tên điều luật không có trong tài liệu, hoặc suy diễn ngoài SGK. Nếu học sinh hỏi về bài học chưa có nội dung chi tiết trong tài liệu PDF (ví dụ Bài 12 đến Bài 21 khi chưa tải bản PDF đầy đủ), phải thông báo rõ ràng: "Tài liệu SGK hiện tại chưa có nội dung chi tiết của bài học này. Em hãy tải lên bản PDF SGK đầy đủ trong mục Thư viện bài học hoặc Cài đặt để trợ lý hỗ trợ chính xác nhất."
4. Khi học sinh hỏi gợi ý ôn tập, hãy căn cứ vào kết quả học tập thực tế được cung cấp (nếu có).

${studentContext ? `THÔNG TIN HỌC SINH & KẾT QUẢ HỌC TẬP:\n${studentContext}\n` : ''}
${textbookContext ? `NGỮ CẢNH SÁCH GIÁO KHOA HIỆN CÓ:\n${textbookContext}` : ''}`;

      const contents = [
        ...history.slice(-10).map((item) => ({
          role: item.role,
          parts: [{ text: item.text }],
        })),
        {
          role: 'user' as const,
          parts: [{ text: message }],
        },
      ];

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents,
        config: {
          systemInstruction,
        },
      });

      res.json({
        reply: response.text ?? 'Xin lỗi, trợ lý chưa tạo được phản hồi phù hợp.',
      });
    } catch (err) {
      handleAiError(err, res);
    }
  });

  // 2. AI Summarize Lesson
  app.post('/api/ai/summarize', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Đang hiển thị bản tóm tắt chuẩn từ dữ liệu SGK.',
      });
      return;
    }

    try {
      const { lessonTitle, topicTitle, lessonContent } = req.body as {
        lessonTitle: string;
        topicTitle: string;
        lessonContent: string;
      };

      if (!lessonContent || lessonContent.trim().length < 30) {
        res.status(400).json({
          error: 'Bài học này chưa có đủ nội dung từ SGK PDF để AI tóm tắt. Vui lòng tải lên tài liệu SGK trước.',
        });
        return;
      }

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: `Hãy tóm tắt bài học "${lessonTitle}" (${topicTitle}) CHỈ DỰA TRÊN nội dung sách giáo khoa sau đây. Không thêm kiến thức ngoài tài liệu:\n\n${lessonContent}`,
        config: {
          systemInstruction:
            'Bạn là chuyên gia sư phạm môn Giáo dục Kinh tế và Pháp luật 10. Trả về JSON đúng cấu trúc, 100% tiếng Việt, bám sát tuyệt đối tài liệu SGK được cung cấp.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              coreKnowledge: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Danh sách các luận điểm kiến thức cốt lõi của bài học.',
              },
              concepts: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    term: { type: Type.STRING },
                    definition: { type: Type.STRING },
                  },
                  required: ['term', 'definition'],
                },
                description: 'Các khái niệm và định nghĩa quan trọng trong bài.',
              },
              mustRemember: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Nội dung cần ghi nhớ ngắn gọn, súc tích.',
              },
              practicalExamples: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Các ví dụ thực tiễn trích hoặc bám sát bài học.',
              },
              keywords: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Từ khóa quan trọng của bài học.',
              },
              mindMapBranches: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    children: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                  },
                  required: ['title', 'children'],
                },
                description: 'Các nhánh chính và nhánh con cho sơ đồ tư duy trực quan.',
              },
            },
            required: [
              'coreKnowledge',
              'concepts',
              'mustRemember',
              'practicalExamples',
              'keywords',
              'mindMapBranches',
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json({ summary: parsed });
    } catch (err) {
      handleAiError(err, res);
    }
  });

  // 3. AI Generate Questions (strict structure & cognitive level)
  app.post('/api/ai/generate-questions', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ.',
      });
      return;
    }

    try {
      const {
        topicId,
        topicTitle,
        lessonId,
        lessonTitle,
        lessonContent,
        counts = { nhanBiet: 2, thongHieu: 2, vanDung: 1 },
        existingQuestions = [],
      } = req.body as {
        topicId: string;
        topicTitle: string;
        lessonId: string;
        lessonTitle: string;
        lessonContent: string;
        counts?: { nhanBiet: number; thongHieu: number; vanDung: number };
        existingQuestions?: string[];
      };

      if (!lessonContent || lessonContent.trim().length < 40) {
        res.status(400).json({
          error: 'Bài học này chưa có dữ liệu SGK PDF. Không thể tạo câu hỏi vì hệ thống không tự bịa kiến thức ngoài sách giáo khoa.',
        });
        return;
      }

      const totalRequested = counts.nhanBiet + counts.thongHieu + counts.vanDung;
      if (totalRequested <= 0 || totalRequested > 30) {
        res.status(400).json({ error: 'Số lượng câu hỏi yêu cầu phải từ 1 đến 30.' });
        return;
      }

      const existingBlock =
        existingQuestions.length > 0
          ? `\nDANH SÁCH CÂU HỎI ĐÃ CÓ (TUYỆT ĐỐI KHÔNG TẠO TRÙNG LẶP NỘI DUNG):\n${existingQuestions
              .slice(0, 40)
              .map((q, idx) => `${idx + 1}. ${q}`)
              .join('\n')}`
          : '';

      const prompt = `Dựa HOÀN TOÀN vào nội dung Sách giáo khoa Giáo dục Kinh tế và Pháp luật 10 sau đây:
Chủ đề: ${topicTitle}
Bài học: ${lessonTitle}

NỘI DUNG SGK:
${lessonContent}
${existingBlock}

Hãy tạo chính xác ${totalRequested} câu hỏi trắc nghiệm 4 lựa chọn (chỉ có 1 đáp án đúng) phân bố đúng theo yêu cầu:
- ${counts.nhanBiet} câu mức độ "Nhận biết" (kiểm tra khái niệm, định nghĩa, đặc điểm nêu trong SGK)
- ${counts.thongHieu} câu mức độ "Thông hiểu" (giải thích vai trò, ý nghĩa, phân biệt, nhận xét đúng/sai)
- ${counts.vanDung} câu mức độ "Vận dụng" (tình huống thực tế kinh tế/pháp luật/đời sống vận dụng kiến thức bài học)

Mỗi câu hỏi phải có lời giải thích rõ ràng và ghi rõ nguồn kiến thức (ví dụ: "${lessonTitle} - Mục ...").`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            'Bạn là chuyên gia biên soạn đề thi Giáo dục Kinh tế và Pháp luật 10. Chỉ sử dụng kiến thức có trong tài liệu SGK được cung cấp. Trả về JSON hợp lệ.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING, description: 'Nội dung câu hỏi trắc nghiệm.' },
                optionA: { type: Type.STRING },
                optionB: { type: Type.STRING },
                optionC: { type: Type.STRING },
                optionD: { type: Type.STRING },
                correctAnswer: {
                  type: Type.STRING,
                  description: 'Chỉ trả về một ký tự: A, B, C hoặc D.',
                },
                level: {
                  type: Type.STRING,
                  description: 'Một trong ba giá trị: "Nhận biết", "Thông hiểu", "Vận dụng".',
                },
                explanation: { type: Type.STRING, description: 'Giải thích chi tiết vì sao đáp án đúng.' },
                source: { type: Type.STRING, description: 'Thông tin bài học và mục kiến thức nguồn.' },
              },
              required: [
                'question',
                'optionA',
                'optionB',
                'optionC',
                'optionD',
                'correctAnswer',
                'level',
                'explanation',
                'source',
              ],
            },
          },
        },
      });

      const rawList = JSON.parse((response.text ?? '[]').trim()) as Array<{
        question: string;
        optionA: string;
        optionB: string;
        optionC: string;
        optionD: string;
        correctAnswer: string;
        level: string;
        explanation: string;
        source: string;
      }>;

      const sanitized = rawList.map((item, idx) => {
        const ans = ['A', 'B', 'C', 'D'].includes(item.correctAnswer?.trim().toUpperCase())
          ? (item.correctAnswer.trim().toUpperCase() as 'A' | 'B' | 'C' | 'D')
          : 'A';
        const level =
          item.level === 'Thông hiểu' || item.level === 'Vận dụng' ? item.level : 'Nhận biết';
        return {
          id: `AI-${lessonId}-${Date.now()}-${idx + 1}`,
          topicId,
          topicTitle,
          lessonId,
          lessonTitle,
          question: item.question,
          options: {
            A: item.optionA,
            B: item.optionB,
            C: item.optionC,
            D: item.optionD,
          },
          correctAnswer: ans,
          level,
          explanation: item.explanation,
          source: item.source || lessonTitle,
        };
      });

      res.json({ questions: sanitized });
    } catch (err) {
      handleAiError(err, res);
    }
  });

  // 4. AI Evaluate Case Study Answer (Phân hệ 5)
  app.post('/api/ai/evaluate-case', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Hệ thống hiển thị đáp án tham khảo chuẩn từ SGK để em tự đối chiếu.',
      });
      return;
    }

    try {
      const { lessonTitle, scenario, requirement, studentAnswer, referenceAnswer, lessonContent } =
        req.body as {
          lessonTitle: string;
          scenario: string;
          requirement: string;
          studentAnswer: string;
          referenceAnswer: string;
          lessonContent: string;
        };

      if (!studentAnswer || studentAnswer.trim().length < 5) {
        res.status(400).json({ error: 'Vui lòng nhập câu trả lời của em trước khi gửi chấm.' });
        return;
      }

      const prompt = `BÀI HỌC: ${lessonTitle}
TÌNH HUỐNG: ${scenario}
YÊU CẦU: ${requirement}
KIẾN THỨC SGK LIÊN QUAN: ${lessonContent}
Ý THAM KHẢO CHUẨN: ${referenceAnswer}

CÂU TRẢ LỜI CỦA HỌC SINH:
"${studentAnswer}"

Hãy đánh giá câu trả lời của học sinh dựa trên bản chất hiểu biết và khả năng vận dụng kiến thức vào tình huống (KHÔNG đánh giá máy móc theo trùng khớp từ ngữ với đáp án mẫu).`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction:
            'Bạn là giáo viên môn Giáo dục Kinh tế và Pháp luật 10 tận tâm, chấm bài khích lệ nhưng chính xác khoa học. Trả về JSON.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              suitabilityLevel: {
                type: Type.STRING,
                description: 'Đánh giá mức độ phù hợp, ví dụ: "Hoàn thành xuất sắc", "Khá phù hợp", "Đạt yêu cầu", "Cần bổ sung thêm".',
              },
              scorePercent: {
                type: Type.NUMBER,
                description: 'Điểm đánh giá tham khảo từ 0 đến 100.',
              },
              analysis: {
                type: Type.STRING,
                description: 'Phân tích tổng quan câu trả lời của học sinh.',
              },
              correctKnowledgeApplied: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Những kiến thức học sinh đã vận dụng đúng.',
              },
              suggestionsToImprove: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Gợi ý những điểm học sinh cần bổ sung hoặc làm rõ hơn.',
              },
              referenceAnswer: {
                type: Type.STRING,
                description: 'Câu trả lời tham khảo đầy đủ, chuẩn xác theo SGK.',
              },
            },
            required: [
              'suitabilityLevel',
              'scorePercent',
              'analysis',
              'correctKnowledgeApplied',
              'suggestionsToImprove',
              'referenceAnswer',
            ],
          },
        },
      });

      const evaluation = JSON.parse((response.text ?? '{}').trim());
      res.json({ evaluation });
    } catch (err) {
      handleAiError(err, res);
    }
  });

  // 5. AI Generate 3 New Practice Cases for a Lesson
  app.post('/api/ai/generate-cases', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ.',
      });
      return;
    }

    try {
      const { lessonId, lessonTitle, lessonContent } = req.body as {
        lessonId: string;
        lessonTitle: string;
        lessonContent: string;
      };

      if (!lessonContent || lessonContent.trim().length < 40) {
        res.status(400).json({
          error: 'Bài học này chưa có đủ nội dung SGK để tạo tình huống thực hành mới.',
        });
        return;
      }

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: `Dựa trên nội dung bài học "${lessonTitle}" trong SGK:\n${lessonContent}\n\nHãy tạo 3 tình huống thực hành mới, khác với tình huống đã có, tập trung vào đời sống, kinh tế và pháp luật gắn với học sinh lớp 10.`,
        config: {
          systemInstruction:
            'Bạn là giáo viên môn Giáo dục Kinh tế và Pháp luật 10. Trả về đúng 3 tình huống dạng JSON.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: {
                  type: Type.STRING,
                  description: 'Một trong: "Kinh tế", "Pháp luật", "Đời sống".',
                },
                title: { type: Type.STRING },
                scenario: { type: Type.STRING },
                requirement: { type: Type.STRING },
                hint: { type: Type.STRING },
                referenceAnswer: { type: Type.STRING },
              },
              required: ['category', 'title', 'scenario', 'requirement', 'hint', 'referenceAnswer'],
            },
          },
        },
      });

      const raw = JSON.parse((response.text ?? '[]').trim()) as Array<{
        category: string;
        title: string;
        scenario: string;
        requirement: string;
        hint: string;
        referenceAnswer: string;
      }>;

      const cases = raw.slice(0, 3).map((item, idx) => ({
        id: `CASE-AI-${lessonId}-${Date.now()}-${idx + 1}`,
        lessonId,
        category:
          item.category === 'Pháp luật' || item.category === 'Đời sống' ? item.category : 'Kinh tế',
        title: item.title,
        scenario: item.scenario,
        requirement: item.requirement,
        hint: item.hint,
        referenceAnswer: item.referenceAnswer,
      }));

      res.json({ cases });
    } catch (err) {
      handleAiError(err, res);
    }
  });

  // 6. AI Parse Uploaded SGK PDF / Text for a Lesson
  app.post('/api/ai/parse-textbook', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ để đọc file PDF bằng AI. Bạn vẫn có thể dán trực tiếp văn bản bài học.',
      });
      return;
    }

    try {
      const { lessonTitle, topicTitle, pdfBase64, rawText } = req.body as {
        lessonTitle: string;
        topicTitle: string;
        pdfBase64?: string;
        rawText?: string;
      };

      if (!pdfBase64 && (!rawText || rawText.trim().length < 40)) {
        res.status(400).json({ error: 'Vui lòng tải lên tệp PDF hoặc nhập nội dung bài học.' });
        return;
      }

      const instructionPrompt = `Hãy trích xuất chính xác nội dung của "${lessonTitle}" (${topicTitle}) từ tài liệu sách giáo khoa được cung cấp.
TUYỆT ĐỐI KHÔNG tự bịa nội dung nếu tài liệu không chứa bài học này. Nếu tài liệu không có thông tin của "${lessonTitle}", trả về foundInDocument = false.`;

      const parts = pdfBase64
        ? [
            { inlineData: { mimeType: 'application/pdf', data: pdfBase64 } },
            { text: instructionPrompt },
          ]
        : [{ text: `${instructionPrompt}\n\nNỘI DUNG TÀI LIỆU:\n${rawText}` }];

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: { parts },
        config: {
          systemInstruction:
            'Trích xuất dữ liệu SGK Giáo dục Kinh tế và Pháp luật 10 thành JSON có cấu trúc. Không suy diễn.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              foundInDocument: { type: Type.BOOLEAN },
              objectives: { type: Type.ARRAY, items: { type: Type.STRING } },
              keyContent: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    heading: { type: Type.STRING },
                    points: { type: Type.ARRAY, items: { type: Type.STRING } },
                  },
                  required: ['heading', 'points'],
                },
              },
              concepts: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    term: { type: Type.STRING },
                    definition: { type: Type.STRING },
                  },
                  required: ['term', 'definition'],
                },
              },
              examples: { type: Type.ARRAY, items: { type: Type.STRING } },
              remember: { type: Type.ARRAY, items: { type: Type.STRING } },
              keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: [
              'foundInDocument',
              'objectives',
              'keyContent',
              'concepts',
              'examples',
              'remember',
              'keywords',
            ],
          },
        },
      });

      const extracted = JSON.parse((response.text ?? '{}').trim());
      res.json({ extracted });
    } catch (err) {
      handleAiError(err, res);
    }
  });

  // Vite middleware in dev, static serving in production
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('/{*splat}', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SMART LEARNING server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
