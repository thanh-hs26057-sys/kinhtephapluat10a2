import React, { useMemo } from 'react';
import {
  AlertCircle,
  BookOpen,
  Download,
  FileSpreadsheet,
  Printer,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { AppModule, AppSettings, Lesson, QuizResult } from '../types/learning';
import {
  exportResultsToCsv,
  exportResultsToExcel,
  formatDateTime,
  formatDuration,
} from '../utils/exportReports';

interface ResultsViewProps {
  settings: AppSettings;
  lessons: Lesson[];
  results: QuizResult[];
  onDeleteResult: (id: string) => void;
  onNavigateWithLesson: (mod: AppModule, lessonId?: string) => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({
  settings,
  lessons,
  results,
  onDeleteResult,
  onNavigateWithLesson,
}) => {
  const sortedResults = useMemo(
    () => [...results].sort((a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime()),
    [results]
  );

  const reverseResults = useMemo(() => [...sortedResults].reverse(), [sortedResults]);

  const stats = useMemo(() => {
    if (results.length === 0) {
      return {
        avgScore: 0,
        avgAccuracy: 0,
        nbAcc: 0,
        thAcc: 0,
        vdAcc: 0,
      };
    }
    const avgScore =
      Math.round((results.reduce((s, r) => s + r.score, 0) / results.length) * 100) / 100;
    const totalQ = results.reduce((s, r) => s + r.totalQuestions, 0);
    const totalCorrect = results.reduce((s, r) => s + r.correctCount, 0);
    const avgAccuracy = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : 0;

    const sumLvl = (key: 'nhanBiet' | 'thongHieu' | 'vanDung') => {
      const t = results.reduce((s, r) => s + r.breakdown[key].total, 0);
      const c = results.reduce((s, r) => s + r.breakdown[key].correct, 0);
      return t > 0 ? Math.round((c / t) * 100) : 0;
    };

    return {
      avgScore,
      avgAccuracy,
      nbAcc: sumLvl('nhanBiet'),
      thAcc: sumLvl('thongHieu'),
      vdAcc: sumLvl('vanDung'),
    };
  }, [results]);

  const progressChartData = useMemo(
    () =>
      sortedResults.map((r, idx) => ({
        name: `Lần ${idx + 1}`,
        score: r.score,
        accuracy: r.percentage,
        label: r.lessonTitles[0] || r.topicTitle,
      })),
    [sortedResults]
  );

  const levelChartData = useMemo(
    () => [
      { name: 'Nhận biết', accuracy: stats.nbAcc },
      { name: 'Thông hiểu', accuracy: stats.thAcc },
      { name: 'Vận dụng', accuracy: stats.vdAcc },
    ],
    [stats]
  );

  const weakLessons = useMemo(() => {
    const map: Record<string, { lessonId: string; title: string; scores: number[] }> = {};
    for (const r of results) {
      for (const lid of r.lessonIds) {
        const lessonObj = lessons.find((l) => l.id === lid);
        const title = lessonObj?.title || lid;
        if (!map[lid]) map[lid] = { lessonId: lid, title, scores: [] };
        map[lid].scores.push(r.score);
      }
    }
    return Object.values(map)
      .map((item) => ({
        ...item,
        avg: Math.round((item.scores.reduce((a, b) => a + b, 0) / item.scores.length) * 100) / 100,
      }))
      .filter((item) => item.avg < 8)
      .sort((a, b) => a.avg - b.avg);
  }, [results, lessons]);

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Official Print Header (Visible when printing PDF) */}
      <div className="hidden print-only mb-6 text-center space-y-1 border-b-2 border-black pb-4">
        <div className="text-sm font-bold uppercase">TRƯỜNG {settings.schoolName}</div>
        <h1 className="text-2xl font-bold uppercase">BÁO CÁO KẾT QUẢ HỌC TẬP</h1>
        <div className="text-base font-bold uppercase">MÔN {settings.subjectName}</div>
        <div className="text-sm pt-2 flex justify-center gap-8">
          <span>
            Học sinh: <strong>{settings.studentName || 'Chưa cập nhật'}</strong>
          </span>
          <span>
            Giáo viên: <strong>{settings.teacherName}</strong>
          </span>
          <span>Ngày in: {new Date().toLocaleDateString('vi-VN')}</span>
        </div>
      </div>

      {/* Export Action Bar */}
      <div className="rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <h2 className="text-xl font-bold text-[#12345A]">Hồ sơ kết quả học tập</h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Học sinh: <strong>{settings.studentName || 'Chưa cập nhật'}</strong> · Tổng số bài đã lưu:{' '}
            <strong className="tabular-nums">{results.length}</strong>
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => exportResultsToExcel(reverseResults, settings)}
            disabled={results.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0D9488] text-white text-xs font-bold hover:bg-[#0F766E] disabled:opacity-40 whitespace-nowrap"
          >
            <FileSpreadsheet className="h-4 w-4" />
            <span>Xuất Excel (.xlsx)</span>
          </button>

          <button
            type="button"
            onClick={() => exportResultsToCsv(reverseResults, settings)}
            disabled={results.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#DCE6F2] bg-[#F2F7FC] text-[#12345A] text-xs font-bold hover:border-[#1677D2] disabled:opacity-40 whitespace-nowrap"
          >
            <Download className="h-4 w-4" />
            <span>Xuất CSV</span>
          </button>

          <button
            type="button"
            onClick={handlePrintPdf}
            disabled={results.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1677D2] text-white text-xs font-bold hover:bg-[#12345A] disabled:opacity-40 whitespace-nowrap"
          >
            <Printer className="h-4 w-4" />
            <span>Xuất PDF / In báo cáo</span>
          </button>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="rounded-xl bg-white border border-[#DCE6F2] p-10 text-center space-y-4">
          <TrendingUp className="h-10 w-10 text-[#1677D2] mx-auto" />
          <div className="max-w-md mx-auto space-y-1.5">
            <h3 className="text-lg font-bold text-[#12345A]">Chưa có dữ liệu kết quả học tập</h3>
            <p className="text-sm text-slate-600">
              Hệ thống chỉ hiển thị số liệu từ các bài ôn tập hoặc kiểm tra thử bạn đã thực sự hoàn thành và lưu lại.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateWithLesson('quiz')}
              className="px-4 py-2 rounded-lg bg-[#1677D2] text-white text-xs font-bold hover:bg-[#12345A]"
            >
              Ôn tập trắc nghiệm ngay
            </button>
            <button
              type="button"
              onClick={() => onNavigateWithLesson('exam')}
              className="px-4 py-2 rounded-lg border border-[#DCE6F2] text-[#12345A] text-xs font-bold hover:border-[#1677D2]"
            >
              Làm bài kiểm tra thử
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Summary Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
            <div className="rounded-xl bg-white border border-[#DCE6F2] p-4 shadow-sm">
              <div className="text-xs text-slate-600">Điểm trung bình</div>
              <div className="text-2xl font-bold text-[#1677D2] mt-1">{stats.avgScore} / 10</div>
            </div>
            <div className="rounded-xl bg-white border border-[#DCE6F2] p-4 shadow-sm">
              <div className="text-xs text-slate-600">Tỷ lệ trả lời đúng</div>
              <div className="text-2xl font-bold text-[#0D9488] mt-1">{stats.avgAccuracy}%</div>
            </div>
            <div className="rounded-xl bg-white border border-[#DCE6F2] p-4 shadow-sm">
              <div className="text-xs text-slate-600">Tỷ lệ đúng Nhận biết / Thông hiểu</div>
              <div className="text-2xl font-bold text-[#12345A] mt-1">
                {stats.nbAcc}% / {stats.thAcc}%
              </div>
            </div>
            <div className="rounded-xl bg-white border border-[#DCE6F2] p-4 shadow-sm">
              <div className="text-xs text-slate-600">Tỷ lệ đúng Vận dụng</div>
              <div className="text-2xl font-bold text-[#1677D2] mt-1">{stats.vdAcc}%</div>
            </div>
          </div>

          {/* Charts (Recharts) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 no-print">
            <div className="rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm">
              <h3 className="text-base font-bold text-[#12345A] mb-4">
                Biểu đồ tiến bộ điểm số theo thời gian
              </h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={progressChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#12345A' }} />
                    <YAxis domain={[0, 10]} tick={{ fontSize: 12, fill: '#12345A' }} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="score"
                      name="Điểm (thang 10)"
                      stroke="#1677D2"
                      strokeWidth={2.5}
                      dot={{ r: 4, fill: '#12345A' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm">
              <h3 className="text-base font-bold text-[#12345A] mb-4">
                Tỷ lệ trả lời đúng theo mức độ nhận thức (%)
              </h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={levelChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#12345A' }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#12345A' }} />
                    <Tooltip />
                    <Bar dataKey="accuracy" name="Tỷ lệ đúng (%)" fill="#0D9488" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Weak Areas & Recommendations */}
          <div className="rounded-xl bg-white border border-[#DCE6F2] p-5 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-[#12345A] flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-[#1677D2]" />
              <span>Nội dung còn yếu &amp; Gợi ý bài học cần ôn tập</span>
            </h3>

            {weakLessons.length === 0 && stats.vdAcc >= 70 ? (
              <p className="text-sm text-[#0D9488] font-bold">
                Kết quả các bài học của em đang đạt mức tốt (từ 8,0 điểm trở lên). Hãy tiếp tục duy trì và thử sức với đề 30 câu!
              </p>
            ) : (
              <div className="space-y-2.5 text-sm">
                {stats.vdAcc < 70 && (
                  <div className="rounded-lg bg-[#F2F7FC] border border-[#DCE6F2] p-3.5 text-[#12345A]">
                    • Tỷ lệ câu <strong>Vận dụng</strong> hiện đạt{' '}
                    <strong className="tabular-nums">{stats.vdAcc}%</strong>. Em nên luyện thêm{' '}
                    <button
                      type="button"
                      onClick={() => onNavigateWithLesson('cases')}
                      className="font-bold text-[#1677D2] hover:underline"
                    >
                      Thực hành tình huống
                    </button>{' '}
                    để nâng cao khả năng xử lí bài tập thực tế.
                  </div>
                )}

                {weakLessons.map((wl) => (
                  <div
                    key={wl.lessonId}
                    className="rounded-lg bg-amber-50 border border-amber-200 p-3.5 flex flex-wrap items-center justify-between gap-2"
                  >
                    <span className="text-amber-950">
                      • <strong>{wl.title}</strong> (Điểm TB:{' '}
                      <strong className="tabular-nums">{wl.avg}</strong>) — cần ôn lại kiến thức trọng tâm.
                    </span>
                    <div className="flex gap-2 no-print">
                      <button
                        type="button"
                        onClick={() => onNavigateWithLesson('summary', wl.lessonId)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-xs font-bold text-amber-900 hover:bg-amber-100"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>Xem tóm tắt</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigateWithLesson('quiz', wl.lessonId)}
                        className="px-3 py-1.5 rounded-lg bg-[#1677D2] text-white text-xs font-bold hover:bg-[#12345A]"
                      >
                        Ôn tập lại
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Detailed Table */}
          <div className="rounded-xl bg-white border border-[#DCE6F2] shadow-sm overflow-hidden print-page">
            <div className="px-5 py-4 border-b border-[#DCE6F2]">
              <h3 className="text-base font-bold text-[#12345A]">
                Bảng điểm chi tiết các bài đã hoàn thành
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#F2F7FC] text-[#12345A] border-b border-[#DCE6F2]">
                  <tr>
                    <th className="px-4 py-3 font-bold">Ngày giờ</th>
                    <th className="px-4 py-3 font-bold">Học sinh</th>
                    <th className="px-4 py-3 font-bold">Loại bài</th>
                    <th className="px-4 py-3 font-bold">Bài học / Chủ đề</th>
                    <th className="px-4 py-3 font-bold text-right">Đúng/Tổng</th>
                    <th className="px-4 py-3 font-bold text-right">Điểm</th>
                    <th className="px-4 py-3 font-bold text-right">Thời gian</th>
                    <th className="px-4 py-3 font-bold text-right">Mức độ (NB/TH/VD)</th>
                    <th className="px-4 py-3 font-bold text-right no-print">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE6F2] tabular-nums">
                  {reverseResults.map((r) => (
                    <tr key={r.id} className="hover:bg-[#F2F7FC]/60">
                      <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                        {formatDateTime(r.completedAt)}
                      </td>
                      <td className="px-4 py-3 font-bold text-[#12345A]">{r.studentName}</td>
                      <td className="px-4 py-3 text-xs font-bold text-[#1677D2] whitespace-nowrap">
                        {r.type}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-bold text-[#12345A] line-clamp-1">
                          {r.lessonTitles[0] || r.topicTitle}
                        </div>
                        <div className="text-xs text-slate-500 line-clamp-1">{r.topicTitle}</div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        {r.correctCount}/{r.totalQuestions} ({r.percentage}%)
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-[#0D9488]">{r.score}</td>
                      <td className="px-4 py-3 text-right text-xs whitespace-nowrap">
                        {formatDuration(r.durationSeconds)}
                      </td>
                      <td className="px-4 py-3 text-right text-xs whitespace-nowrap">
                        {r.breakdown.nhanBiet.correct}/{r.breakdown.nhanBiet.total} ·{' '}
                        {r.breakdown.thongHieu.correct}/{r.breakdown.thongHieu.total} ·{' '}
                        {r.breakdown.vanDung.correct}/{r.breakdown.vanDung.total}
                      </td>
                      <td className="px-4 py-3 text-right no-print">
                        <button
                          type="button"
                          onClick={() => onDeleteResult(r.id)}
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                          title="Xoá kết quả này"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
