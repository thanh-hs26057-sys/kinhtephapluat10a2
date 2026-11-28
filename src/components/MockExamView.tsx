import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Lock,
  RotateCcw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { TOPICS } from '../data/textbookData';
import type { AnswerKey, Lesson, Question, QuizResult } from '../types/learning';
import { formatDuration } from '../utils/exportReports';
import { buildMatrixQuestions, gradeQuiz } from '../utils/quizMatrix';

interface MockExamViewProps {
  studentName: string;
  onUpdateStudentName: (name: string) => void;
  lessons: Lesson[];
  questions: Question[];
  preselectedLessonId?: string;
  onSaveResult: (result: QuizResult) => void;
}

export const MockExamView: React.FC<MockExamViewProps> = ({
  studentName,
  onUpdateStudentName,
  lessons,
  questions,
  preselectedLessonId,
  onSaveResult,
}) => {
  const [phase, setPhase] = useState<'setup' | 'exam' | 'result'>('setup');
  const [localName, setLocalName] = useState(studentName);

  const initialLesson = lessons.find((l) => l.id === preselectedLessonId && l.hasContent);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    initialLesson ? initialLesson.topicId : 'all'
  );
  const [selectedLessonIds, setSelectedLessonIds] = useState<string[]>(
    initialLesson
      ? [initialLesson.id]
      : lessons.filter((l) => l.hasContent).map((l) => l.id)
  );
  const [questionCount, setQuestionCount] = useState<10 | 20 | 30>(20);
  const [durationMinutes, setDurationMinutes] = useState<number>(15);
  const [setupError, setSetupError] = useState('');

  // Exam running state
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, AnswerKey>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(900);
  const [totalExamSeconds, setTotalExamSeconds] = useState(900);
  const [autoSubmitted, setAutoSubmitted] = useState(false);

  const userAnswersRef = useRef(userAnswers);
  userAnswersRef.current = userAnswers;
  const examQuestionsRef = useRef(examQuestions);
  examQuestionsRef.current = examQuestions;

  useEffect(() => {
    setLocalName(studentName);
  }, [studentName]);

  useEffect(() => {
    if (preselectedLessonId) {
      const found = lessons.find((l) => l.id === preselectedLessonId && l.hasContent);
      if (found) {
        setSelectedTopicId(found.topicId);
        setSelectedLessonIds([found.id]);
      }
    }
  }, [preselectedLessonId, lessons]);

  const availableLessons = useMemo(() => {
    if (selectedTopicId === 'all') return lessons.filter((l) => l.hasContent);
    return lessons.filter((l) => l.topicId === selectedTopicId && l.hasContent);
  }, [lessons, selectedTopicId]);

  const handleTopicSelect = (topicId: string) => {
    setSelectedTopicId(topicId);
    const matched =
      topicId === 'all'
        ? lessons.filter((l) => l.hasContent)
        : lessons.filter((l) => l.topicId === topicId && l.hasContent);
    setSelectedLessonIds(matched.map((l) => l.id));
    setSetupError('');
  };

  const finalizeExam = useCallback(
    (isTimeout: boolean, usedSeconds: number) => {
      const currentQs = examQuestionsRef.current;
      const currentAns = userAnswersRef.current;
      const graded = gradeQuiz(currentQs, currentAns);

      const topicObj = TOPICS.find((t) => t.id === selectedTopicId);
      const chosenLessonObjs = lessons.filter((l) => selectedLessonIds.includes(l.id));

      const resultObj: QuizResult = {
        id: `RES-EXAM-${Date.now()}`,
        studentName: localName.trim() || studentName || 'Học sinh lớp 10',
        completedAt: new Date().toISOString(),
        topicTitle:
          selectedTopicId === 'all'
            ? 'Tổng hợp các chủ đề đã học'
            : topicObj?.title || 'Chủ đề kiểm tra',
        lessonTitles: chosenLessonObjs.map((l) => l.title),
        lessonIds: chosenLessonObjs.map((l) => l.id),
        type: 'Kiểm tra thử',
        totalQuestions: graded.totalQuestions,
        correctCount: graded.correctCount,
        wrongCount: graded.wrongCount,
        score: graded.score,
        percentage: graded.percentage,
        durationSeconds: usedSeconds,
        breakdown: graded.breakdown,
        questionIds: currentQs.map((q) => q.id),
        userAnswers: currentAns,
      };

      onSaveResult(resultObj);
      setAutoSubmitted(isTimeout);
      setPhase('result');
    },
    [lessons, localName, onSaveResult, selectedLessonIds, selectedTopicId, studentName]
  );

  // Countdown Timer
  useEffect(() => {
    if (phase !== 'exam') return;
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          finalizeExam(true, totalExamSeconds);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, totalExamSeconds, finalizeExam]);

  const handleStartExam = () => {
    if (!localName.trim()) {
      setSetupError('Vui lòng nhập họ và tên học sinh trước khi vào phòng kiểm tra.');
      return;
    }
    if (localName.trim() !== studentName) {
      onUpdateStudentName(localName.trim());
    }
    if (selectedLessonIds.length === 0) {
      setSetupError('Vui lòng chọn ít nhất 1 bài học có nội dung SGK.');
      return;
    }

    // Build randomized exam with shuffled questions & shuffled options A/B/C/D
    const built = buildMatrixQuestions(questions, selectedLessonIds, questionCount, {
      allowExpandPool: true,
      shuffleOptions: true,
    });

    if (built.questions.length === 0) {
      setSetupError('Ngân hàng câu hỏi hiện chưa có câu hỏi cho bài học này.');
      return;
    }

    const totalSecs = durationMinutes * 60;
    setSetupError('');
    setExamQuestions(built.questions);
    setCurrentIndex(0);
    setUserAnswers({});
    setTotalExamSeconds(totalSecs);
    setRemainingSeconds(totalSecs);
    setAutoSubmitted(false);
    setPhase('exam');
  };

  const gradedResult = useMemo(
    () => gradeQuiz(examQuestions, userAnswers),
    [examQuestions, userAnswers]
  );

  const formatClock = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // ================= SETUP =================
  if (phase === 'setup') {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="rounded-xl bg-white border border-[#DCE6F2] p-6 shadow-sm space-y-6">
          <div className="border-b border-[#DCE6F2] pb-4 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-[#12345A]">
                Phòng kiểm tra thử độc lập
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Đề thi được tạo ngẫu nhiên, đảo thứ tự câu hỏi và đảo 4 phương án A, B, C, D. Không hiển thị đáp án trong khi làm bài và tự động nộp khi hết giờ.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D9488]">
              <Lock className="h-4 w-4" />
              <span>Chế độ thi nghiêm túc</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="exam-student" className="block text-sm font-bold text-[#12345A] mb-1.5">
                Họ và tên thí sinh
              </label>
              <input
                id="exam-student"
                type="text"
                value={localName}
                onChange={(e) => setLocalName(e.target.value)}
                placeholder="Nhập họ và tên học sinh..."
                className="w-full rounded-lg border border-[#DCE6F2] bg-[#F2F7FC] px-3.5 py-2.5 text-sm text-[#12345A] focus:bg-white focus:border-[#1677D2] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="exam-topic" className="block text-sm font-bold text-[#12345A] mb-1.5">
                Chọn chủ đề kiểm tra
              </label>
              <select
                id="exam-topic"
                value={selectedTopicId}
                onChange={(e) => handleTopicSelect(e.target.value)}
                className="w-full rounded-lg border border-[#DCE6F2] bg-white px-3.5 py-2.5 text-sm text-[#12345A] focus:border-[#1677D2] focus:outline-none"
              >
                <option value="all">Tổng hợp tất cả các chủ đề đã có SGK</option>
                {TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Lesson Selection */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-[#12345A]">Chọn bài kiểm tra</span>
              <button
                type="button"
                onClick={() => setSelectedLessonIds(availableLessons.map((l) => l.id))}
                className="text-xs font-bold text-[#1677D2] hover:underline"
              >
                Chọn tất cả bài khả dụng
              </button>
            </div>

            {availableLessons.length === 0 ? (
              <div className="rounded-lg bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">
                Chủ đề này chưa có nội dung bài học trong bản SGK PDF mẫu. Vui lòng chọn chủ đề khác hoặc tải thêm SGK PDF.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {availableLessons.map((l) => {
                  const checked = selectedLessonIds.includes(l.id);
                  return (
                    <label
                      key={l.id}
                      className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm cursor-pointer transition-colors ${
                        checked
                          ? 'bg-[#EFF6FF] border-[#1677D2] text-[#12345A] font-bold'
                          : 'bg-white border-[#DCE6F2] text-[#12345A] hover:bg-[#F2F7FC]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setSelectedLessonIds((prev) =>
                            prev.includes(l.id) ? prev.filter((i) => i !== l.id) : [...prev, l.id]
                          )
                        }
                        className="h-4 w-4 accent-[#1677D2]"
                      />
                      <span className="truncate">{l.title}</span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>

          {/* Question Count & Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <span className="block text-sm font-bold text-[#12345A] mb-2">
                Số lượng câu hỏi (Ma trận 40% – 40% – 20%)
              </span>
              <div className="grid grid-cols-3 gap-2.5 tabular-nums">
                {([10, 20, 30] as const).map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuestionCount(cnt)}
                    className={`py-2.5 rounded-lg border text-sm font-bold ${
                      questionCount === cnt
                        ? 'bg-[#12345A] text-white border-[#12345A]'
                        : 'bg-white text-[#12345A] border-[#DCE6F2] hover:bg-[#F2F7FC]'
                    }`}
                  >
                    {cnt} câu
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-sm font-bold text-[#12345A] mb-2">
                Thời gian làm bài
              </span>
              <div className="grid grid-cols-4 gap-2 tabular-nums">
                {[10, 15, 30, 45].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setDurationMinutes(mins)}
                    className={`py-2.5 rounded-lg border text-sm font-bold ${
                      durationMinutes === mins
                        ? 'bg-[#1677D2] text-white border-[#1677D2]'
                        : 'bg-white text-[#12345A] border-[#DCE6F2] hover:bg-[#F2F7FC]'
                    }`}
                  >
                    {mins} phút
                  </button>
                ))}
              </div>
            </div>
          </div>

          {setupError && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-900 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>{setupError}</span>
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleStartExam}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1677D2] text-white text-sm font-bold hover:bg-[#12345A] transition-colors"
            >
              <ClipboardCheck className="h-4 w-4" />
              <span>Bắt đầu kiểm tra ({questionCount} câu · {durationMinutes} phút)</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ================= RUNNING EXAM =================
  if (phase === 'exam') {
    const q = examQuestions[currentIndex];
    const answeredCount = Object.keys(userAnswers).length;
    const isLowTime = remainingSeconds <= 60;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-4">
          {/* Exam Top Status */}
          <div className="rounded-xl bg-[#12345A] text-white p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm">
              <span className="font-bold">KIỂM TRA THỬ</span>
              <span className="mx-2 text-white/50" aria-hidden="true">·</span>
              <span className="tabular-nums">
                Đã làm {answeredCount}/{examQuestions.length} câu
              </span>
            </div>

            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-bold text-sm tabular-nums ${
                isLowTime ? 'bg-red-600 text-white' : 'bg-[#1677D2] text-white'
              }`}
            >
              <Clock className="h-4 w-4" />
              <span>Còn lại: {formatClock(remainingSeconds)}</span>
            </div>
          </div>

          {/* Question Box (No answers/explanations shown during exam) */}
          <div className="rounded-xl bg-white border border-[#DCE6F2] p-6 shadow-sm space-y-5">
            <div className="text-xs font-bold text-[#1677D2] pb-3 border-b border-[#DCE6F2]">
              Câu hỏi {currentIndex + 1} / {examQuestions.length}
            </div>

            <h3 className="text-lg font-bold text-[#12345A] leading-relaxed">{q.question}</h3>

            <div className="space-y-2.5">
              {(['A', 'B', 'C', 'D'] as AnswerKey[]).map((key) => {
                const chosen = userAnswers[q.id] === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setUserAnswers((prev) => ({ ...prev, [q.id]: key }))}
                    className={`w-full text-left rounded-xl border p-4 text-sm transition-colors flex items-start gap-3 ${
                      chosen
                        ? 'bg-[#EFF6FF] border-[#1677D2] text-[#12345A] font-bold'
                        : 'bg-white border-[#DCE6F2] text-[#12345A] hover:bg-[#F2F7FC]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                        chosen
                          ? 'bg-[#1677D2] text-white'
                          : 'bg-[#F2F7FC] text-[#12345A] border border-[#DCE6F2]'
                      }`}
                    >
                      {key}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{q.options[key]}</span>
                  </button>
                );
              })}
            </div>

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
                {currentIndex < examQuestions.length - 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIndex((prev) => Math.min(examQuestions.length - 1, prev + 1))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1677D2] text-white text-sm font-bold hover:bg-[#12345A]"
                  >
                    <span>Câu tiếp</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => finalizeExam(false, Math.max(1, totalExamSeconds - remainingSeconds))}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#0D9488] text-white text-sm font-bold hover:bg-[#0F766E]"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>NỘP BÀI THI</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Exam Question Navigator */}
        <div className="lg:col-span-4 rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm space-y-4">
          <h4 className="text-sm font-bold text-[#12345A]">Phiếu trả lời trắc nghiệm</h4>
          <div className="grid grid-cols-5 gap-2 tabular-nums">
            {examQuestions.map((item, idx) => {
              const active = idx === currentIndex;
              const answered = Boolean(userAnswers[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-10 rounded-lg text-xs font-bold border ${
                    active
                      ? 'bg-[#12345A] text-white border-[#12345A]'
                      : answered
                      ? 'bg-[#EFF6FF] text-[#1677D2] border-[#1677D2]'
                      : 'bg-white text-slate-600 border-[#DCE6F2] hover:bg-[#F2F7FC]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="rounded-lg bg-[#F2F7FC] border border-[#DCE6F2] p-3 text-xs text-slate-700 flex items-start gap-2">
            <ShieldAlert className="h-4 w-4 text-[#1677D2] shrink-0 mt-0.5" />
            <span>
              Đáp án và giải thích được ẩn trong suốt thời gian làm bài. Hệ thống tự động nộp và lưu điểm khi hết giờ.
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ================= RESULT =================
  const usedSeconds = autoSubmitted
    ? totalExamSeconds
    : Math.max(1, totalExamSeconds - remainingSeconds);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="rounded-xl bg-white border border-[#DCE6F2] p-6 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#DCE6F2]">
          <div>
            <div className="text-xs font-bold text-[#0D9488]">
              KẾT QUẢ KIỂM TRA THỬ · ĐÃ LƯU TỰ ĐỘNG VÀO HỒ SƠ
            </div>
            <h2 className="text-2xl font-bold text-[#12345A] mt-0.5">
              Thí sinh: {localName || studentName}
            </h2>
            <p className="text-xs text-slate-600 mt-1 tabular-nums">
              {autoSubmitted ? 'Tự động nộp khi hết giờ · ' : ''}
              Thời gian hoàn thành: {formatDuration(usedSeconds)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1677D2] text-white text-xs font-bold hover:bg-[#12345A] self-start"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Tạo đề kiểm tra thử mới</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 tabular-nums">
          <div className="rounded-xl bg-[#F2F7FC] border border-[#DCE6F2] p-4">
            <div className="text-xs text-slate-600">Điểm bài thi</div>
            <div className="text-3xl font-bold text-[#1677D2] mt-1">{gradedResult.score} / 10</div>
          </div>
          <div className="rounded-xl bg-teal-50 border border-teal-200 p-4">
            <div className="text-xs text-teal-900">Câu đúng</div>
            <div className="text-3xl font-bold text-[#0D9488] mt-1">
              {gradedResult.correctCount}/{gradedResult.totalQuestions}
            </div>
          </div>
          <div className="rounded-xl bg-red-50 border border-red-200 p-4">
            <div className="text-xs text-red-900">Câu sai</div>
            <div className="text-3xl font-bold text-red-700 mt-1">{gradedResult.wrongCount}</div>
          </div>
          <div className="rounded-xl bg-[#F2F7FC] border border-[#DCE6F2] p-4">
            <div className="text-xs text-slate-600">Tỷ lệ đạt</div>
            <div className="text-3xl font-bold text-[#12345A] mt-1">{gradedResult.percentage}%</div>
          </div>
        </div>

        <div>
          <h3 className="text-base font-bold text-[#12345A] mb-3">
            Phân tích năng lực theo từng mức độ
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 tabular-nums">
            {[
              { title: 'Nhận biết', data: gradedResult.breakdown.nhanBiet },
              { title: 'Thông hiểu', data: gradedResult.breakdown.thongHieu },
              { title: 'Vận dụng', data: gradedResult.breakdown.vanDung },
            ].map((lvl) => {
              const pct =
                lvl.data.total > 0 ? Math.round((lvl.data.correct / lvl.data.total) * 100) : 0;
              return (
                <div key={lvl.title} className="rounded-xl border border-[#DCE6F2] p-4 space-y-2">
                  <div className="flex items-center justify-between text-sm font-bold text-[#12345A]">
                    <span>{lvl.title}</span>
                    <span className="text-[#1677D2]">
                      {lvl.data.correct}/{lvl.data.total} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#F2F7FC] overflow-hidden">
                    <div className="h-full bg-[#0D9488]" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-[#12345A]">Đáp án và giải thích kiến thức</h3>
        {examQuestions.map((q, idx) => {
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
                <span className={`font-bold inline-flex items-center gap-1 ${isRight ? 'text-[#0D9488]' : 'text-red-700'}`}>
                  {isRight ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                  <span>{isRight ? 'Đúng' : chosen ? `Sai (chọn ${chosen})` : 'Bỏ trống'}</span>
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
                <strong>Giải thích:</strong> {q.explanation}
                <div className="text-xs text-slate-600 mt-1">Nguồn: {q.source}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
