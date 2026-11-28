import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Loader2,
  PlusCircle,
  Send,
  Sparkles,
} from 'lucide-react';
import { aiService, buildLessonTextContext } from '../services/aiService';
import type {
  AppModule,
  CaseScenario,
  ChatMessage,
  Lesson,
  Question,
  QuizResult,
} from '../types/learning';
import { isDuplicateQuestion } from '../utils/quizMatrix';

export type AiQuickActionType = 'questions' | 'explain' | 'exam';

interface AiAssistantViewProps {
  studentName: string;
  lessons: Lesson[];
  questions: Question[];
  results: QuizResult[];
  chatHistory: ChatMessage[];
  pendingQuickAction?: AiQuickActionType | null;
  onConsumeQuickAction?: () => void;
  onSaveChatHistory: (messages: ChatMessage[]) => void;
  onAddQuestions: (newQuestions: Question[]) => number;
  onReplaceLessonCases: (lessonId: string, newCases: CaseScenario[]) => void;
  onNavigateWithLesson: (mod: AppModule, lessonId?: string) => void;
}

export const AiAssistantView: React.FC<AiAssistantViewProps> = ({
  studentName,
  lessons,
  questions,
  results,
  chatHistory,
  pendingQuickAction,
  onConsumeQuickAction,
  onSaveChatHistory,
  onAddQuestions,
  onReplaceLessonCases,
  onNavigateWithLesson,
}) => {
  const [selectedLessonId, setSelectedLessonId] = useState<string>('bai-1');
  const [inputMsg, setInputMsg] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [generatedPreview, setGeneratedPreview] = useState<Question[] | null>(null);
  const [generatedCasesPreview, setGeneratedCasesPreview] = useState<CaseScenario[] | null>(null);
  const [toolNotice, setToolNotice] = useState('');
  const [toolLoading, setToolLoading] = useState<string | null>(null);
  const consumedActionRef = useRef<AiQuickActionType | null>(null);

  const selectedLesson = lessons.find((l) => l.id === selectedLessonId) || lessons[0];

  const studentContextText = useMemo(() => {
    if (results.length === 0) {
      return `Học sinh: ${studentName || 'Chưa nhập tên'}. Chưa có bài ôn tập hoặc kiểm tra nào được lưu.`;
    }
    const avg = (results.reduce((s, r) => s + r.score, 0) / results.length).toFixed(2);
    const recent = results
      .slice(-5)
      .map(
        (r) =>
          `- ${r.type} (${r.lessonTitles.join(', ')}): ${r.score}/10 (${r.correctCount}/${r.totalQuestions} câu đúng)`
      )
      .join('\n');
    return `Học sinh: ${studentName || 'Lớp 10'}. Điểm trung bình: ${avg}/10.\nKết quả gần đây:\n${recent}`;
  }, [results, studentName]);

  const sendMessageToAi = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `MSG-U-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toISOString(),
    };

    const nextHistory = [...chatHistory, userMsg];
    onSaveChatHistory(nextHistory);
    setInputMsg('');
    setIsSending(true);

    try {
      const textbookContext = selectedLesson.hasContent
        ? buildLessonTextContext(selectedLesson)
        : `Bài học đang chọn (${selectedLesson.title}) CHƯA CÓ nội dung chi tiết trong tệp PDF SGK mẫu (chỉ có tên trong Mục lục). Không được bịa nội dung.`;

      const reply = await aiService.chat({
        message: trimmed,
        history: chatHistory.map((m) => ({ role: m.role, text: m.text })),
        textbookContext,
        studentContext: studentContextText,
      });

      const botMsg: ChatMessage = {
        id: `MSG-M-${Date.now()}`,
        role: 'model',
        text: reply,
        timestamp: new Date().toISOString(),
      };
      onSaveChatHistory([...nextHistory, botMsg]);
    } catch (err) {
      const errText = err instanceof Error ? err.message : 'Lỗi kết nối trợ lý AI.';
      const botErr: ChatMessage = {
        id: `MSG-E-${Date.now()}`,
        role: 'model',
        text: `Không thể nhận phản hồi từ AI: ${errText}`,
        timestamp: new Date().toISOString(),
      };
      onSaveChatHistory([...nextHistory, botErr]);
    } finally {
      setIsSending(false);
    }
  };

  // Action 1: [TẠO THÊM CÂU HỎI]
  const handleQuickGenerateQuestions = async () => {
    if (!selectedLesson.hasContent) {
      setToolNotice(
        `Bài "${selectedLesson.title}" chưa có dữ liệu SGK PDF. Vui lòng tải tài liệu lên trước khi tạo câu hỏi.`
      );
      return;
    }
    setToolLoading('questions');
    setToolNotice('');
    setGeneratedPreview(null);
    try {
      const qs = await aiService.generateQuestions({
        lesson: selectedLesson,
        counts: { nhanBiet: 2, thongHieu: 2, vanDung: 1 },
        existingQuestions: questions.map((q) => q.question),
      });
      const nonDups = qs.filter((q) => !isDuplicateQuestion(q.question, questions));
      setGeneratedPreview(nonDups);
      setToolNotice(
        `AI đã tạo ${nonDups.length} câu hỏi mới (không trùng lặp) bám sát ${selectedLesson.title}. Kiểm tra và nhấn "Lưu vào ngân hàng câu hỏi".`
      );
    } catch (err) {
      setToolNotice(err instanceof Error ? err.message : 'Lỗi khi tạo câu hỏi.');
    } finally {
      setToolLoading(null);
    }
  };

  // Action 2: [TẠO ĐỀ KIỂM TRA MỚI] (40-40-20 for 10 questions -> 4 NB, 4 TH, 2 VD)
  const handleQuickGenerateExam = async () => {
    if (!selectedLesson.hasContent) {
      setToolNotice(
        `Bài "${selectedLesson.title}" chưa có dữ liệu SGK PDF. Không thể tạo đề kiểm tra mới.`
      );
      return;
    }
    setToolLoading('exam');
    setToolNotice('');
    setGeneratedPreview(null);
    try {
      const qs = await aiService.generateQuestions({
        lesson: selectedLesson,
        counts: { nhanBiet: 4, thongHieu: 4, vanDung: 2 },
        existingQuestions: questions.map((q) => q.question),
      });
      const nonDups = qs.filter((q) => !isDuplicateQuestion(q.question, questions));
      const added = onAddQuestions(nonDups);
      setGeneratedPreview(nonDups);
      setToolNotice(
        `Đã tạo đề kiểm tra 10 câu mới (4 Nhận biết, 4 Thông hiểu, 2 Vận dụng) và lưu ${added} câu vào Ngân hàng câu hỏi. Em có thể mở Kiểm tra thử để làm ngay!`
      );
    } catch (err) {
      setToolNotice(err instanceof Error ? err.message : 'Lỗi khi tạo đề kiểm tra mới.');
    } finally {
      setToolLoading(null);
    }
  };

  // Action 3: [GIẢI THÍCH KIẾN THỨC]
  const handleQuickExplain = () => {
    if (!selectedLesson.hasContent) {
      sendMessageToAi(
        `Hãy cho em biết tình trạng tài liệu của ${selectedLesson.title} và hướng dẫn em cách bổ sung.`
      );
      return;
    }
    sendMessageToAi(
      `Hãy giải thích ngắn gọn, dễ hiểu những kiến thức cốt lõi và khái niệm quan trọng nhất trong ${selectedLesson.title} kèm ví dụ thực tế.`
    );
  };

  // Action 4: [TẠO CÂU HỎI THỰC HÀNH]
  const handleQuickGenerateCases = async () => {
    if (!selectedLesson.hasContent) {
      setToolNotice(
        `Bài "${selectedLesson.title}" chưa có dữ liệu SGK PDF nên không thể tạo 3 tình huống thực hành mới.`
      );
      return;
    }
    setToolLoading('cases');
    setToolNotice('');
    setGeneratedCasesPreview(null);
    try {
      const cases = await aiService.generateCases(selectedLesson);
      setGeneratedCasesPreview(cases);
      setToolNotice(
        `Đã tạo 3 câu hỏi thực hành tình huống mới cho ${selectedLesson.title}. Em có thể lưu thay thế vào mục Thực hành tình huống.`
      );
    } catch (err) {
      setToolNotice(err instanceof Error ? err.message : 'Lỗi khi tạo tình huống thực hành.');
    } finally {
      setToolLoading(null);
    }
  };

  useEffect(() => {
    if (!pendingQuickAction || consumedActionRef.current === pendingQuickAction) return;
    consumedActionRef.current = pendingQuickAction;
    if (pendingQuickAction === 'questions') {
      void handleQuickGenerateQuestions();
    } else if (pendingQuickAction === 'explain') {
      handleQuickExplain();
    } else if (pendingQuickAction === 'exam') {
      void handleQuickGenerateExam();
    }
    onConsumeQuickAction?.();
  }, [pendingQuickAction]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Panel: AI Controls & 4 Quick Action Buttons */}
      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-[#DCE6F2]">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1677D2] text-white">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#12345A]">AI STUDY ASSISTANT</h2>
              <p className="text-xs text-slate-600">
                Trợ lý học tập bám sát SGK Giáo dục Kinh tế &amp; Pháp luật 10
              </p>
            </div>
          </div>

          <div>
            <label htmlFor="ai-lesson-select" className="block text-xs font-bold text-[#12345A] mb-1">
              Ngữ cảnh bài học đang trao đổi
            </label>
            <select
              id="ai-lesson-select"
              value={selectedLessonId}
              onChange={(e) => {
                setSelectedLessonId(e.target.value);
                setToolNotice('');
              }}
              className="w-full rounded-lg border border-[#DCE6F2] bg-[#F2F7FC] px-3 py-2 text-sm text-[#12345A] focus:bg-white focus:border-[#1677D2] focus:outline-none"
            >
              {lessons.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.title} {!l.hasContent ? '(Chưa có PDF)' : ''}
                </option>
              ))}
            </select>
          </div>

          {/* 4 Required Quick Buttons */}
          <div className="space-y-2 pt-1">
            <div className="text-xs font-bold text-slate-600">Tác vụ nhanh của Trợ lý AI</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              <button
                type="button"
                onClick={handleQuickGenerateQuestions}
                disabled={toolLoading !== null}
                className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#1677D2] text-white text-xs font-bold hover:bg-[#12345A] disabled:opacity-50"
              >
                <span className="inline-flex items-center gap-2">
                  <PlusCircle className="h-4 w-4" />
                  <span>TẠO THÊM CÂU HỎI</span>
                </span>
                {toolLoading === 'questions' && <Loader2 className="h-4 w-4 animate-spin" />}
              </button>

              <button
                type="button"
                onClick={handleQuickGenerateExam}
                disabled={toolLoading !== null}
                className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#12345A] text-white text-xs font-bold hover:bg-[#1677D2] disabled:opacity-50"
              >
                <span className="inline-flex items-center gap-2">
                  <ClipboardCheck className="h-4 w-4" />
                  <span>TẠO ĐỀ KIỂM TRA MỚI</span>
                </span>
                {toolLoading === 'exam' && <Loader2 className="h-4 w-4 animate-spin" />}
              </button>

              <button
                type="button"
                onClick={handleQuickExplain}
                disabled={isSending}
                className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#0D9488] text-white text-xs font-bold hover:bg-[#0F766E] disabled:opacity-50"
              >
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  <span>GIẢI THÍCH KIẾN THỨC</span>
                </span>
              </button>

              <button
                type="button"
                onClick={handleQuickGenerateCases}
                disabled={toolLoading !== null}
                className="flex items-center justify-between px-4 py-2.5 rounded-lg border border-[#1677D2] bg-[#F2F7FC] text-[#12345A] text-xs font-bold hover:bg-[#E8F2FC] disabled:opacity-50"
              >
                <span className="inline-flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-[#1677D2]" />
                  <span>TẠO CÂU HỎI THỰC HÀNH</span>
                </span>
                {toolLoading === 'cases' && <Loader2 className="h-4 w-4 animate-spin" />}
              </button>
            </div>
          </div>

          {/* Personalized Study Suggestion Trigger */}
          <button
            type="button"
            onClick={() =>
              sendMessageToAi(
                'Dựa vào kết quả học tập hiện tại của em, hãy gợi ý những nội dung và bài học em cần ưu tiên ôn tập.'
              )
            }
            disabled={isSending}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#DCE6F2] bg-white text-xs font-bold text-[#12345A] hover:border-[#1677D2]"
          >
            <Sparkles className="h-4 w-4 text-[#0D9488]" />
            <span>Gợi ý nội dung cần ôn tập từ kết quả học tập</span>
          </button>

          {toolNotice && (
            <div className="rounded-lg bg-[#F2F7FC] border border-[#DCE6F2] p-3 text-xs text-[#12345A]">
              {toolNotice}
            </div>
          )}
        </div>

        {/* Preview Generated Questions */}
        {generatedPreview && generatedPreview.length > 0 && (
          <div className="rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#12345A]">
                Xem trước câu hỏi AI ({generatedPreview.length} câu)
              </h3>
              <button
                type="button"
                onClick={() => {
                  const added = onAddQuestions(generatedPreview);
                  setToolNotice(`Đã lưu ${added} câu hỏi mới vào Ngân hàng câu hỏi!`);
                  setGeneratedPreview(null);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0D9488] text-white text-xs font-bold hover:bg-[#0F766E]"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Lưu vào ngân hàng</span>
              </button>
            </div>

            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {generatedPreview.map((q, i) => (
                <div key={q.id} className="rounded-lg bg-[#F2F7FC] border border-[#DCE6F2] p-3 text-xs space-y-1">
                  <div className="font-bold text-[#1677D2]">
                    Câu {i + 1} · {q.level}
                  </div>
                  <div className="font-bold text-[#12345A]">{q.question}</div>
                  <div>Đáp án đúng: <strong>{q.correctAnswer}</strong> — {q.options[q.correctAnswer]}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Preview Generated Cases */}
        {generatedCasesPreview && generatedCasesPreview.length > 0 && (
          <div className="rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#12345A]">
                3 tình huống thực hành mới
              </h3>
              <button
                type="button"
                onClick={() => {
                  onReplaceLessonCases(selectedLesson.id, generatedCasesPreview);
                  setGeneratedCasesPreview(null);
                  onNavigateWithLesson('cases', selectedLesson.id);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0D9488] text-white text-xs font-bold hover:bg-[#0F766E]"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Lưu &amp; Thực hành ngay</span>
              </button>
            </div>
            <div className="space-y-2 text-xs">
              {generatedCasesPreview.map((c, idx) => (
                <div key={c.id} className="rounded-lg bg-[#F2F7FC] border border-[#DCE6F2] p-3">
                  <div className="font-bold text-[#12345A]">
                    {idx + 1}. {c.title} ({c.category})
                  </div>
                  <p className="text-slate-700 mt-1">{c.scenario}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Panel: Chat Conversation */}
      <div className="lg:col-span-7 rounded-xl bg-white border border-[#DCE6F2] shadow-sm flex flex-col h-[74vh]">
        <div className="px-5 py-3.5 border-b border-[#DCE6F2] flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-[#12345A]">Trò chuyện cùng AI Study Assistant</h3>
            <p className="text-xs text-slate-600">
              Hỏi đáp kiến thức, tóm tắt bài, giải thích đáp án hoặc tạo câu hỏi vận dụng.
            </p>
          </div>
          {chatHistory.length > 0 && (
            <button
              type="button"
              onClick={() => onSaveChatHistory([])}
              className="text-xs font-bold text-slate-500 hover:text-[#12345A]"
            >
              Xoá lịch sử chat
            </button>
          )}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#F2F7FC]/50">
          {chatHistory.length === 0 ? (
            <div className="rounded-xl bg-white border border-[#DCE6F2] p-5 space-y-3 text-sm text-[#12345A]">
              <div className="font-bold text-[#1677D2]">
                Xin chào {studentName || 'bạn'}! Tôi là AI STUDY ASSISTANT.
              </div>
              <p className="text-slate-700">
                Em có thể đặt câu hỏi về bài học <strong>{selectedLesson.title}</strong> hoặc nhấn các gợi ý bên dưới:
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  'Tóm tắt những ý chính quan trọng nhất của bài này.',
                  'Lấy ví dụ thực tiễn dễ hiểu cho bài học này.',
                  'Tạo 1 câu hỏi vận dụng tình huống thực tế và giải thích đáp án.',
                ].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => sendMessageToAi(sample)}
                    className="text-left rounded-lg border border-[#DCE6F2] bg-[#F2F7FC] px-3 py-2 text-xs font-bold text-[#12345A] hover:border-[#1677D2]"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            chatHistory.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#1677D2] text-white'
                      : 'bg-white border border-[#DCE6F2] text-[#12345A]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))
          )}

          {isSending && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-xl bg-white border border-[#DCE6F2] px-4 py-3 text-sm text-[#12345A]">
                <Loader2 className="h-4 w-4 animate-spin text-[#1677D2]" />
                <span>AI Study Assistant đang soạn câu trả lời...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessageToAi(inputMsg);
          }}
          className="p-4 border-t border-[#DCE6F2] bg-white flex gap-2.5"
        >
          <input
            type="text"
            value={inputMsg}
            onChange={(e) => setInputMsg(e.target.value)}
            placeholder="Nhập câu hỏi về kiến thức SGK, đáp án hoặc yêu cầu ôn tập..."
            className="flex-1 rounded-lg border border-[#DCE6F2] bg-[#F2F7FC] px-4 py-2.5 text-sm text-[#12345A] focus:bg-white focus:border-[#1677D2] focus:outline-none"
          />
          <button
            type="submit"
            disabled={isSending || !inputMsg.trim()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1677D2] text-white text-sm font-bold hover:bg-[#12345A] disabled:opacity-50 whitespace-nowrap"
          >
            <Send className="h-4 w-4" />
            <span>Gửi</span>
          </button>
        </form>
      </div>
    </div>
  );
};
