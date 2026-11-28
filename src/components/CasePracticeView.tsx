import React, { useState } from 'react';
import {
  CheckCircle2,
  FileUp,
  HelpCircle,
  Loader2,
  Send,
  Sparkles,
} from 'lucide-react';
import { aiService } from '../services/aiService';
import type { CaseScenario, CaseSubmission, Lesson } from '../types/learning';

interface CasePracticeViewProps {
  studentName: string;
  lessons: Lesson[];
  selectedLessonId: string;
  onSelectLesson: (id: string) => void;
  submissions: CaseSubmission[];
  onSaveSubmission: (sub: CaseSubmission) => void;
  onReplaceLessonCases: (lessonId: string, newCases: CaseScenario[]) => void;
  onOpenPdfModal: () => void;
}

export const CasePracticeView: React.FC<CasePracticeViewProps> = ({
  studentName,
  lessons,
  selectedLessonId,
  onSelectLesson,
  submissions,
  onSaveSubmission,
  onReplaceLessonCases,
  onOpenPdfModal,
}) => {
  const activeLesson = lessons.find((l) => l.id === selectedLessonId) || lessons[0];
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [hintsVisible, setHintsVisible] = useState<Record<string, boolean>>({});
  const [loadingCaseId, setLoadingCaseId] = useState<string | null>(null);
  const [caseErrors, setCaseErrors] = useState<Record<string, string>>({});
  const [isGeneratingNewCases, setIsGeneratingNewCases] = useState(false);
  const [genError, setGenError] = useState('');

  const handleEvaluate = async (caseItem: CaseScenario) => {
    const answerText = (answers[caseItem.id] || '').trim();
    if (answerText.length < 10) {
      setCaseErrors((prev) => ({
        ...prev,
        [caseItem.id]: 'Vui lòng trình bày câu trả lời rõ ràng (tối thiểu 10 ký tự) trước khi gửi bài.',
      }));
      return;
    }

    setLoadingCaseId(caseItem.id);
    setCaseErrors((prev) => ({ ...prev, [caseItem.id]: '' }));
    try {
      const evaluation = await aiService.evaluateCase({
        lesson: activeLesson,
        caseItem,
        studentAnswer: answerText,
      });

      onSaveSubmission({
        id: `CSUB-${Date.now()}`,
        studentName: studentName || 'Học sinh lớp 10',
        lessonId: activeLesson.id,
        lessonTitle: activeLesson.title,
        caseId: caseItem.id,
        caseTitle: caseItem.title,
        studentAnswer: answerText,
        submittedAt: new Date().toISOString(),
        evaluation,
      });
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : 'Lỗi kết nối AI.';
      setCaseErrors((prev) => ({
        ...prev,
        [caseItem.id]: `${errMsg} Dưới đây là đáp án tham khảo chuẩn từ SGK để em đối chiếu.`,
      }));
      onSaveSubmission({
        id: `CSUB-OFFLINE-${Date.now()}`,
        studentName: studentName || 'Học sinh lớp 10',
        lessonId: activeLesson.id,
        lessonTitle: activeLesson.title,
        caseId: caseItem.id,
        caseTitle: caseItem.title,
        studentAnswer: answerText,
        submittedAt: new Date().toISOString(),
        evaluation: {
          suitabilityLevel: 'Chế độ tự đối chiếu (AI chưa phản hồi)',
          scorePercent: 0,
          analysis:
            'Hiện chưa kết nối được với AI để phân tích tự động. Em hãy đối chiếu bài làm của mình với phần đáp án tham khảo chuẩn mực từ SGK bên dưới.',
          correctKnowledgeApplied: ['Đã hoàn thành phần trình bày giải pháp cho tình huống.'],
          suggestionsToImprove: ['Kiểm tra lại các khái niệm và quy định liên quan trong SGK.'],
          referenceAnswer: caseItem.referenceAnswer,
        },
      });
    } finally {
      setLoadingCaseId(null);
    }
  };

  const handleGenerate3NewCases = async () => {
    setIsGeneratingNewCases(true);
    setGenError('');
    try {
      const generated = await aiService.generateCases(activeLesson);
      if (generated.length > 0) {
        onReplaceLessonCases(activeLesson.id, generated);
      }
    } catch (err) {
      setGenError(err instanceof Error ? err.message : 'Không thể tạo tình huống mới lúc này.');
    } finally {
      setIsGeneratingNewCases(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header & Lesson Selector */}
      <div className="rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-bold text-[#12345A]">
              Thực hành tình huống kinh tế – pháp luật – đời sống
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Mỗi bài học có 3 tình huống thực hành riêng biệt (không tính vào câu trắc nghiệm 10/20/30). AI đánh giá theo bản chất vận dụng kiến thức, không chấm máy móc theo từ ngữ.
            </p>
          </div>

          <button
            type="button"
            onClick={handleGenerate3NewCases}
            disabled={!activeLesson.hasContent || isGeneratingNewCases}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1677D2] text-white text-xs font-bold hover:bg-[#12345A] disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            {isGeneratingNewCases ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>AI đang tạo 3 tình huống...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>Tạo 3 tình huống mới bằng AI</span>
              </>
            )}
          </button>
        </div>

        <div>
          <label htmlFor="case-lesson-select" className="block text-xs font-bold text-slate-600 mb-1">
            Chọn bài học thực hành
          </label>
          <select
            id="case-lesson-select"
            value={activeLesson.id}
            onChange={(e) => {
              onSelectLesson(e.target.value);
              setGenError('');
            }}
            className="w-full rounded-lg border border-[#DCE6F2] bg-[#F2F7FC] px-3.5 py-2.5 text-sm font-bold text-[#12345A] focus:bg-white focus:border-[#1677D2] focus:outline-none"
          >
            {lessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.title} {l.hasContent ? `(${l.cases.length} tình huống)` : '(Chưa có dữ liệu PDF)'}
              </option>
            ))}
          </select>
        </div>

        {genError && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">
            {genError}
          </div>
        )}
      </div>

      {/* Cases List */}
      {!activeLesson.hasContent || activeLesson.cases.length === 0 ? (
        <div className="rounded-xl bg-white border border-dashed border-[#39A9FF] p-8 text-center space-y-3">
          <h3 className="text-lg font-bold text-[#12345A]">
            Chưa có dữ liệu sách giáo khoa cho {activeLesson.title}
          </h3>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Hệ thống không tự bịa tình huống cho bài học chưa có trong tài liệu PDF. Vui lòng tải lên bản PDF SGK đầy đủ để kích hoạt bài học này.
          </p>
          <button
            type="button"
            onClick={onOpenPdfModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1677D2] text-white text-xs font-bold hover:bg-[#12345A]"
          >
            <FileUp className="h-4 w-4" />
            <span>Tải lên tài liệu SGK PDF</span>
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {activeLesson.cases.map((caseItem, idx) => {
            const latestSub = submissions.find((s) => s.caseId === caseItem.id);
            const showHint = Boolean(hintsVisible[caseItem.id]);
            const isLoading = loadingCaseId === caseItem.id;
            const errMsg = caseErrors[caseItem.id];

            return (
              <div
                key={caseItem.id}
                className="rounded-xl bg-white border border-[#DCE6F2] p-6 shadow-sm space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DCE6F2]">
                  <div>
                    <div className="text-xs font-bold text-[#1677D2]">
                      Tình huống {idx + 1}/3 · Lĩnh vực: {caseItem.category}
                    </div>
                    <h3 className="text-lg font-bold text-[#12345A] mt-0.5">{caseItem.title}</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setHintsVisible((prev) => ({ ...prev, [caseItem.id]: !prev[caseItem.id] }))
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#DCE6F2] bg-[#F2F7FC] text-xs font-bold text-[#12345A] hover:border-[#1677D2]"
                  >
                    <HelpCircle className="h-4 w-4 text-[#1677D2]" />
                    <span>{showHint ? 'ẨN GỢI Ý' : 'GỢI Ý'}</span>
                  </button>
                </div>

                <div className="rounded-xl bg-[#F2F7FC] border border-[#DCE6F2] p-4 space-y-2 text-sm text-[#12345A]">
                  <p className="leading-relaxed">
                    <strong>Mô tả tình huống:</strong> {caseItem.scenario}
                  </p>
                  <p className="leading-relaxed font-bold text-[#1677D2]">
                    Yêu cầu giải quyết: {caseItem.requirement}
                  </p>
                </div>

                {showHint && (
                  <div className="rounded-lg bg-amber-50 border border-amber-200 p-3.5 text-sm text-amber-950">
                    <strong>Gợi ý hướng giải quyết:</strong> {caseItem.hint}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-bold text-[#12345A] mb-1.5">
                    Câu trả lời của em:
                  </label>
                  <textarea
                    rows={4}
                    value={answers[caseItem.id] ?? latestSub?.studentAnswer ?? ''}
                    onChange={(e) =>
                      setAnswers((prev) => ({ ...prev, [caseItem.id]: e.target.value }))
                    }
                    placeholder="Trình bày phân tích và cách xử lí tình huống của em..."
                    className="w-full rounded-lg border border-[#DCE6F2] bg-white px-3.5 py-2.5 text-sm text-[#12345A] focus:border-[#1677D2] focus:outline-none"
                  />
                </div>

                {errMsg && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">
                    {errMsg}
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleEvaluate(caseItem)}
                    disabled={isLoading}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0D9488] text-white text-sm font-bold hover:bg-[#0F766E] disabled:opacity-60"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>AI đang phân tích bài làm...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>GỬI BÀI</span>
                      </>
                    )}
                  </button>
                </div>

                {/* AI Evaluation Feedback */}
                {latestSub && (
                  <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-teal-200">
                      <div className="inline-flex items-center gap-2 font-bold text-sm text-[#0D9488]">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Đánh giá: {latestSub.evaluation.suitabilityLevel}</span>
                      </div>
                      {latestSub.evaluation.scorePercent > 0 && (
                        <span className="text-sm font-bold text-[#12345A] tabular-nums">
                          Mức độ đạt: {latestSub.evaluation.scorePercent}%
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-[#12345A] leading-relaxed">
                      <strong>Phân tích nhận xét:</strong> {latestSub.evaluation.analysis}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div className="rounded-lg bg-white border border-teal-200 p-3.5">
                        <div className="font-bold text-[#0D9488] mb-1.5">
                          Kiến thức đã vận dụng đúng:
                        </div>
                        <ul className="space-y-1 text-[#12345A]">
                          {latestSub.evaluation.correctKnowledgeApplied.map((k, i) => (
                            <li key={i}>• {k}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-lg bg-white border border-[#DCE6F2] p-3.5">
                        <div className="font-bold text-[#1677D2] mb-1.5">
                          Gợi ý điểm cần bổ sung:
                        </div>
                        <ul className="space-y-1 text-[#12345A]">
                          {latestSub.evaluation.suggestionsToImprove.map((s, i) => (
                            <li key={i}>• {s}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="rounded-lg bg-white border border-[#DCE6F2] p-3.5 text-sm text-[#12345A]">
                      <strong>Câu trả lời tham khảo:</strong> {latestSub.evaluation.referenceAnswer}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
