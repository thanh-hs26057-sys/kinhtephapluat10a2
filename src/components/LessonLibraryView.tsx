import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  ClipboardCheck,
  Eye,
  FileText,
  FileUp,
  Network,
  Search,
} from 'lucide-react';
import { TOPICS } from '../data/textbookData';
import type { AppModule, Lesson } from '../types/learning';
import { MindMapVisual } from './MindMapVisual';

interface LessonLibraryViewProps {
  lessons: Lesson[];
  selectedLessonId: string;
  onSelectLesson: (id: string) => void;
  completedLessonIds: string[];
  onToggleCompleteLesson: (id: string) => void;
  onNavigateWithLesson: (mod: AppModule, lessonId: string) => void;
  onOpenPdfModal: () => void;
}

export const LessonLibraryView: React.FC<LessonLibraryViewProps> = ({
  lessons,
  selectedLessonId,
  onSelectLesson,
  completedLessonIds,
  onToggleCompleteLesson,
  onNavigateWithLesson,
  onOpenPdfModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [showInlineMindMap, setShowInlineMindMap] = useState(false);

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return lessons.filter((lesson) => {
      if (topicFilter !== 'all' && lesson.topicId !== topicFilter) return false;
      if (!q) return true;
      const hay = `${lesson.title} ${lesson.topicTitle} ${lesson.keywords.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [lessons, searchQuery, topicFilter]);

  const activeLesson =
    lessons.find((l) => l.id === selectedLessonId) || filteredLessons[0] || lessons[0];

  const isCompleted = completedLessonIds.includes(activeLesson.id);

  const groupedTopics = useMemo(() => {
    return TOPICS.map((topic) => ({
      topic,
      lessons: filteredLessons.filter((l) => l.topicId === topic.id),
    })).filter((g) => g.lessons.length > 0);
  }, [filteredLessons]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Column: Search, Topic Filter & Lesson List */}
      <div className="lg:col-span-4 space-y-4">
        <div className="rounded-xl bg-white border border-[#DCE6F2] p-4 shadow-sm space-y-3">
          <div className="relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm tên bài học, khái niệm..."
              className="w-full rounded-lg border border-[#DCE6F2] bg-[#F2F7FC] pl-9 pr-3 py-2 text-sm text-[#12345A] focus:bg-white focus:border-[#1677D2] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="topic-filter" className="block text-xs font-bold text-slate-600 mb-1">
              Lọc theo chủ đề
            </label>
            <select
              id="topic-filter"
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              className="w-full rounded-lg border border-[#DCE6F2] bg-white px-3 py-2 text-sm text-[#12345A] focus:border-[#1677D2] focus:outline-none"
            >
              <option value="all">Tất cả 9 chủ đề (21 bài)</option>
              {TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Grouped Lesson Tree */}
        <div className="rounded-xl bg-white border border-[#DCE6F2] shadow-sm overflow-hidden max-h-[68vh] overflow-y-auto">
          {groupedTopics.length === 0 ? (
            <div className="p-6 text-center text-sm text-slate-600">
              Không tìm thấy bài học phù hợp với từ khoá "{searchQuery}".
            </div>
          ) : (
            <div className="divide-y divide-[#DCE6F2]">
              {groupedTopics.map(({ topic, lessons: topicLessons }) => (
                <div key={topic.id} className="p-3.5">
                  <div className="text-xs font-bold text-[#1677D2] mb-2">
                    {topic.title}
                  </div>
                  <div className="space-y-1">
                    {topicLessons.map((lesson) => {
                      const active = lesson.id === activeLesson.id;
                      const done = completedLessonIds.includes(lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => {
                            onSelectLesson(lesson.id);
                            setShowInlineMindMap(false);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-start justify-between gap-2 ${
                            active
                              ? 'bg-[#12345A] text-white font-bold'
                              : 'hover:bg-[#F2F7FC] text-[#12345A]'
                          }`}
                        >
                          <span className="leading-snug">{lesson.title}</span>
                          <span className="shrink-0 flex items-center gap-1 mt-0.5">
                            {done && (
                              <CheckCircle2
                                className={`h-4 w-4 ${active ? 'text-[#5EEAD4]' : 'text-[#0D9488]'}`}
                                aria-label="Đã hoàn thành"
                              />
                            )}
                            {!lesson.hasContent && (
                              <span
                                className={`text-[11px] ${
                                  active ? 'text-[#93C5FD]' : 'text-amber-700'
                                }`}
                              >
                                Chờ PDF
                              </span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Selected Lesson Detail */}
      <div className="lg:col-span-8 space-y-5">
        <div className="rounded-xl bg-white border border-[#DCE6F2] p-6 shadow-sm">
          {/* 1. Tên chủ đề & 2. Tên bài học */}
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#DCE6F2]">
            <div className="space-y-1">
              <div className="text-xs font-bold text-[#1677D2]">
                {activeLesson.part} · {activeLesson.topicTitle}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#12345A]">
                {activeLesson.title}
              </h2>
              <div className="text-xs text-slate-600 tabular-nums">
                Trang SGK: {activeLesson.pageStart}
                {activeLesson.hasContent
                  ? activeLesson.isPartialPdf
                    ? ' · Đã nạp phần đầu từ SGK PDF mẫu'
                    : ' · Đã đồng bộ đầy đủ từ SGK PDF'
                  : ' · Chưa có nội dung chi tiết trong bản PDF mẫu'}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onToggleCompleteLesson(activeLesson.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap shrink-0 ${
                isCompleted
                  ? 'bg-[#0D9488] text-white border-[#0D9488]'
                  : 'bg-[#F2F7FC] text-[#12345A] border-[#DCE6F2] hover:border-[#0D9488]'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{isCompleted ? 'Đã hoàn thành bài' : 'Đánh dấu đã học'}</span>
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2.5 py-4 border-b border-[#DCE6F2]">
            <button
              type="button"
              onClick={() => onNavigateWithLesson('summary', activeLesson.id)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1677D2] text-white text-xs font-bold hover:bg-[#12345A] transition-colors whitespace-nowrap"
            >
              <FileText className="h-4 w-4" />
              <span>XEM TÓM TẮT</span>
            </button>

            <button
              type="button"
              onClick={() => setShowInlineMindMap((prev) => !prev)}
              disabled={!activeLesson.hasContent}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0D9488] text-white text-xs font-bold hover:bg-[#0F766E] disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              <Network className="h-4 w-4" />
              <span>{showInlineMindMap ? 'ẨN SƠ ĐỒ TƯ DUY' : 'SƠ ĐỒ TƯ DUY'}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateWithLesson('quiz', activeLesson.id)}
              disabled={!activeLesson.hasContent}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#12345A] text-white text-xs font-bold hover:bg-[#1677D2] disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              <CheckSquare className="h-4 w-4" />
              <span>ÔN TẬP BÀI NÀY</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateWithLesson('exam', activeLesson.id)}
              disabled={!activeLesson.hasContent}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#1677D2] bg-white text-[#1677D2] text-xs font-bold hover:bg-[#F2F7FC] disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              <ClipboardCheck className="h-4 w-4" />
              <span>LÀM BÀI KIỂM TRA</span>
            </button>
          </div>

          {activeLesson.isPartialPdf && activeLesson.partialNote && (
            <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                <span>{activeLesson.partialNote}</span>
              </div>
              <button
                type="button"
                onClick={onOpenPdfModal}
                className="px-3.5 py-2 rounded-lg bg-amber-700 text-white text-xs font-bold hover:bg-amber-800 whitespace-nowrap shrink-0"
              >
                Tải bổ sung PDF
              </button>
            </div>
          )}

          {!activeLesson.hasContent ? (
            <div className="mt-6 rounded-xl border border-dashed border-[#39A9FF] bg-[#F2F7FC] p-8 text-center space-y-4">
              <BookOpen className="h-10 w-10 text-[#1677D2] mx-auto" />
              <div className="max-w-lg mx-auto space-y-2">
                <h3 className="text-lg font-bold text-[#12345A]">
                  Chưa có dữ liệu sách giáo khoa cho bài học này
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Tệp PDF mẫu hiện tại mới bao gồm nội dung từ Trang 1 đến Trang 80 (Bài 1 đến mục 2a Bài 11). Hệ thống tuân thủ nguyên tắc <strong>không tự bịa nội dung bài học</strong> ngoài sách giáo khoa. Vui lòng tải lên bản PDF sách giáo khoa đầy đủ để mở khoá bài học này.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenPdfModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1677D2] text-white text-sm font-bold hover:bg-[#12345A] transition-colors"
              >
                <FileUp className="h-4 w-4" />
                <span>Tải tài liệu SGK PDF lên ngay</span>
              </button>
            </div>
          ) : (
            <div className="mt-6 space-y-6">
              {showInlineMindMap && (
                <MindMapVisual
                  centerTitle={activeLesson.title}
                  branches={activeLesson.mindMapBranches}
                />
              )}

              {/* 3. Mục tiêu bài học */}
              <section>
                <h3 className="text-base font-bold text-[#12345A] mb-2">
                  3. Mục tiêu bài học (Yêu cầu cần đạt)
                </h3>
                <ul className="space-y-1.5 rounded-xl bg-[#F2F7FC] border border-[#DCE6F2] p-4">
                  {activeLesson.objectives.map((obj, idx) => (
                    <li key={idx} className="text-sm text-[#12345A] flex items-start gap-2">
                      <span className="font-bold text-[#1677D2]">•</span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 4. Nội dung kiến thức trọng tâm */}
              <section className="space-y-3">
                <h3 className="text-base font-bold text-[#12345A]">
                  4. Nội dung kiến thức trọng tâm
                </h3>
                <div className="space-y-3">
                  {activeLesson.keyContent.map((sec, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#DCE6F2] bg-white p-4 space-y-2"
                    >
                      <h4 className="text-sm font-bold text-[#1677D2]">{sec.heading}</h4>
                      <ul className="space-y-1.5">
                        {sec.points.map((pt, pIdx) => (
                          <li key={pIdx} className="text-sm text-[#12345A] leading-relaxed flex items-start gap-2">
                            <span className="text-[#0D9488] font-bold">–</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. Các khái niệm quan trọng */}
              <section>
                <h3 className="text-base font-bold text-[#12345A] mb-2">
                  5. Các khái niệm quan trọng
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {activeLesson.concepts.map((c, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#DCE6F2] bg-[#F2F7FC] p-4"
                    >
                      <div className="text-sm font-bold text-[#12345A]">{c.term}</div>
                      <p className="text-sm text-slate-700 mt-1 leading-relaxed">{c.definition}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6. Ví dụ thực tiễn */}
              <section>
                <h3 className="text-base font-bold text-[#12345A] mb-2">
                  6. Ví dụ thực tiễn trong sách giáo khoa
                </h3>
                <ul className="space-y-2 rounded-xl border border-[#DCE6F2] bg-white p-4">
                  {activeLesson.examples.map((ex, idx) => (
                    <li key={idx} className="text-sm text-[#12345A] leading-relaxed flex items-start gap-2">
                      <span className="font-bold text-[#1677D2] tabular-nums">{idx + 1}.</span>
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 7. Ghi nhớ kiến thức */}
              <section>
                <h3 className="text-base font-bold text-[#12345A] mb-2">
                  7. Ghi nhớ kiến thức
                </h3>
                <div className="rounded-xl border border-[#0D9488]/30 bg-teal-50/70 p-4 space-y-1.5">
                  {activeLesson.remember.map((rem, idx) => (
                    <p key={idx} className="text-sm text-[#12345A] flex items-start gap-2">
                      <span className="font-bold text-[#0D9488]">✓</span>
                      <span>{rem}</span>
                    </p>
                  ))}
                </div>
              </section>

              {/* 8. Câu hỏi tự kiểm tra */}
              <section>
                <h3 className="text-base font-bold text-[#12345A] mb-2">
                  8. Câu hỏi tự kiểm tra
                </h3>
                <div className="space-y-3">
                  {activeLesson.selfCheck.map((sc, idx) => {
                    const shown = Boolean(revealedAnswers[sc.id]);
                    return (
                      <div
                        key={sc.id}
                        className="rounded-xl border border-[#DCE6F2] bg-[#F2F7FC] p-4 space-y-2"
                      >
                        <div className="text-sm font-bold text-[#12345A]">
                          Câu {idx + 1}: {sc.question}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedAnswers((prev) => ({ ...prev, [sc.id]: !prev[sc.id] }))
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1677D2] hover:underline"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>{shown ? 'Ẩn gợi ý trả lời' : 'Xem gợi ý trả lời'}</span>
                        </button>
                        {shown && (
                          <div className="rounded-lg bg-white border border-[#DCE6F2] p-3 text-sm text-slate-800">
                            {sc.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
