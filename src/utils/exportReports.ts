import * as XLSX from 'xlsx';
import type { AppSettings, QuizResult } from '../types/learning';

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins} phút ${secs < 10 ? '0' : ''}${secs} giây`;
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function exportResultsToExcel(results: QuizResult[], settings: AppSettings): void {
  const headerRows = [
    ['BÁO CÁO KẾT QUẢ HỌC TẬP'],
    [`MÔN ${settings.subjectName}`],
    [`TRƯỜNG ${settings.schoolName}`],
    [`Học sinh: ${settings.studentName || 'Chưa cập nhật'}`, `Giáo viên: ${settings.teacherName}`],
    [`Ngày xuất báo cáo: ${new Date().toLocaleString('vi-VN')}`],
    [],
    [
      'STT',
      'Họ tên học sinh',
      'Ngày giờ làm bài',
      'Loại bài',
      'Chủ đề',
      'Bài học',
      'Tổng câu',
      'Số câu đúng',
      'Số câu sai',
      'Điểm số (thang 10)',
      'Tỷ lệ (%)',
      'Thời gian làm bài',
      'Nhận biết (Đúng/Tổng)',
      'Thông hiểu (Đúng/Tổng)',
      'Vận dụng (Đúng/Tổng)',
    ],
  ];

  const dataRows = results.map((r, idx) => [
    idx + 1,
    r.studentName,
    formatDateTime(r.completedAt),
    r.type,
    r.topicTitle,
    r.lessonTitles.join('; '),
    r.totalQuestions,
    r.correctCount,
    r.wrongCount,
    r.score,
    `${r.percentage}%`,
    formatDuration(r.durationSeconds),
    `${r.breakdown.nhanBiet.correct}/${r.breakdown.nhanBiet.total}`,
    `${r.breakdown.thongHieu.correct}/${r.breakdown.thongHieu.total}`,
    `${r.breakdown.vanDung.correct}/${r.breakdown.vanDung.total}`,
  ]);

  const ws = XLSX.utils.aoa_to_sheet([...headerRows, ...dataRows]);
  ws['!cols'] = [
    { wch: 5 },
    { wch: 22 },
    { wch: 18 },
    { wch: 18 },
    { wch: 30 },
    { wch: 36 },
    { wch: 10 },
    { wch: 12 },
    { wch: 12 },
    { wch: 16 },
    { wch: 10 },
    { wch: 18 },
    { wch: 18 },
    { wch: 18 },
    { wch: 18 },
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'KetQuaHocTap');
  const fileName = `BaoCao_KetQua_GDKTPL10_${(settings.studentName || 'HocSinh').replace(/\s+/g, '_')}.xlsx`;
  XLSX.writeFile(wb, fileName);
}

export function exportResultsToCsv(results: QuizResult[], settings: AppSettings): void {
  const escapeCsv = (val: string | number) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const lines: string[] = [
    'BÁO CÁO KẾT QUẢ HỌC TẬP',
    `MÔN ${settings.subjectName}`,
    `TRƯỜNG ${settings.schoolName}`,
    `Học sinh,${escapeCsv(settings.studentName || 'Chưa cập nhật')},Giáo viên,${escapeCsv(settings.teacherName)}`,
    '',
    [
      'STT',
      'Họ tên học sinh',
      'Ngày giờ làm bài',
      'Loại bài',
      'Chủ đề',
      'Tên bài học',
      'Tổng số câu',
      'Số câu đúng',
      'Số câu sai',
      'Điểm số',
      'Tỷ lệ (%)',
      'Thời gian làm bài',
      'Nhận biết',
      'Thông hiểu',
      'Vận dụng',
    ].join(','),
  ];

  results.forEach((r, idx) => {
    lines.push(
      [
        idx + 1,
        escapeCsv(r.studentName),
        escapeCsv(formatDateTime(r.completedAt)),
        escapeCsv(r.type),
        escapeCsv(r.topicTitle),
        escapeCsv(r.lessonTitles.join('; ')),
        r.totalQuestions,
        r.correctCount,
        r.wrongCount,
        r.score,
        `${r.percentage}%`,
        escapeCsv(formatDuration(r.durationSeconds)),
        `${r.breakdown.nhanBiet.correct}/${r.breakdown.nhanBiet.total}`,
        `${r.breakdown.thongHieu.correct}/${r.breakdown.thongHieu.total}`,
        `${r.breakdown.vanDung.correct}/${r.breakdown.vanDung.total}`,
      ].join(',')
    );
  });

  // UTF-8 BOM for proper Vietnamese rendering in Excel
  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `BaoCao_KetQua_GDKTPL10_${(settings.studentName || 'HocSinh').replace(/\s+/g, '_')}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
