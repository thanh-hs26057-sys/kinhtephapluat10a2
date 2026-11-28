import React, { useMemo, useState } from 'react';
import {
  Edit3,
  Loader2,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { aiService } from '../services/aiService';
import type { AnswerKey, CognitiveLevel, Lesson, Question } from '../types/learning';
import { isDuplicateQuestion } from '../utils/quizMatrix';

interface QuestionBankViewProps {
  lessons: Lesson[];
  questions: Question[];
  onAddQuestions: (newQuestions: Question[]) => number;
  onUpdateQuestion: (updated: Question) => void;
  onDeleteQuestion: (id: string) => void;
}

export const QuestionBankView: React.FC<QuestionBankViewProps> = ({
  lessons,
  questions,
  onAddQuestions,
  onUpdateQuestion,
  onDeleteQuestion,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [lessonFilter, setLessonFilter] = useState<string>('all');
  const [levelFilter, setLevelFilter] = useState<string>('all');

  // Add/Edit Modal State
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formLessonId, setFormLessonId] = useState('bai-1');
  const [formQuestion, setFormQuestion] = useState('');
  const [formA, setFormA] = useState('');
  const [formB, setFormB] = useState('');
  const [formC, setFormC] = useState('');
  const [formD, setFormD] = useState('');
  const [formCorrect, setFormCorrect] = useState<AnswerKey>('A');
  const [formLevel, setFormLevel] = useState<CognitiveLevel>('Nhận biết');
  const [formExplanation, setFormExplanation] = useState('');
  const [formSource, setFormSource] = useState('');
  const [formError, setFormError] = useState('');

  // AI Import Modal State
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiLessonId, setAiLessonId] = useState('bai-1');
  const [aiNb, setAiNb] = useState(2);
  const [aiTh, setAiTh] = useState(2);
  const [aiVd, setAiVd] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiStatus, setAiStatus] = useState('');

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return questions.filter((item) => {
      if (lessonFilter !== 'all' && item.lessonId !== lessonFilter) return false;
      if (levelFilter !== 'all' && item.level !== levelFilter) return false;
      if (!q) return true;
      const hay = `${item.id} ${item.question} ${item.lessonTitle} ${item.explanation}`.toLowerCase();
      return hay.includes(q);
    });
  }, [questions, searchQuery, lessonFilter, levelFilter]);

  const openNewModal = () => {
    setEditingId(null);
    setFormLessonId('bai-1');
    setFormQuestion('');
    setFormA('');
    setFormB('');
    setFormC('');
    setFormD('');
    setFormCorrect('A');
    setFormLevel('Nhận biết');
    setFormExplanation('');
    setFormSource('');
    setFormError('');
    setEditorOpen(true);
  };

  const openEditModal = (q: Question) => {
    setEditingId(q.id);
    setFormLessonId(q.lessonId);
    setFormQuestion(q.question);
    setFormA(q.options.A);
    setFormB(q.options.B);
    setFormC(q.options.C);
    setFormD(q.options.D);
    setFormCorrect(q.correctAnswer);
    setFormLevel(q.level);
    setFormExplanation(q.explanation);
    setFormSource(q.source);
    setFormError('');
    setEditorOpen(true);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formQuestion.trim() ||
      !formA.trim() ||
      !formB.trim() ||
      !formC.trim() ||
      !formD.trim() ||
      !formExplanation.trim()
    ) {
      setFormError('Vui lòng điền đầy đủ nội dung câu hỏi, 4 phương án và lời giải thích.');
      return;
    }

    const otherQuestions = editingId
      ? questions.filter((item) => item.id !== editingId)
      : questions;
    if (isDuplicateQuestion(formQuestion, otherQuestions)) {
      setFormError('Câu hỏi này đã tồn tại trong ngân hàng câu hỏi (trùng lặp nội dung).');
      return;
    }

    const lessonObj = lessons.find((l) => l.id === formLessonId) || lessons[0];
    const payload: Question = {
      id: editingId || `Q-CUSTOM-${Date.now()}`,
      topicId: lessonObj.topicId,
      topicTitle: lessonObj.topicTitle,
      lessonId: lessonObj.id,
      lessonTitle: lessonObj.title,
      question: formQuestion.trim(),
      options: {
        A: formA.trim(),
        B: formB.trim(),
        C: formC.trim(),
        D: formD.trim(),
      },
      correctAnswer: formCorrect,
      level: formLevel,
      explanation: formExplanation.trim(),
      source: formSource.trim() || lessonObj.title,
    };

    if (editingId) {
      onUpdateQuestion(payload);
    } else {
      onAddQuestions([payload]);
    }
    setEditorOpen(false);
  };

  const handleAiGenerate = async () => {
    const lessonObj = lessons.find((l) => l.id === aiLessonId);
    if (!lessonObj || !lessonObj.hasContent) {
      setAiStatus('Bài học này chưa có dữ liệu SGK PDF nên AI không thể tạo câu hỏi.');
      return;
    }
    const total = aiNb + aiTh + aiVd;
    if (total <= 0) {
      setAiStatus('Vui lòng chọn ít nhất 1 câu hỏi cần tạo.');
      return;
    }

    setIsGenerating(true);
    setAiStatus('');
    try {
      const generated = await aiService.generateQuestions({
        lesson: lessonObj,
        counts: { nhanBiet: aiNb, thongHieu: aiTh, vanDung: aiVd },
        existingQuestions: questions.map((q) => q.question),
      });
      const nonDuplicates = generated.filter((g) => !isDuplicateQuestion(g.question, questions));
      const added = onAddQuestions(nonDuplicates);
      setAiStatus(
        `Đã tạo ${generated.length} câu hỏi từ SGK và nhập thành công ${added} câu không trùng lặp vào Ngân hàng câu hỏi.`
      );
    } catch (err) {
      setAiStatus(err instanceof Error ? err.message : 'Lỗi khi tạo câu hỏi bằng AI.');
    } finally {
      setIsGenerating(false);
    }
  };

  const countsByLevel = useMemo(
    () => ({
      nb: filteredQuestions.filter((q) => q.level === 'Nhận biết').length,
      th: filteredQuestions.filter((q) => q.level === 'Thông hiểu').length,
      vd: filteredQuestions.filter((q) => q.level === 'Vận dụng').length,
    }),
    [filteredQuestions]
  );

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#12345A]">Ngân hàng câu hỏi</h2>
            <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
              Hiển thị {filteredQuestions.length}/{questions.length} câu · Nhận biết: {countsByLevel.nb} · Thông hiểu: {countsByLevel.th} · Vận dụng: {countsByLevel.vd}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => {
                setAiStatus('');
                setAiModalOpen(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0D9488] text-white text-xs font-bold hover:bg-[#0F766E] whitespace-nowrap"
            >
              <Sparkles className="h-4 w-4" />
              <span>Nhập câu hỏi từ AI</span>
            </button>

            <button
              type="button"
              onClick={openNewModal}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1677D2] text-white text-xs font-bold hover:bg-[#12345A] whitespace-nowrap"
            >
              <Plus className="h-4 w-4" />
              <span>Thêm câu hỏi mới</span>
            </button>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo ID, nội dung câu hỏi, giải thích..."
              className="w-full rounded-lg border border-[#DCE6F2] bg-[#F2F7FC] pl-9 pr-3 py-2 text-sm text-[#12345A] focus:bg-white focus:border-[#1677D2] focus:outline-none"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={lessonFilter}
              onChange={(e) => setLessonFilter(e.target.value)}
              className="w-full rounded-lg border border-[#DCE6F2] bg-white px-3 py-2 text-sm text-[#12345A] focus:border-[#1677D2] focus:outline-none"
            >
              <option value="all">Tất cả bài học</option>
              {lessons.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.title}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="w-full rounded-lg border border-[#DCE6F2] bg-white px-3 py-2 text-sm text-[#12345A] focus:border-[#1677D2] focus:outline-none"
            >
              <option value="all">Tất cả mức độ</option>
              <option value="Nhận biết">Nhận biết</option>
              <option value="Thông hiểu">Thông hiểu</option>
              <option value="Vận dụng">Vận dụng</option>
            </select>
          </div>
        </div>
      </div>

      {/* Question List */}
      <div className="space-y-3">
        {filteredQuestions.length === 0 ? (
          <div className="rounded-xl bg-white border border-[#DCE6F2] p-8 text-center text-sm text-slate-600">
            Không tìm thấy câu hỏi nào khớp với bộ lọc hiện tại.
          </div>
        ) : (
          filteredQuestions.map((q) => (
            <div
              key={q.id}
              className="rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm space-y-2.5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="text-xs text-slate-600">
                  <span className="font-bold text-[#1677D2] tabular-nums">{q.id}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className="font-bold text-[#0D9488]">{q.level}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{q.lessonTitle}</span>
                  {q.isAiGenerated && (
                    <>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="font-bold text-[#12345A]">AI biên soạn</span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditModal(q)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DCE6F2] text-xs font-bold text-[#12345A] hover:border-[#1677D2]"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>Sửa</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteQuestion(q.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-red-200 text-xs font-bold text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Xoá</span>
                  </button>
                </div>
              </div>

              <div className="text-base font-bold text-[#12345A]">{q.question}</div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                {(['A', 'B', 'C', 'D'] as AnswerKey[]).map((key) => (
                  <div
                    key={key}
                    className={`rounded-lg border px-3 py-2 ${
                      q.correctAnswer === key
                        ? 'bg-teal-50 border-[#0D9488] text-teal-950 font-bold'
                        : 'bg-[#F2F7FC] border-[#DCE6F2] text-slate-700'
                    }`}
                  >
                    <strong>{key}.</strong> {q.options[key]}
                  </div>
                ))}
              </div>

              <div className="text-xs text-slate-700 pt-1">
                <strong>Giải thích:</strong> {q.explanation} · <strong>Nguồn:</strong> {q.source}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add / Edit Question Modal */}
      {editorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#12345A]/60 p-4">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-white border border-[#DCE6F2] p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#DCE6F2] pb-3">
              <h3 className="text-lg font-bold text-[#12345A]">
                {editingId ? 'Chỉnh sửa câu hỏi' : 'Thêm câu hỏi mới vào ngân hàng'}
              </h3>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="space-y-3.5 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Bài học</label>
                  <select
                    value={formLessonId}
                    onChange={(e) => setFormLessonId(e.target.value)}
                    className="w-full rounded-lg border border-[#DCE6F2] px-3 py-2"
                  >
                    {lessons.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Mức độ nhận thức</label>
                  <select
                    value={formLevel}
                    onChange={(e) => setFormLevel(e.target.value as CognitiveLevel)}
                    className="w-full rounded-lg border border-[#DCE6F2] px-3 py-2"
                  >
                    <option value="Nhận biết">Nhận biết</option>
                    <option value="Thông hiểu">Thông hiểu</option>
                    <option value="Vận dụng">Vận dụng</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#12345A] mb-1">Nội dung câu hỏi</label>
                <textarea
                  rows={2}
                  value={formQuestion}
                  onChange={(e) => setFormQuestion(e.target.value)}
                  className="w-full rounded-lg border border-[#DCE6F2] px-3 py-2"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Phương án A</label>
                  <input
                    type="text"
                    value={formA}
                    onChange={(e) => setFormA(e.target.value)}
                    className="w-full rounded-lg border border-[#DCE6F2] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Phương án B</label>
                  <input
                    type="text"
                    value={formB}
                    onChange={(e) => setFormB(e.target.value)}
                    className="w-full rounded-lg border border-[#DCE6F2] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Phương án C</label>
                  <input
                    type="text"
                    value={formC}
                    onChange={(e) => setFormC(e.target.value)}
                    className="w-full rounded-lg border border-[#DCE6F2] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Phương án D</label>
                  <input
                    type="text"
                    value={formD}
                    onChange={(e) => setFormD(e.target.value)}
                    className="w-full rounded-lg border border-[#DCE6F2] px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Đáp án đúng</label>
                  <select
                    value={formCorrect}
                    onChange={(e) => setFormCorrect(e.target.value as AnswerKey)}
                    className="w-full rounded-lg border border-[#DCE6F2] px-3 py-2"
                  >
                    <option value="A">Đáp án A</option>
                    <option value="B">Đáp án B</option>
                    <option value="C">Đáp án C</option>
                    <option value="D">Đáp án D</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Nguồn kiến thức (SGK)</label>
                  <input
                    type="text"
                    value={formSource}
                    onChange={(e) => setFormSource(e.target.value)}
                    placeholder="Ví dụ: Bài 1 - Mục 2 (Trang 8)"
                    className="w-full rounded-lg border border-[#DCE6F2] px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#12345A] mb-1">Giải thích đáp án</label>
                <textarea
                  rows={2}
                  value={formExplanation}
                  onChange={(e) => setFormExplanation(e.target.value)}
                  className="w-full rounded-lg border border-[#DCE6F2] px-3 py-2"
                />
              </div>

              {formError && (
                <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-xs text-red-800">
                  {formError}
                </div>
              )}

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="px-4 py-2 rounded-lg border border-[#DCE6F2] font-bold text-[#12345A]"
                >
                  Huỷ
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#1677D2] text-white font-bold hover:bg-[#12345A]"
                >
                  Lưu câu hỏi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* AI Import Modal */}
      {aiModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#12345A]/60 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white border border-[#DCE6F2] p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#DCE6F2] pb-3">
              <h3 className="text-lg font-bold text-[#12345A]">
                Tạo &amp; Nhập câu hỏi từ AI theo SGK
              </h3>
              <button
                type="button"
                onClick={() => setAiModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <label className="block text-xs font-bold text-[#12345A] mb-1">Chọn bài học nguồn</label>
                <select
                  value={aiLessonId}
                  onChange={(e) => setAiLessonId(e.target.value)}
                  className="w-full rounded-lg border border-[#DCE6F2] px-3 py-2"
                >
                  {lessons
                    .filter((l) => l.hasContent)
                    .map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.title}
                      </option>
                    ))}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Nhận biết</label>
                  <input
                    type="number"
                    min={0}
                    max={12}
                    value={aiNb}
                    onChange={(e) => setAiNb(Number(e.target.value))}
                    className="w-full rounded-lg border border-[#DCE6F2] px-3 py-2 tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Thông hiểu</label>
                  <input
                    type="number"
                    min={0}
                    max={12}
                    value={aiTh}
                    onChange={(e) => setAiTh(Number(e.target.value))}
                    className="w-full rounded-lg border border-[#DCE6F2] px-3 py-2 tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Vận dụng</label>
                  <input
                    type="number"
                    min={0}
                    max={6}
                    value={aiVd}
                    onChange={(e) => setAiVd(Number(e.target.value))}
                    className="w-full rounded-lg border border-[#DCE6F2] px-3 py-2 tabular-nums"
                  />
                </div>
              </div>

              <p className="text-xs text-slate-600">
                AI sẽ bám sát SGK, tự động đối chiếu tránh trùng lặp với {questions.length} câu đã có và gắn nhãn mức độ nhận thức.
              </p>

              {aiStatus && (
                <div className="rounded-lg bg-[#F2F7FC] border border-[#DCE6F2] p-3 text-xs text-[#12345A]">
                  {aiStatus}
                </div>
              )}

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setAiModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-[#DCE6F2] font-bold text-[#12345A]"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  onClick={handleAiGenerate}
                  disabled={isGenerating}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#0D9488] text-white font-bold hover:bg-[#0F766E] disabled:opacity-60"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Đang tạo...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      <span>Tạo &amp; Lưu ngay</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
