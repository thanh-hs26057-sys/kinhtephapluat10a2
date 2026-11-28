import React from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileSearch,
  FileSpreadsheet,
  FlaskConical,
  History,
  Layers,
  Lightbulb,
  MessageSquare,
  NotebookPen,
  Plus,
  RefreshCw,
  Star,
  Target,
  Trophy,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { AppModule, AppSettings, CaseSubmission, Lesson, QuizResult } from '../types/learning';
import { formatDateTime } from '../utils/exportReports';
import type { AiQuickActionType } from './AiAssistantView';

interface DashboardViewProps {
  settings: AppSettings;
  lessons: Lesson[];
  completedLessonIds: string[];
  results: QuizResult[];
  caseSubmissions: CaseSubmission[];
  preferredQuestionCount: 10 | 20 | 30;
  onSelectQuestionCount: (count: 10 | 20 | 30) => void;
  onNavigate: (mod: AppModule, lessonId?: string) => void;
  onOpenAiAction: (action: AiQuickActionType) => void;
  onOpenPdfModal: () => void;
  justStarted?: boolean;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  settings,
  lessons,
  completedLessonIds,
  results,
  caseSubmissions,
  preferredQuestionCount,
  onSelectQuestionCount,
  onNavigate,
  onOpenAiAction,
  onOpenPdfModal,
  justStarted = false,
}) => {
  const totalLessons = lessons.length;
  const pdfReadyCount = lessons.filter((l) => l.hasContent).length;
  const totalAttempts = results.length;
  const averageScore =
    totalAttempts > 0
      ? (results.reduce((sum, r) => sum + r.score, 0) / totalAttempts).toFixed(2)
      : null;
  const completionRate =
    totalLessons > 0 ? Math.round((completedLessonIds.length / totalLessons) * 100) : 0;

  const chartData = results.slice(-6).map((r, idx) => ({
    name: `Lần ${idx + 1}`,
    pct: r.percentage,
    score: r.score,
    title: r.lessonTitles[0] || r.topicTitle,
  }));

  const recentActivities = [
    ...results.map((r) => ({
      id: r.id,
      time: r.completedAt,
      title: `${r.type}: ${r.lessonTitles[0] || r.topicTitle}`,
      detail: `${r.correctCount}/${r.totalQuestions} câu đúng · ${r.score} điểm`,
      targetModule: 'results' as AppModule,
    })),
    ...caseSubmissions.map((c) => ({
      id: c.id,
      time: c.submittedAt,
      title: `Thực hành tình huống: ${c.caseTitle}`,
      detail: `${c.lessonTitle} · ${c.evaluation.suitabilityLevel}`,
      targetModule: 'cases' as AppModule,
    })),
  ]
    .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-4">
      {/* Greeting Notice after clicking Bắt đầu học */}
      {justStarted && settings.studentName && (
        <div className="rounded-xl bg-white/90 border border-[#39A9FF]/50 px-4 py-3 shadow-xs flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-base font-bold text-[#12345A]">
              Xin chào, {settings.studentName}!
            </span>{' '}
            <span className="text-sm text-[#1677D2] font-bold">
              Chào mừng bạn đến với hệ thống học tập SMART LEARNING.
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('library')}
            className="text-xs font-bold text-[#0D9488] hover:underline whitespace-nowrap"
          >
            Bắt đầu từ Thư viện bài học →
          </button>
        </div>
      )}

      {/* Main 2-Column Layout matching reference template */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        {/* LEFT / CENTER WORKFLOW AREA (9 cols) */}
        <div className="xl:col-span-9 flex flex-col gap-4">
          {/* SECTION 1: Hành trình học tập hiệu quả */}
          <section className="rounded-2xl bg-white/80 border border-[#CFE3F8] shadow-xs overflow-hidden">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0A2B5B] to-[#144B96] text-white px-4 py-1.5 rounded-br-2xl text-sm sm:text-base font-bold shadow-xs">
              <Star className="h-4 w-4 text-[#FDE047] fill-[#FDE047]" />
              <span>Hành trình học tập hiệu quả</span>
            </div>

            <div className="px-4 sm:px-6 py-4">
              <div className="grid grid-cols-2 sm:grid-cols-7 gap-3 items-center">
                {/* Step 1 */}
                <button
                  type="button"
                  onClick={() => onNavigate('library')}
                  className="group flex flex-col items-center text-center gap-2 p-2 rounded-xl hover:bg-[#E6F1FC] transition-colors"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-b from-[#2190F5] to-[#0D5BB8] text-white shadow-sm group-hover:scale-105 transition-transform">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <span className="text-sm font-bold text-[#12345A] whitespace-nowrap">
                    Chọn chủ đề
                  </span>
                </button>

                <div className="hidden sm:flex justify-center text-[#1677D2]">
                  <ArrowRight className="h-6 w-6" />
                </div>

                {/* Step 2 */}
                <button
                  type="button"
                  onClick={() => onNavigate('library')}
                  className="group flex flex-col items-center text-center gap-2 p-2 rounded-xl hover:bg-[#E6F1FC] transition-colors"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-b from-[#2190F5] to-[#0D5BB8] text-white shadow-sm group-hover:scale-105 transition-transform">
                    <Layers className="h-6 w-6" />
                  </div>
                  <span className="text-sm font-bold text-[#12345A] whitespace-nowrap">
                    Chọn bài học
                  </span>
                </button>

                <div className="hidden sm:flex justify-center text-[#1677D2]">
                  <ArrowRight className="h-6 w-6" />
                </div>

                {/* Step 3 */}
                <button
                  type="button"
                  onClick={() => onNavigate('quiz')}
                  className="group flex flex-col items-center text-center gap-2 p-2 rounded-xl hover:bg-[#E6F1FC] transition-colors"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-b from-[#17488B] to-[#0A2754] text-white shadow-sm group-hover:scale-105 transition-transform">
                    <ClipboardCheck className="h-6 w-6" />
                  </div>
                  <span className="text-sm font-bold text-[#12345A] whitespace-nowrap">
                    Ôn tập / Kiểm tra
                  </span>
                </button>

                <div className="hidden sm:flex justify-center text-[#1677D2]">
                  <ArrowRight className="h-6 w-6" />
                </div>

                {/* Step 4 */}
                <button
                  type="button"
                  onClick={() => onNavigate('results')}
                  className="group flex flex-col items-center text-center gap-2 p-2 rounded-xl hover:bg-[#E6F1FC] transition-colors"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-b from-[#2190F5] to-[#0D5BB8] text-white shadow-sm group-hover:scale-105 transition-transform">
                    <Trophy className="h-6 w-6 text-[#FDE047]" />
                  </div>
                  <span className="text-sm font-bold text-[#12345A] whitespace-nowrap">
                    Xem kết quả
                  </span>
                </button>
              </div>
            </div>
          </section>

          {/* SECTION 2: 3 Cards Row (Chọn số câu hỏi | Cấu trúc đề | 3 câu thực hành) */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-stretch">
            {/* Card A: Chọn số câu hỏi */}
            <div className="md:col-span-4 rounded-2xl bg-white/80 border border-[#CFE3F8] shadow-xs overflow-hidden flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 pr-3">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0A2B5B] to-[#144B96] text-white px-3.5 py-1.5 rounded-br-2xl text-sm font-bold">
                  <BarChart3 className="h-4 w-4 text-[#7DD3FC]" />
                  <span>Chọn số câu hỏi</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('quiz')}
                  className="text-xs font-bold text-[#1677D2] hover:underline whitespace-nowrap"
                >
                  Làm ngay →
                </button>
              </div>

              <div className="p-3.5 flex-1 flex items-center">
                <div className="grid grid-cols-3 gap-2 w-full">
                  {([10, 20, 30] as const).map((count) => {
                    const active = preferredQuestionCount === count;
                    return (
                      <button
                        key={count}
                        type="button"
                        onClick={() => onSelectQuestionCount(count)}
                        className={`py-2.5 px-2 rounded-xl text-sm font-bold border transition-all whitespace-nowrap tabular-nums ${
                          active
                            ? 'bg-gradient-to-b from-[#1E88F0] to-[#0D5BB8] text-white border-[#0D5BB8] shadow-sm'
                            : 'bg-white text-[#12345A] border-[#CFE3F8] hover:border-[#1677D2] hover:bg-[#F2F7FC]'
                        }`}
                      >
                        {count} câu
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Card B: Cấu trúc đề theo kiến thức */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => onNavigate('quiz')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onNavigate('quiz');
                }
              }}
              className="md:col-span-5 rounded-2xl bg-white/80 border border-[#CFE3F8] shadow-xs overflow-hidden flex flex-col justify-between cursor-pointer hover:border-[#1677D2] transition-colors text-left"
            >
              <div>
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0A2B5B] to-[#144B96] text-white px-3.5 py-1.5 rounded-br-2xl text-sm font-bold">
                  <Target className="h-4 w-4 text-[#7DD3FC]" />
                  <span>Cấu trúc đề theo kiến thức</span>
                </div>
              </div>

              <div className="p-3.5 flex-1 flex items-center">
                <div className="grid grid-cols-3 gap-2 w-full text-center">
                  <div className="rounded-xl bg-[#D6ECFE] border border-[#B2D8FA] px-2 py-2">
                    <div className="text-xs font-bold text-[#12345A]">Nhận biết</div>
                    <div className="text-lg font-bold text-[#0D4A8C] tabular-nums leading-tight mt-0.5">
                      40%
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#D8EFE0] border border-[#B4DFC2] px-2 py-2">
                    <div className="text-xs font-bold text-[#12345A]">Thông hiểu</div>
                    <div className="text-lg font-bold text-[#116A3F] tabular-nums leading-tight mt-0.5">
                      40%
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#FCE3C2] border border-[#F5CA94] px-2 py-2">
                    <div className="text-xs font-bold text-[#12345A]">Vận dụng</div>
                    <div className="text-lg font-bold text-[#9A4D08] tabular-nums leading-tight mt-0.5">
                      20%
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card C: 3 câu thực hành mỗi bài */}
            <button
              type="button"
              onClick={() => onNavigate('cases')}
              className="md:col-span-3 rounded-2xl bg-white/85 border border-[#CFE3F8] shadow-xs p-3.5 flex flex-col items-center justify-between text-center hover:border-[#1677D2] hover:bg-white transition-all group"
            >
              <div className="flex items-start gap-2 text-left w-full justify-center">
                <FlaskConical className="h-5 w-5 text-[#0A2B5B] shrink-0 mt-0.5" />
                <div className="text-sm font-bold text-[#12345A] leading-snug group-hover:text-[#1677D2]">
                  3 câu thực hành mỗi bài
                </div>
              </div>
              <div className="mt-2 flex items-center justify-center">
                <NotebookPen className="h-9 w-9 text-[#1677D2] group-hover:scale-105 transition-transform" />
              </div>
            </button>
          </section>

          {/* SECTION 3: 4-Item Quick Feature Strip */}
          <section className="rounded-2xl bg-white/85 border border-[#CFE3F8] shadow-xs px-3 py-2.5">
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D5E6F7]">
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="flex items-center justify-center gap-2 py-1.5 px-2 text-xs sm:text-sm font-bold text-[#12345A] hover:text-[#1677D2] transition-colors"
              >
                <CheckCircle2 className="h-4 w-4 text-[#1677D2] shrink-0" />
                <span className="whitespace-nowrap">Chấm điểm tự động</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('assistant')}
                className="flex items-center justify-center gap-2 py-1.5 px-2 text-xs sm:text-sm font-bold text-[#12345A] hover:text-[#1677D2] transition-colors"
              >
                <Lightbulb className="h-4 w-4 text-[#F59E0B] shrink-0" />
                <span className="whitespace-nowrap">Giải thích đáp án</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('results')}
                className="flex items-center justify-center gap-2 py-1.5 px-2 text-xs sm:text-sm font-bold text-[#12345A] hover:text-[#1677D2] transition-colors"
              >
                <History className="h-4 w-4 text-[#1677D2] shrink-0" />
                <span className="whitespace-nowrap">Lưu lịch sử</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('results')}
                className="flex items-center justify-center gap-2 py-1.5 px-2 text-xs sm:text-sm font-bold text-[#12345A] hover:text-[#1677D2] transition-colors"
              >
                <FileSpreadsheet className="h-4 w-4 text-[#1677D2] shrink-0" />
                <span className="whitespace-nowrap">Xuất Excel / PDF</span>
              </button>
            </div>
          </section>

          {/* SECTION 4: Bottom Analytics Chart + 3 Vibrant KPI Tiles + Slogan */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
            {/* Left: Theo dõi kết quả học tập */}
            <div className="lg:col-span-6 rounded-2xl bg-white/85 border border-[#CFE3F8] shadow-xs overflow-hidden flex flex-col justify-between">
              <div className="flex items-center justify-between pr-3">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0A2B5B] to-[#144B96] text-white px-4 py-1.5 rounded-br-2xl text-sm font-bold">
                  <BarChart3 className="h-4 w-4 text-[#7DD3FC]" />
                  <span>Theo dõi kết quả học tập</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('results')}
                  className="text-xs font-bold text-[#1677D2] hover:underline whitespace-nowrap"
                >
                  Chi tiết →
                </button>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-center min-h-[175px]">
                {chartData.length === 0 ? (
                  <div className="relative h-36 flex flex-col justify-between pl-8 pr-2 pt-1 pb-2">
                    {[100, 80, 60, 40, 20, 0].map((val) => (
                      <div key={val} className="relative flex items-center w-full">
                        <span className="absolute -left-8 text-[11px] text-[#3B6496] tabular-nums w-6 text-right">
                          {val}
                        </span>
                        <div
                          className={`w-full border-b ${
                            val === 0 ? 'border-[#6495CE]' : 'border-[#DCEAF8]'
                          }`}
                        />
                      </div>
                    ))}
                    <div className="absolute inset-0 pl-8 flex flex-col items-center justify-center pointer-events-none">
                      <BarChart3 className="h-11 w-11 text-[#94A3B8]/60 mb-1" />
                      <span className="text-sm font-bold text-[#1E3A5F]">
                        Chưa có dữ liệu thống kê
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="h-40 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="dashScoreGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#1677D2" stopOpacity={0.35} />
                            <stop offset="95%" stopColor="#1677D2" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#DCEAF8" />
                        <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#12345A' }} />
                        <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#12345A' }} />
                        <Tooltip
                          formatter={(val: unknown) => [`${val}%`, 'Tỉ lệ đúng']}
                          labelFormatter={(label) => `Lượt ${label}`}
                        />
                        <Area
                          type="monotone"
                          dataKey="pct"
                          stroke="#1677D2"
                          strokeWidth={2.2}
                          fill="url(#dashScoreGrad)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            </div>

            {/* Right: 3 Vibrant Metric Cards + Slogan Bar */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-3">
              <div className="grid grid-cols-3 gap-3 flex-1">
                {/* Blue Tile: Bài học */}
                <button
                  type="button"
                  onClick={() => onNavigate('library')}
                  className="rounded-2xl bg-gradient-to-b from-[#1390F6] to-[#085AC4] text-white p-3.5 shadow-sm hover:brightness-105 transition-all flex flex-col items-center justify-center text-center gap-1.5 border border-[#60B8FF]/40"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
                    <BookOpen className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#E0F2FE]">Bài học</div>
                  <div className="text-xl sm:text-2xl font-bold text-white tabular-nums leading-none">
                    {pdfReadyCount}/{totalLessons}
                  </div>
                </button>

                {/* Emerald Tile: Lượt ôn tập */}
                <button
                  type="button"
                  onClick={() => onNavigate('results')}
                  className="rounded-2xl bg-gradient-to-b from-[#15AB6F] to-[#0A784A] text-white p-3.5 shadow-sm hover:brightness-105 transition-all flex flex-col items-center justify-center text-center gap-1.5 border border-[#6EE7B7]/40"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
                    <RefreshCw className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#DCFCE7]">Lượt ôn tập</div>
                  <div className="text-xl sm:text-2xl font-bold text-white tabular-nums leading-none">
                    {totalAttempts > 0 ? totalAttempts : '—'}
                  </div>
                </button>

                {/* Purple Tile: Tiến độ */}
                <button
                  type="button"
                  onClick={() => onNavigate('results')}
                  className="rounded-2xl bg-gradient-to-b from-[#8153FF] to-[#5229B2] text-white p-3.5 shadow-sm hover:brightness-105 transition-all flex flex-col items-center justify-center text-center gap-1.5 border border-[#C4B5FD]/40"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
                    <Trophy className="h-5 w-5 text-[#FDE047]" />
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#EDE9FE]">Tiến độ</div>
                  <div className="text-xl sm:text-2xl font-bold text-white tabular-nums leading-none">
                    {totalAttempts > 0 || completedLessonIds.length > 0 ? `${completionRate}%` : '—'}
                  </div>
                </button>
              </div>

              {/* Slogan Strip */}
              <div className="rounded-2xl bg-white/85 border border-[#CFE3F8] shadow-xs px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Star className="h-4 w-4 text-[#F59E0B] fill-[#F59E0B] shrink-0" />
                  <span className="text-sm font-bold italic text-[#12345A] truncate">
                    Kiến thức hôm nay – Thành công ngày mai
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onOpenPdfModal}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1677D2] hover:underline whitespace-nowrap shrink-0"
                >
                  <FileSearch className="h-3.5 w-3.5" />
                  <span>Xem SGK PDF</span>
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT SIDE PANEL: AI STUDY ASSISTANT (3 cols) */}
        <aside className="xl:col-span-3 rounded-2xl bg-gradient-to-b from-[#134E9E] via-[#0E3A7E] to-[#082555] text-white border border-[#39A9FF]/40 shadow-md overflow-hidden flex flex-col justify-between">
          {/* Header */}
          <div className="bg-[#092757]/90 px-4 py-3 border-b border-white/15 flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#12345A]">
              <Bot className="h-4 w-4" />
            </div>
            <h2 className="text-sm sm:text-base font-bold tracking-wide text-white whitespace-nowrap">
              AI STUDY ASSISTANT
            </h2>
          </div>

          {/* Center Friendly AI Study Robot Reading Open Book SVG */}
          <div className="relative flex-1 flex flex-col items-center justify-center px-4 py-4 min-h-[210px]">
            <svg viewBox="0 0 220 190" className="w-44 h-40 drop-shadow-lg" fill="none" aria-hidden="true">
              <defs>
                <radialGradient id="robotAura" cx="50%" cy="48%" r="48%">
                  <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.55" />
                  <stop offset="65%" stopColor="#3B82F6" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#0E3A7E" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="robotBody" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#CBE4FF" />
                </linearGradient>
                <linearGradient id="bookGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#60A5FA" />
                  <stop offset="50%" stopColor="#E0F2FE" />
                  <stop offset="100%" stopColor="#60A5FA" />
                </linearGradient>
              </defs>

              <circle cx="110" cy="92" r="84" fill="url(#robotAura)" />

              {/* Antenna */}
              <line x1="110" y1="14" x2="110" y2="26" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" />
              <circle cx="110" cy="12" r="5" fill="#67E8F9" />

              {/* Side Headphones */}
              <rect x="52" y="45" width="12" height="28" rx="6" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.5" />
              <rect x="156" y="45" width="12" height="28" rx="6" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.5" />

              {/* Robot Head */}
              <rect x="62" y="26" width="96" height="66" rx="30" fill="url(#robotBody)" stroke="#93C5FD" strokeWidth="2" />
              {/* Visor Screen */}
              <rect x="74" y="40" width="72" height="40" rx="18" fill="#0B2249" stroke="#38BDF8" strokeWidth="1.5" />
              {/* Happy Eyes */}
              <path d="M88 57 Q95 49 102 57" stroke="#67E8F9" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M118 57 Q125 49 132 57" stroke="#67E8F9" strokeWidth="3.2" strokeLinecap="round" />
              {/* Smile */}
              <path d="M103 67 Q110 73 117 67" stroke="#67E8F9" strokeWidth="2.5" strokeLinecap="round" />

              {/* Torso */}
              <rect x="78" y="95" width="64" height="44" rx="18" fill="url(#robotBody)" stroke="#93C5FD" strokeWidth="1.8" />
              <circle cx="110" cy="112" r="7" fill="#38BDF8" fillOpacity="0.35" stroke="#38BDF8" strokeWidth="1.5" />

              {/* Arms holding Book */}
              <path d="M78 104 Q58 112 66 130" stroke="#E0F2FE" strokeWidth="10" strokeLinecap="round" />
              <path d="M142 104 Q162 112 154 130" stroke="#E0F2FE" strokeWidth="10" strokeLinecap="round" />

              {/* Glowing Open Book */}
              <path
                d="M64 128 Q87 120 110 130 Q133 120 156 128 L161 154 Q134 146 110 156 Q86 146 59 154 Z"
                fill="url(#bookGlow)"
                stroke="#BAE6FD"
                strokeWidth="1.8"
              />
              <line x1="110" y1="130" x2="110" y2="156" stroke="#1D4ED8" strokeWidth="2" />
              {/* Light rays from book */}
              <path d="M90 120 L84 104 M110 118 L110 100 M130 120 L136 104" stroke="#E0F2FE" strokeOpacity="0.65" strokeWidth="1.8" strokeLinecap="round" />

              {/* Digital Base Wave */}
              <path d="M22 172 Q70 158 110 170 T198 166" stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="2" fill="none" />
              <path d="M14 180 Q76 168 128 178 T206 174" stroke="#7DD3FC" strokeOpacity="0.4" strokeWidth="1.5" fill="none" />
            </svg>
          </div>

          {/* 3 Quick Action Buttons matching mockup */}
          <div className="px-4 pb-5 space-y-2.5">
            <button
              type="button"
              onClick={() => onOpenAiAction('questions')}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2292FC] to-[#0E64CC] hover:brightness-110 px-4 py-2.5 text-sm font-bold text-white shadow-sm border border-[#7DD3FC]/40 transition-all whitespace-nowrap"
            >
              <Plus className="h-4 w-4 shrink-0" />
              <span>Tạo thêm câu hỏi</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenAiAction('explain')}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#22AD61] to-[#137C43] hover:brightness-110 px-4 py-2.5 text-sm font-bold text-white shadow-sm border border-[#6EE7B7]/40 transition-all whitespace-nowrap"
            >
              <MessageSquare className="h-4 w-4 shrink-0" />
              <span>Giải thích kiến thức</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenAiAction('exam')}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#855AF0] to-[#5932C4] hover:brightness-110 px-4 py-2.5 text-sm font-bold text-white shadow-sm border border-[#C4B5FD]/40 transition-all whitespace-nowrap"
            >
              <ClipboardCheck className="h-4 w-4 shrink-0" />
              <span>Tạo đề mới</span>
            </button>
          </div>
        </aside>
      </div>

      {/* Real Activity History Strip (only shown when real records exist) */}
      {recentActivities.length > 0 && (
        <section className="rounded-2xl bg-white/85 border border-[#CFE3F8] p-4 sm:p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#1677D2]" />
              <h3 className="text-base font-bold text-[#12345A]">
                Hoạt động học tập gần đây {averageScore ? `(Điểm TB: ${averageScore}/10)` : ''}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('results')}
              className="text-xs font-bold text-[#1677D2] hover:underline whitespace-nowrap"
            >
              Xem toàn bộ kết quả →
            </button>
          </div>
          <div className="divide-y divide-[#DCEAF8]">
            {recentActivities.map((act) => (
              <div
                key={act.id}
                className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#12345A] truncate">{act.title}</div>
                  <div className="text-xs text-slate-600">
                    <span>{act.detail}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span className="tabular-nums">{formatDateTime(act.time)}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(act.targetModule)}
                  className="self-start sm:self-center text-xs font-bold text-[#1677D2] hover:underline whitespace-nowrap shrink-0"
                >
                  Chi tiết
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
