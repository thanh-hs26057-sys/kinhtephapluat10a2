import React, { useState } from 'react';
import {
  CheckSquare,
  ClipboardCheck,
  FileUp,
  Loader2,
  Network,
  Sparkles,
} from 'lucide-react';
import { aiService } from '../services/aiService';
import type { AiSummaryData, AppModule, Lesson } from '../types/learning';
import { MindMapVisual } from './MindMapVisual';

interface SummaryViewProps {
  lessons: Lesson[];
  selectedLessonId: string;
  onSelectLesson: (id: string) => void;
  aiSummaries: Record<string, AiSummaryData>;
  onSaveAiSummary: (lessonId: string, summary: AiSummaryData) => void;
  onNavigateWithLesson: (mod: AppModule, lessonId: string) => void;
  onOpenPdfModal: () => void;
}

export const SummaryView: React.FC<SummaryViewProps> = ({
  lessons,
  selectedLessonId,
  onSelectLesson,
  aiSummaries,
  onSaveAiSummary,
  onNavigateWithLesson,
  onOpenPdfModal,
}) => {
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [aiError, setAiError] = useState('');
  const [viewMode, setViewMode] = useState<'summary' | 'mindmap'>('summary');

  const activeLesson = lessons.find((l) => l.id === selectedLessonId) || lessons[0];
  const aiSummary = aiSummaries[activeLesson.id];

  // Fallback to authentic textbook-extracted summary structure if AI summary hasn't been generated yet
  const summaryData: AiSummaryData = aiSummary || {
    coreKnowledge: activeLesson.keyContent.flatMap((s) => s.points),
    concepts: activeLesson.concepts,
    mustRemember: activeLesson.remember,
    practicalExamples: activeLesson.examples,
    keywords: activeLesson.keywords,
    mindMapBranches: activeLesson.mindMapBranches,
  };

  const handleGenerateAiSummary = async () => {
    setIsLoadingAi(true);
    setAiError('');
    try {
      const result = await aiService.summarizeLesson(activeLesson);
      onSaveAiSummary(activeLesson.id, result);
    } catch (err) {
      setAiError(
        err instanceof Error ? err.message : 'Không thể tạo tóm tắt AI lúc này.'
      );
    } finally {
      setIsLoadingAi(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Control Bar */}
      <div className="rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <label htmlFor="summary-lesson-select" className="block text-xs font-bold text-slate-600 mb-1">
            Chọn bài học cần tóm tắt kiến thức
          </label>
          <select
            id="summary-lesson-select"
            value={activeLesson.id}
            onChange={(e) => {
              onSelectLesson(e.target.value);
              setAiError('');
            }}
            className="w-full rounded-lg border border-[#DCE6F2] bg-[#F2F7FC] px-3.5 py-2.5 text-sm font-bold text-[#12345A] focus:bg-white focus:border-[#1677D2] focus:outline-none"
          >
            {lessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.title} {!l.hasContent ? '(Chưa có dữ liệu PDF)' : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="flex items-center p-1 rounded-lg bg-[#F2F7FC] border border-[#DCE6F2]">
            <button
              type="button"
              onClick={() => setViewMode('summary')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                viewMode === 'summary' ? 'bg-[#12345A] text-white' : 'text-[#12345A]'
              }`}
            >
              Tóm tắt 6 phần
            </button>
            <button
              type="button"
              onClick={() => setViewMode('mindmap')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors inline-flex items-center gap-1.5 ${
                viewMode === 'mindmap' ? 'bg-[#0D9488] text-white' : 'text-[#12345A]'
              }`}
            >
              <Network className="h-3.5 w-3.5" />
              <span>Sơ đồ tư duy</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleGenerateAiSummary}
            disabled={!activeLesson.hasContent || isLoadingAi}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1677D2] text-white text-xs font-bold hover:bg-[#12345A] disabled:opacity-50 transition-colors whitespace-nowrap"
          >
            {isLoadingAi ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>AI đang tóm tắt...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>{aiSummary ? 'Tạo lại tóm tắt AI' : 'Tóm tắt bằng Gemini AI'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {aiError && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          {aiError}
        </div>
      )}

      {!activeLesson.hasContent ? (
        <div className="rounded-xl bg-white border border-dashed border-[#39A9FF] p-8 text-center space-y-3">
          <h3 className="text-lg font-bold text-[#12345A]">
            Chưa có dữ liệu sách giáo khoa cho {activeLesson.title}
          </h3>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Tài liệu PDF mẫu hiện có đến hết Bài 11 (trang 80). Hệ thống không tự bịa nội dung tóm tắt khi chưa có sách giáo khoa.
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
      ) : viewMode === 'mindmap' ? (
        <MindMapVisual
          centerTitle={activeLesson.title}
          branches={summaryData.mindMapBranches}
        />
      ) : (
        <div className="space-y-5">
          {/* Header info + Quick Study CTAs */}
          <div className="rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-[#1677D2]">{activeLesson.topicTitle}</div>
              <h2 className="text-xl font-bold text-[#12345A] mt-0.5">{activeLesson.title}</h2>
              <div className="text-xs text-slate-600 mt-1">
                Nguồn: {aiSummary ? 'Tóm tắt bởi Gemini AI từ SGK PDF' : 'Tóm tắt chuẩn từ SGK PDF'}
              </div>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateWithLesson('quiz', activeLesson.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#12345A] text-white text-xs font-bold hover:bg-[#1677D2]"
              >
                <CheckSquare className="h-4 w-4" />
                <span>ÔN TẬP BÀI NÀY</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateWithLesson('exam', activeLesson.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#1677D2] text-[#1677D2] text-xs font-bold hover:bg-[#F2F7FC]"
              >
                <ClipboardCheck className="h-4 w-4" />
                <span>LÀM BÀI KIỂM TRA</span>
              </button>
            </div>
          </div>

          {/* 6 Structured Summary Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* 1. Kiến thức cốt lõi */}
            <div className="rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm">
              <h3 className="text-base font-bold text-[#12345A] mb-3">1. Kiến thức cốt lõi</h3>
              <ul className="space-y-2">
                {summaryData.coreKnowledge.map((item, idx) => (
                  <li key={idx} className="text-sm text-[#12345A] leading-relaxed flex items-start gap-2">
                    <span className="font-bold text-[#1677D2] tabular-nums">{idx + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. Khái niệm và định nghĩa */}
            <div className="rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm">
              <h3 className="text-base font-bold text-[#12345A] mb-3">2. Khái niệm và định nghĩa</h3>
              <div className="space-y-2.5">
                {summaryData.concepts.map((c, idx) => (
                  <div key={idx} className="rounded-lg bg-[#F2F7FC] border border-[#DCE6F2] p-3">
                    <div className="text-sm font-bold text-[#1677D2]">{c.term}</div>
                    <div className="text-sm text-[#12345A] mt-0.5 leading-relaxed">{c.definition}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Nội dung cần ghi nhớ */}
            <div className="rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm">
              <h3 className="text-base font-bold text-[#12345A] mb-3">3. Nội dung cần ghi nhớ</h3>
              <ul className="space-y-2">
                {summaryData.mustRemember.map((item, idx) => (
                  <li
                    key={idx}
                    className="rounded-lg bg-teal-50/70 border border-teal-200/80 px-3.5 py-2.5 text-sm text-[#12345A] flex items-start gap-2"
                  >
                    <span className="font-bold text-[#0D9488]">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. Ví dụ thực tiễn & 5. Từ khoá */}
            <div className="space-y-5">
              <div className="rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm">
                <h3 className="text-base font-bold text-[#12345A] mb-3">4. Ví dụ thực tiễn</h3>
                <ul className="space-y-2">
                  {summaryData.practicalExamples.map((ex, idx) => (
                    <li key={idx} className="text-sm text-[#12345A] leading-relaxed flex items-start gap-2">
                      <span className="font-bold text-[#1677D2]">•</span>
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm">
                <h3 className="text-base font-bold text-[#12345A] mb-3">5. Từ khoá quan trọng</h3>
                <div className="text-sm text-[#12345A] leading-loose">
                  {summaryData.keywords.map((kw, idx) => (
                    <React.Fragment key={idx}>
                      <span className="font-bold text-[#1677D2]">{kw}</span>
                      {idx < summaryData.keywords.length - 1 && (
                        <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 6. Sơ đồ tư duy trực quan */}
          <div className="space-y-2">
            <h3 className="text-base font-bold text-[#12345A]">6. Sơ đồ tư duy trực quan</h3>
            <MindMapVisual
              centerTitle={activeLesson.title}
              branches={summaryData.mindMapBranches}
            />
          </div>
        </div>
      )}
    </div>
  );
};
