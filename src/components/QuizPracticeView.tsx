import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Loader2,
  RotateCcw,
  Save,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { TOPICS } from '../data/textbookData';
import { aiService } from '../services/aiService';
import type { AnswerKey, Lesson, Question, QuizResult } from '../types/learning';
import { formatDuration } from '../utils/exportReports';
import {
  buildMatrixQuestions,
  getMatrixTargets,
  gradeQuiz,
  isDuplicateQuestion,
} from '../utils/quizMatrix';

interface QuizPracticeViewProps {
  studentName: string;
  onUpdateStudentName: (name: string) => void;
  lessons: Lesson[];
  questions: Question[];
  preselectedLessonId?: string;
  preferredQuestionCount?: 10 | 20 | 30;
  onAddQuestions: (newQuestions: Question[]) => number;
  onSaveResult: (result: QuizResult) => void;
}

export const QuizPracticeView: React.FC<QuizPracticeViewProps> = ({
  studentName,
  onUpdateStudentName,
  lessons,
  questions,
  preselectedLessonId,
  preferredQuestionCount = 10,
  onAddQuestions,
  onSaveResult,
}) => {
  const [phase, setPhase] = useState<'setup' | 'playing' | 'result'>('setup');

  // Bước 1: Học sinh
  const [localName, setLocalName] = useState(studentName);

  // Bước 2 & 3: Chủ đề & Bài học
  const initialLesson = lessons.find((l) => l.id === preselectedLessonId && l.hasContent);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    initialLesson ? initialLesson.topicId : 'cd-1'
  );
  const [selectionMode, setSelectionMode] = useState<'single' | 'multiple' | 'topic'>('single');
  const [selectedLessonIds, setSelectedLessonIds] = useState<string[]>(
    initialLesson ? [initialLesson.id] : ['bai-1']
  );

  // Bước 4: Số lượng câu hỏi
  const [questionCount, setQuestionCount] = useState<10 | 20 | 30>(preferredQuestionCount);
  const [enableTimer, setEnableTimer] = useState<boolean>(true);
  const [allowExpandPool, setAllowExpandPool] = useState<boolean>(false);

  // Trạng thái làm bài (Bước 6)
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, AnswerKey>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Trạng thái kết quả (Bước 7)
  const [showReviewList, setShowReviewList] = useState(false);
  const [resultSaved, setResultSaved] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  // AI bổ sung câu hỏi cho ma trận
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiError, setAiError] = useState('');

  useEffect(() => {
    setLocalName(studentName);
  }, [studentName]);

  useEffect(() => {
    setQuestionCount(preferredQuestionCount);
  }, [preferredQuestionCount]);

  useEffect(() => {
    if (preselectedLessonId) {
      const found = lessons.find((l) => l.id === preselectedLessonId && l.hasContent);
      if (found) {
        setSelectedTopicId(found.topicId);
        setSelectionMode('single');
        setSelectedLessonIds([found.id]);
      }
    }
  }, [preselectedLessonId, lessons]);

  useEffect(() => {
    if (phase !== 'playing' || !enableTimer) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, enableTimer]);

  const topicLessons = useMemo(
    () => lessons.filter((l) => l.topicId === selectedTopicId),
    [lessons, selectedTopicId]
  );

  const effectiveLessonIds = useMemo(() => {
    if (selectionMode === 'topic') {
      return topicLessons.filter((l) => l.hasContent).map((l) => l.id);
    }
    return selectedLessonIds;
  }, [selectionMode, topicLessons, selectedLessonIds]);

  const matrixTarget = useMemo(() => getMatrixTargets(questionCount), [questionCount]);

  const matrixPreview = useMemo(
    () =>
      buildMatrixQuestions(questions, effectiveLessonIds, questionCount, {
        allowExpandPool,
      }),
    [questions, effectiveLessonIds, questionCount, allowExpandPool]
  );

  const handleTopicChange = (topicId: string) => {
    setSelectedTopicId(topicId);
    const available = lessons.filter((l) => l.topicId === topicId && l.hasContent);
    if (available.length > 0) {
      setSelectedLessonIds([available[0].id]);
    } else {
      setSelectedLessonIds([]);
    }
    setAiError('');
  };

  const toggleLessonCheckbox = (id: string) => {
    setSelectedLessonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleGenerateMissingWithAi = async () => {
    const targetLesson = lessons.find(
      (l) => effectiveLessonIds.includes(l.id) && l.hasContent
    );
    if (!targetLesson) {
      setAiError('Không có bài học nào đã nạp nội dung SGK để AI tạo câu hỏi.');
      return;
    }

    setIsGeneratingAi(true);
    setAiError('');
    try {
      const counts = {
        nhanBiet: Math.max(matrixPreview.missingCounts['Nhận biết'], 0),
        thongHieu: Math.max(matrixPreview.missingCounts['Thông hiểu'], 0),
        vanDung: Math.max(matrixPreview.missingCounts['Vận dụng'], 0),
      };
      if (counts.nhanBiet + counts.thongHieu + counts.vanDung === 0) {
        return;
      }

      const existingTexts = questions.map((q) => q.question);
      const generated = await aiService.generateQuestions({
        lesson: targetLesson,
        counts,
        existingQuestions: existingTexts,
      });

      const unique = generated.filter((g) => !isDuplicateQuestion(g.question, questions));
      const addedCount = onAddQuestions(unique);
      if (addedCount === 0) {
        setAiError('Các câu hỏi AI tạo bị trùng lặp hoặc không hợp lệ. Vui lòng thử lại.');
      }
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Lỗi khi gọi AI tạo câu hỏi.');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleStartQuiz = () => {
    if (!localName.trim()) {
      setAiError('Bước 1: Vui lòng nhập họ và tên học sinh trước khi bắt đầu ôn tập.');
      return;
    }
    if (localName.trim() !== studentName) {
      onUpdateStudentName(localName.trim());
    }
    if (effectiveLessonIds.length === 0) {
      setAiError('Vui lòng chọn ít nhất một bài học đã có dữ liệu SGK.');
      return;
    }
    if (matrixPreview.questions.length === 0) {
      setAiError('Chưa có câu hỏi cho bài học này. Hãy dùng AI tạo câu hỏi hoặc mở rộng ngân hàng.');
      return;
    }

    setAiError('');
    setActiveQuestions(matrixPreview.questions);
    setCurrentIndex(0);
    setUserAnswers({});
    setFlaggedIds({});
    setElapsedSeconds(0);
    setResultSaved(false);
    setSavedNotice('');
    setShowReviewList(false);
    setPhase('playing');
  };

  const handleSubmitQuiz = () => {
    setPhase('result');
    setShowReviewList(true);
  };

  const gradeSummary = useMemo(
    () => gradeQuiz(activeQuestions, userAnswers),
    [activeQuestions, userAnswers]
  );

  const handleSaveCurrentResult = () => {
    if (resultSaved) return;
    const topicObj = TOPICS.find((t) => t.id === selectedTopicId);
    const chosenLessonObjs = lessons.filter((l) => effectiveLessonIds.includes(l.id));

    const newResult: QuizResult = {
      id: `RES-QUIZ-${Date.now()}`,
      studentName: localName.trim() || studentName || 'Học sinh lớp 10',
      completedAt: new Date().toISOString(),
      topicTitle: topicObj?.title || 'Nhiều chủ đề',
      lessonTitles: chosenLessonObjs.map((l) => l.title),
      lessonIds: chosenLessonObjs.map((l) => l.id),
      type: 'Ôn tập trắc nghiệm',
      totalQuestions: gradeSummary.totalQuestions,
      correctCount: gradeSummary.correctCount,
      wrongCount: gradeSummary.wrongCount,
      score: gradeSummary.score,
      percentage: gradeSummary.percentage,
      durationSeconds: elapsedSeconds,
      breakdown: gradeSummary.breakdown,
      questionIds: activeQuestions.map((q) => q.id),
      userAnswers,
    };

    onSaveResult(newResult);
    setResultSaved(true);
    setSavedNotice('Đã lưu kết quả ôn tập vào hồ sơ Kết quả học tập!');
  };

  // ================= RENDER SETUP (BƯỚC 1–5) =================
  if (phase === 'setup') {
    return (
      <div className="space-y-6 max-w-5xl mx-auto">
        <div className="rounded-xl bg-white border border-[#DCE6F2] p-6 shadow-sm space-y-6">
          <div className="border-b border-[#DCE6F2] pb-4">
            <h2 className="text-xl font-bold text-[#12345A]">
              Thiết lập bài ôn tập trắc nghiệm thông minh
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Thực hiện theo 5 bước bên dưới. Hệ thống tự động tạo ma trận câu hỏi chuẩn 40% Nhận biết – 40% Thông hiểu – 20% Vận dụng.
            </p>
          </div>

          {/* Bước 1: Chọn học sinh */}
          <div className="space-y-2">
            <label htmlFor="quiz-student-name" className="block text-sm font-bold text-[#12345A]">
              Bước 1: Họ và tên học sinh
            </label>
            <input
              id="quiz-student-name"
              type="text"
              value={localName}
              onChange={(e) => setLocalName(e.target.value)}
              placeholder="Nhập họ và tên học sinh..."
              className="w-full max-w-md rounded-lg border border-[#DCE6F2] bg-[#F2F7FC] px-3.5 py-2.5 text-sm text-[#12345A] focus:bg-white focus:border-[#1677D2] focus:outline-none"
            />
          </div>

          {/* Bước 2: Chọn chủ đề */}
          <div className="space-y-2">
            <label htmlFor="quiz-topic-select" className="block text-sm font-bold text-[#12345A]">
              Bước 2: Chọn chủ đề
            </label>
            <select
              id="quiz-topic-select"
              value={selectedTopicId}
              onChange={(e) => handleTopicChange(e.target.value)}
              className="w-full rounded-lg border border-[#DCE6F2] bg-white px-3.5 py-2.5 text-sm text-[#12345A] focus:border-[#1677D2] focus:outline-none"
            >
              {TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title} ({t.part})
                </option>
              ))}
            </select>
          </div>

          {/* Bước 3: Chọn bài học */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-[#12345A]">
                Bước 3: Chọn bài học cần ôn tập
              </span>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F2F7FC] border border-[#DCE6F2]">
                <button
                  type="button"
                  onClick={() => {
                    setSelectionMode('single');
                    const first = topicLessons.find((l) => l.hasContent);
                    setSelectedLessonIds(first ? [first.id] : []);
                  }}
                  className={`px-3 py-1 rounded-md text-xs font-bold ${
                    selectionMode === 'single' ? 'bg-[#1677D2] text-white' : 'text-[#12345A]'
                  }`}
                >
                  Một bài
                </button>
                <button
                  type="button"
                  onClick={() => setSelectionMode('multiple')}
                  className={`px-3 py-1 rounded-md text-xs font-bold ${
                    selectionMode === 'multiple' ? 'bg-[#1677D2] text-white' : 'text-[#12345A]'
                  }`}
                >
                  Nhiều bài
                </button>
                <button
                  type="button"
                  onClick={() => setSelectionMode('topic')}
                  className={`px-3 py-1 rounded-md text-xs font-bold ${
                    selectionMode === 'topic' ? 'bg-[#1677D2] text-white' : 'text-[#12345A]'
                  }`}
                >
                  Toàn bộ chủ đề
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {topicLessons.map((lesson) => {
                const isSelected =
                  selectionMode === 'topic'
                    ? lesson.hasContent
                    : selectedLessonIds.includes(lesson.id);

                return (
                  <button
                    key={lesson.id}
                    type="button"
                    disabled={!lesson.hasContent || selectionMode === 'topic'}
                    onClick={() => {
                      if (selectionMode === 'single') {
                        setSelectedLessonIds([lesson.id]);
                      } else if (selectionMode === 'multiple') {
                        toggleLessonCheckbox(lesson.id);
                      }
                    }}
                    className={`text-left rounded-lg border px-4 py-3 text-sm transition-colors flex items-center justify-between gap-3 ${
                      !lesson.hasContent
                        ? 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed'
                        : isSelected
                        ? 'bg-[#EFF6FF] border-[#1677D2] text-[#12345A] font-bold'
                        : 'bg-white border-[#DCE6F2] text-[#12345A] hover:bg-[#F2F7FC]'
                    }`}
                  >
                    <span>{lesson.title}</span>
                    <span className="text-xs shrink-0 tabular-nums">
                      {!lesson.hasContent
                        ? 'Chờ SGK PDF'
                        : `${questions.filter((q) => q.lessonId === lesson.id).length} câu`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bước 4: Chọn số lượng câu hỏi */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
            <div className="space-y-2">
              <span className="block text-sm font-bold text-[#12345A]">
                Bước 4: Chọn số lượng câu hỏi
              </span>
              <div className="grid grid-cols-3 gap-3">
                {([10, 20, 30] as const).map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setQuestionCount(count)}
                    className={`py-3 rounded-lg border text-sm font-bold transition-colors tabular-nums ${
                      questionCount === count
                        ? 'bg-[#12345A] text-white border-[#12345A]'
                        : 'bg-white text-[#12345A] border-[#DCE6F2] hover:bg-[#F2F7FC]'
                    }`}
                  >
                    {count} CÂU
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-0 md:pt-6">
              <label className="flex items-center gap-2.5 text-sm text-[#12345A] cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableTimer}
                  onChange={(e) => setEnableTimer(e.target.checked)}
                  className="h-4 w-4 accent-[#1677D2]"
                />
                <span>Bật đồng hồ tính thời gian làm bài</span>
              </label>

              <label className="flex items-center gap-2.5 text-sm text-[#12345A] cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowExpandPool}
                  onChange={(e) => setAllowExpandPool(e.target.checked)}
                  className="h-4 w-4 accent-[#1677D2]"
                />
                <span>
                  Tự động bổ sung câu từ các bài khác nếu bài đã chọn chưa đủ {questionCount} câu
                </span>
              </label>
            </div>
          </div>

          {/* Bước 5: Bảng Ma trận câu hỏi 40% - 40% - 20% */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-[#12345A]">
                Bước 5: Ma trận câu hỏi (Bắt buộc 40% Nhận biết – 40% Thông hiểu – 20% Vận dụng)
              </span>
              <span
                className={`text-xs font-bold ${
                  matrixPreview.matrixSatisfied ? 'text-[#0D9488]' : 'text-amber-700'
                }`}
              >
                {matrixPreview.matrixSatisfied
                  ? `Đủ ${questionCount}/${questionCount} câu theo đúng ma trận`
                  : `Hiện có ${matrixPreview.questions.length}/${questionCount} câu cho lựa chọn này`}
              </span>
            </div>

            <div className="overflow-x-auto rounded-lg border border-[#DCE6F2]">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#F2F7FC] text-[#12345A] border-b border-[#DCE6F2]">
                  <tr>
                    <th className="px-4 py-2.5 font-bold">Mức độ nhận thức</th>
                    <th className="px-4 py-2.5 font-bold text-right">Tỷ lệ chuẩn</th>
                    <th className="px-4 py-2.5 font-bold text-right">Yêu cầu đề</th>
                    <th className="px-4 py-2.5 font-bold text-right">Khả dụng trong bài</th>
                    <th className="px-4 py-2.5 font-bold text-right">Sẽ lấy vào đề</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE6F2] tabular-nums">
                  <tr>
                    <td className="px-4 py-2.5 font-bold text-[#12345A]">Nhận biết</td>
                    <td className="px-4 py-2.5 text-right">40%</td>
                    <td className="px-4 py-2.5 text-right font-bold">{matrixTarget.nhanBiet}</td>
                    <td className="px-4 py-2.5 text-right">{matrixPreview.availableCounts['Nhận biết']}</td>
                    <td className="px-4 py-2.5 text-right font-bold text-[#1677D2]">
                      {matrixPreview.selectedCounts['Nhận biết']}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-bold text-[#12345A]">Thông hiểu</td>
                    <td className="px-4 py-2.5 text-right">40%</td>
                    <td className="px-4 py-2.5 text-right font-bold">{matrixTarget.thongHieu}</td>
                    <td className="px-4 py-2.5 text-right">{matrixPreview.availableCounts['Thông hiểu']}</td>
                    <td className="px-4 py-2.5 text-right font-bold text-[#1677D2]">
                      {matrixPreview.selectedCounts['Thông hiểu']}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5 font-bold text-[#12345A]">Vận dụng</td>
                    <td className="px-4 py-2.5 text-right">20%</td>
                    <td className="px-4 py-2.5 text-right font-bold">{matrixTarget.vanDung}</td>
                    <td className="px-4 py-2.5 text-right">{matrixPreview.availableCounts['Vận dụng']}</td>
                    <td className="px-4 py-2.5 text-right font-bold text-[#1677D2]">
                      {matrixPreview.selectedCounts['Vận dụng']}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {!matrixPreview.matrixSatisfied && (
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-amber-950">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                  <span>
                    Bài học đang chọn thiếu{' '}
                    <strong>
                      {matrixPreview.missingCounts['Nhận biết']} Nhận biết,{' '}
                      {matrixPreview.missingCounts['Thông hiểu']} Thông hiểu,{' '}
                      {matrixPreview.missingCounts['Vận dụng']} Vận dụng
                    </strong>{' '}
                    để đủ bộ {questionCount} câu. Bạn có thể tạo bổ sung bằng AI từ SGK hoặc chọn thêm bài/bật tự động bổ sung.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleGenerateMissingWithAi}
                  disabled={isGeneratingAi}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1677D2] text-white text-xs font-bold hover:bg-[#12345A] disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  {isGeneratingAi ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Đang tạo câu hỏi...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      <span>Tạo bổ sung bằng AI</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {aiError && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-900">
                {aiError}
              </div>
            )}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={handleStartQuiz}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1677D2] text-white text-sm font-bold hover:bg-[#12345A] transition-colors"
            >
              <span>Bắt đầu làm bài ôn tập ({matrixPreview.questions.length} câu)</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ================= RENDER PLAYING (BƯỚC 6) =================
  if (phase === 'playing') {
    const currentQ = activeQuestions[currentIndex];
    const answeredCount = Object.keys(userAnswers).length;
    const progressPercent =
      activeQuestions.length > 0 ? Math.round((answeredCount / activeQuestions.length) * 100) : 0;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Question Area */}
        <div className="lg:col-span-8 space-y-4">
          {/* Progress & Timer */}
          <div className="rounded-xl bg-white border border-[#DCE6F2] p-4 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-bold text-[#12345A] tabular-nums">
                Tiến độ: {answeredCount} / {activeQuestions.length} câu ({progressPercent}%)
              </span>
              {enableTimer && (
                <span className="inline-flex items-center gap-1.5 font-bold text-[#1677D2] tabular-nums">
                  <Clock className="h-4 w-4" />
                  <span>{formatDuration(elapsedSeconds)}</span>
                </span>
              )}
            </div>
            <div className="w-full h-2.5 rounded-full bg-[#F2F7FC] border border-[#DCE6F2] overflow-hidden">
              <div
                className="h-full bg-[#1677D2] transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <div className="rounded-xl bg-white border border-[#DCE6F2] p-6 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DCE6F2]">
              <div className="text-xs text-slate-600">
                <span className="font-bold text-[#1677D2]">
                  Câu {currentIndex + 1}/{activeQuestions.length}
                </span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>Mức độ: <strong>{currentQ.level}</strong></span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{currentQ.lessonTitle}</span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setFlaggedIds((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))
                }
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                  flaggedIds[currentQ.id]
                    ? 'bg-amber-100 border-amber-400 text-amber-900'
                    : 'bg-[#F2F7FC] border-[#DCE6F2] text-[#12345A] hover:border-amber-400'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" />
                <span>{flaggedIds[currentQ.id] ? 'Đã đánh dấu xem lại' : 'Đánh dấu xem lại'}</span>
              </button>
            </div>

            <h3 className="text-lg font-bold text-[#12345A] leading-relaxed">
              {currentQ.question}
            </h3>

            <div className="space-y-2.5">
              {(['A', 'B', 'C', 'D'] as AnswerKey[]).map((key) => {
                const selected = userAnswers[currentQ.id] === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setUserAnswers((prev) => ({ ...prev, [currentQ.id]: key }))}
                    className={`w-full text-left rounded-xl border p-4 text-sm transition-colors flex items-start gap-3 ${
                      selected
                        ? 'bg-[#EFF6FF] border-[#1677D2] text-[#12345A] font-bold'
                        : 'bg-white border-[#DCE6F2] text-[#12345A] hover:bg-[#F2F7FC]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                        selected
                          ? 'bg-[#1677D2] text-white'
                          : 'bg-[#F2F7FC] text-[#12345A] border border-[#DCE6F2]'
                      }`}
                    >
                      {key}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{currentQ.options[key]}</span>
                  </button>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#DCE6F2]">
              <button
                type="button"
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#DCE6F2] text-sm font-bold text-[#12345A] hover:bg-[#F2F7FC] disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Câu trước</span>
              </button>

              <div className="flex items-center gap-2.5">
                {currentIndex < activeQuestions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIndex((prev) => Math.min(activeQuestions.length - 1, prev + 1))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1677D2] text-white text-sm font-bold hover:bg-[#12345A]"
                  >
                    <span>Câu tiếp theo</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : null}

                <button
                  type="button"
                  onClick={handleSubmitQuiz}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#0D9488] text-white text-sm font-bold hover:bg-[#0F766E]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>NỘP BÀI</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Question Palette Sidebar */}
        <div className="lg:col-span-4 rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm space-y-4">
          <h4 className="text-sm font-bold text-[#12345A]">Bảng câu hỏi</h4>
          <div className="grid grid-cols-5 gap-2 tabular-nums">
            {activeQuestions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = Boolean(userAnswers[q.id]);
              const isFlagged = Boolean(flaggedIds[q.id]);

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`relative h-10 rounded-lg text-xs font-bold border transition-colors ${
                    isCurrent
                      ? 'bg-[#12345A] text-white border-[#12345A]'
                      : isFlagged
                      ? 'bg-amber-100 text-amber-900 border-amber-400'
                      : isAnswered
                      ? 'bg-[#EFF6FF] text-[#1677D2] border-[#1677D2]'
                      : 'bg-white text-slate-600 border-[#DCE6F2] hover:bg-[#F2F7FC]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="space-y-1.5 pt-3 border-t border-[#DCE6F2] text-xs text-slate-600">
            <div>• Xanh đậm: Câu đang xem</div>
            <div>• Xanh nhạt: Đã chọn đáp án</div>
            <div>• Vàng: Đánh dấu cần xem lại</div>
          </div>
        </div>
      </div>
    );
  }

  // ================= RENDER RESULT (BƯỚC 7) =================
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="rounded-xl bg-white border border-[#DCE6F2] p-6 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#DCE6F2]">
          <div>
            <div className="text-xs font-bold text-[#0D9488]">KẾT QUẢ ÔN TẬP TRẮC NGHIỆM</div>
            <h2 className="text-2xl font-bold text-[#12345A] mt-0.5">
              Học sinh: {localName || studentName}
            </h2>
            <p className="text-xs text-slate-600 mt-1 tabular-nums">
              Thời gian làm bài: {formatDuration(elapsedSeconds)}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setShowReviewList((prev) => !prev)}
              className="px-4 py-2 rounded-lg border border-[#DCE6F2] bg-[#F2F7FC] text-xs font-bold text-[#12345A] hover:border-[#1677D2]"
            >
              {showReviewList ? 'ẨN BÀI LÀM' : 'XEM LẠI BÀI LÀM'}
            </button>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#12345A] text-white text-xs font-bold hover:bg-[#1677D2]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>LÀM ĐỀ MỚI</span>
            </button>
            <button
              type="button"
              onClick={handleSaveCurrentResult}
              disabled={resultSaved}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0D9488] text-white text-xs font-bold hover:bg-[#0F766E] disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{resultSaved ? 'ĐÃ LƯU KẾT QUẢ' : 'LƯU KẾT QUẢ'}</span>
            </button>
          </div>
        </div>

        {savedNotice && (
          <div className="rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-bold text-teal-900">
            {savedNotice}
          </div>
        )}

        {/* Score Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 tabular-nums">
          <div className="rounded-xl bg-[#F2F7FC] border border-[#DCE6F2] p-4">
            <div className="text-xs text-slate-600">Điểm số</div>
            <div className="text-3xl font-bold text-[#1677D2] mt-1">{gradeSummary.score} / 10</div>
          </div>
          <div className="rounded-xl bg-teal-50/70 border border-teal-200 p-4">
            <div className="text-xs text-teal-900">Số câu đúng</div>
            <div className="text-3xl font-bold text-[#0D9488] mt-1">
              {gradeSummary.correctCount}/{gradeSummary.totalQuestions}
            </div>
          </div>
          <div className="rounded-xl bg-red-50/70 border border-red-200 p-4">
            <div className="text-xs text-red-900">Số câu sai</div>
            <div className="text-3xl font-bold text-red-700 mt-1">{gradeSummary.wrongCount}</div>
          </div>
          <div className="rounded-xl bg-[#F2F7FC] border border-[#DCE6F2] p-4">
            <div className="text-xs text-slate-600">Tỷ lệ chính xác</div>
            <div className="text-3xl font-bold text-[#12345A] mt-1">{gradeSummary.percentage}%</div>
          </div>
        </div>

        {/* 3 Cognitive Levels Analysis */}
        <div>
          <h3 className="text-base font-bold text-[#12345A] mb-3">
            Phân tích kết quả theo 3 mức độ nhận thức
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 tabular-nums">
            {[
              { label: 'Nhận biết (40%)', data: gradeSummary.breakdown.nhanBiet },
              { label: 'Thông hiểu (40%)', data: gradeSummary.breakdown.thongHieu },
              { label: 'Vận dụng (20%)', data: gradeSummary.breakdown.vanDung },
            ].map((item) => {
              const pct =
                item.data.total > 0 ? Math.round((item.data.correct / item.data.total) * 100) : 0;
              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#DCE6F2] bg-white p-4 space-y-2"
                >
                  <div className="flex items-center justify-between text-sm font-bold text-[#12345A]">
                    <span>{item.label}</span>
                    <span className="text-[#1677D2]">
                      {item.data.correct}/{item.data.total} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#F2F7FC] overflow-hidden">
                    <div className="h-full bg-[#1677D2]" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detailed Explanations */}
      {showReviewList && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[#12345A]">Đáp án và giải thích chi tiết từng câu</h3>
          {activeQuestions.map((q, idx) => {
            const chosen = userAnswers[q.id];
            const isRight = chosen === q.correctAnswer;
            return (
              <div
                key={q.id}
                className={`rounded-xl bg-white border p-5 shadow-sm space-y-3 ${
                  isRight ? 'border-teal-200' : 'border-red-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#12345A]">
                    Câu {idx + 1} · {q.level} · {q.lessonTitle}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-bold ${
                      isRight ? 'text-[#0D9488]' : 'text-red-700'
                    }`}
                  >
                    {isRight ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Trả lời đúng</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" />
                        <span>{chosen ? `Chọn sai (${chosen})` : 'Chưa chọn đáp án'}</span>
                      </>
                    )}
                  </span>
                </div>

                <div className="text-base font-bold text-[#12345A]">{q.question}</div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                  {(['A', 'B', 'C', 'D'] as AnswerKey[]).map((key) => {
                    const isCorrectKey = key === q.correctAnswer;
                    const isUserKey = key === chosen;
                    return (
                      <div
                        key={key}
                        className={`rounded-lg border px-3.5 py-2.5 ${
                          isCorrectKey
                            ? 'bg-teal-50 border-[#0D9488] text-teal-950 font-bold'
                            : isUserKey
                            ? 'bg-red-50 border-red-400 text-red-900'
                            : 'bg-[#F2F7FC] border-[#DCE6F2] text-slate-700'
                        }`}
                      >
                        <strong>{key}.</strong> {q.options[key]}
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-lg bg-[#F2F7FC] border border-[#DCE6F2] p-3.5 text-sm text-[#12345A]">
                  <div>
                    <strong>Giải thích:</strong> {q.explanation}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">Nguồn: {q.source}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
