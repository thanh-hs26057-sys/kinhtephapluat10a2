import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Download,
  FileUp,
  RotateCcw,
  Save,
  Server,
  Upload,
} from 'lucide-react';
import { aiService } from '../services/aiService';
import type { AppSettings, Lesson } from '../types/learning';
import { storage } from '../utils/storage';

interface SettingsViewProps {
  settings: AppSettings;
  lessons: Lesson[];
  onSaveSettings: (s: AppSettings) => void;
  onOpenPdfModal: () => void;
  onReloadAllData: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  lessons,
  onSaveSettings,
  onOpenPdfModal,
  onReloadAllData,
}) => {
  const [studentName, setStudentName] = useState(settings.studentName);
  const [teacherName, setTeacherName] = useState(settings.teacherName);
  const [authorName, setAuthorName] = useState(settings.authorName);
  const [notice, setNotice] = useState('');
  const [aiStatus, setAiStatus] = useState<{ aiConfigured: boolean; model: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setStudentName(settings.studentName);
    setTeacherName(settings.teacherName);
    setAuthorName(settings.authorName);
  }, [settings]);

  useEffect(() => {
    aiService
      .checkHealth()
      .then((res) => setAiStatus({ aiConfigured: res.aiConfigured, model: res.model }))
      .catch(() => setAiStatus(null));
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({
      ...settings,
      studentName: studentName.trim(),
      teacherName: teacherName.trim() || 'Cô Ra Al',
      authorName: authorName.trim() || 'Võ Nguyễn Mai Thanh',
    });
    setNotice('Đã lưu cài đặt thông tin học tập.');
  };

  const handleDownloadBackup = () => {
    const content = storage.exportAllBackup();
    const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SMART_LEARNING_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setNotice('Đã tải tệp sao lưu toàn bộ dữ liệu xuống máy tính.');
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        storage.importAllBackup(String(reader.result || ''));
        onReloadAllData();
        setNotice('Đã khôi phục dữ liệu từ tệp sao lưu thành công!');
      } catch {
        setNotice('Tệp sao lưu không đúng định dạng JSON hợp lệ.');
      }
    };
    reader.readAsText(file);
  };

  const handleResetAll = () => {
    storage.resetAll();
    onReloadAllData();
    setConfirmReset(false);
    setNotice('Đã khôi phục dữ liệu hệ thống về trạng thái ban đầu.');
  };

  const readyLessons = lessons.filter((l) => l.hasContent).length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* General Settings */}
      <form
        onSubmit={handleSave}
        className="rounded-xl bg-white border border-[#DCE6F2] p-6 shadow-sm space-y-4"
      >
        <h2 className="text-xl font-bold text-[#12345A]">Cài đặt thông tin lớp học &amp; người dùng</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#12345A] mb-1">Họ và tên học sinh</label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Nhập họ tên học sinh..."
              className="w-full rounded-lg border border-[#DCE6F2] bg-[#F2F7FC] px-3.5 py-2.5 text-sm text-[#12345A] focus:bg-white focus:border-[#1677D2] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#12345A] mb-1">
              Giáo viên hướng dẫn
            </label>
            <input
              type="text"
              value={teacherName}
              onChange={(e) => setTeacherName(e.target.value)}
              className="w-full rounded-lg border border-[#DCE6F2] bg-[#F2F7FC] px-3.5 py-2.5 text-sm text-[#12345A] focus:bg-white focus:border-[#1677D2] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#12345A] mb-1">
              Người thực hiện
            </label>
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              className="w-full rounded-lg border border-[#DCE6F2] bg-[#F2F7FC] px-3.5 py-2.5 text-sm text-[#12345A] focus:bg-white focus:border-[#1677D2] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Trường học</label>
            <input
              type="text"
              value={settings.schoolName}
              disabled
              className="w-full rounded-lg border border-[#DCE6F2] bg-slate-50 px-3.5 py-2.5 text-sm text-slate-600"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-500 mb-1">Môn học</label>
            <input
              type="text"
              value={settings.subjectName}
              disabled
              className="w-full rounded-lg border border-[#DCE6F2] bg-slate-50 px-3.5 py-2.5 text-sm text-slate-600"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1677D2] text-white text-sm font-bold hover:bg-[#12345A]"
          >
            <Save className="h-4 w-4" />
            <span>Lưu cài đặt</span>
          </button>
        </div>
      </form>

      {/* Textbook PDF Management */}
      <div className="rounded-xl bg-white border border-[#DCE6F2] p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-[#12345A]">Quản lý tài liệu Sách giáo khoa PDF</h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Nguồn hiện tại: {settings.textbookSourceName} · Đã có nội dung: {readyLessons}/{lessons.length} bài
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenPdfModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0D9488] text-white text-xs font-bold hover:bg-[#0F766E]"
          >
            <FileUp className="h-4 w-4" />
            <span>Xem / Tải lên SGK PDF</span>
          </button>
        </div>
      </div>

      {/* Data Backup & Architecture Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl bg-white border border-[#DCE6F2] p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-[#12345A]">
            <Database className="h-5 w-5 text-[#1677D2]" />
            <h3 className="text-base font-bold">Sao lưu &amp; Dữ liệu thiết bị (LocalStorage)</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Dữ liệu tên học sinh, tiến độ bài học, ngân hàng câu hỏi và lịch sử kết quả được lưu trực tiếp trên trình duyệt theo cấu trúc mô-đun sẵn sàng nâng cấp lên cơ sở dữ liệu trực tuyến (Firebase / Cloud).
          </p>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#12345A] text-white text-xs font-bold hover:bg-[#1677D2]"
            >
              <Download className="h-4 w-4" />
              <span>Tải dữ liệu (.json)</span>
            </button>

            <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#DCE6F2] bg-[#F2F7FC] text-[#12345A] text-xs font-bold hover:border-[#1677D2] cursor-pointer">
              <Upload className="h-4 w-4" />
              <span>Khôi phục từ tệp</span>
              <input type="file" accept=".json" onChange={handleImportBackup} className="hidden" />
            </label>
          </div>

          <div className="pt-2 border-t border-[#DCE6F2]">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-red-700 hover:underline"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Đặt lại toàn bộ dữ liệu về mặc định</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-red-700 font-bold">Xác nhận xoá lịch sử và đặt lại?</span>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="px-2.5 py-1 rounded bg-red-600 text-white font-bold"
                >
                  Đồng ý
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 rounded border border-[#DCE6F2]"
                >
                  Huỷ
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-xl bg-white border border-[#DCE6F2] p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-[#12345A]">
            <Server className="h-5 w-5 text-[#0D9488]" />
            <h3 className="text-base font-bold">Trạng thái kết nối Gemini AI</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Mọi yêu cầu Gemini AI đều được xử lí an toàn qua máy chủ Express (`/api/ai/*`), không để lộ khoá API trên trình duyệt. Khi AI chưa khả dụng, hệ thống tự động sử dụng ngân hàng câu hỏi có sẵn.
          </p>
          <div className="rounded-lg bg-[#F2F7FC] border border-[#DCE6F2] p-3.5 text-xs space-y-1">
            <div>
              Trạng thái máy chủ AI:{' '}
              <strong className={aiStatus?.aiConfigured ? 'text-[#0D9488]' : 'text-amber-700'}>
                {aiStatus === null
                  ? 'Đang kiểm tra...'
                  : aiStatus.aiConfigured
                  ? 'Đã kết nối sẵn sàng'
                  : 'Chưa phát hiện GEMINI_API_KEY (Cấu hình tại Settings > Secrets)'}
              </strong>
            </div>
            {aiStatus?.model && (
              <div>
                Mô hình sử dụng: <strong>{aiStatus.model}</strong>
              </div>
            )}
          </div>
        </div>
      </div>

      {notice && (
        <div className="rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm font-bold text-teal-900 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
          <span>{notice}</span>
        </div>
      )}
    </div>
  );
};
