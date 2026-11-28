import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, FileUp, Loader2, Sparkles, X } from 'lucide-react';
import { BUILTIN_PDF_PATH } from '../data/textbookData';
import { aiService } from '../services/aiService';
import type { Lesson } from '../types/learning';

interface TextbookPdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  lessons: Lesson[];
  onUpdateLessonContent: (lessonId: string, patch: Partial<Lesson>) => void;
  onUpdateTextbookSourceName: (name: string) => void;
}

export const TextbookPdfModal: React.FC<TextbookPdfModalProps> = ({
  isOpen,
  onClose,
  lessons,
  onUpdateLessonContent,
  onUpdateTextbookSourceName,
}) => {
  const [activeTab, setActiveTab] = useState<'viewer' | 'upload'>('viewer');
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);
  const [localPreviewName, setLocalPreviewName] = useState<string>('');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    lessons.find((l) => !l.hasContent)?.id || 'bai-12'
  );
  const [rawText, setRawText] = useState('');
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  if (!isOpen) return null;

  const activePdfUrl = localPreviewUrl || BUILTIN_PDF_PATH;

  const selectedLesson = lessons.find((l) => l.id === selectedLessonId) || lessons[0];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setPdfFile(file);
    setStatusMsg(null);
  };

  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = String(reader.result || '');
        const base64 = result.includes(',') ? result.split(',')[1] : result;
        resolve(base64);
      };
      reader.onerror = () => reject(new Error('Không thể đọc tệp PDF.'));
      reader.readAsDataURL(file);
    });

  const handleExtractAndSave = async () => {
    if (!pdfFile && rawText.trim().length < 40) {
      setStatusMsg({
        type: 'error',
        text: 'Vui lòng chọn tệp PDF sách giáo khoa hoặc dán tối thiểu 40 ký tự nội dung bài học.',
      });
      return;
    }

    setIsProcessing(true);
    setStatusMsg(null);
    try {
      let pdfBase64: string | undefined;
      if (pdfFile) {
        if (pdfFile.size > 15 * 1024 * 1024) {
          throw new Error('Tệp PDF vượt quá 15MB. Vui lòng tách chương/bài nhỏ hơn để AI trích xuất chính xác.');
        }
        pdfBase64 = await fileToBase64(pdfFile);
      }

      const extracted = await aiService.parseTextbook({
        lessonTitle: selectedLesson.title,
        topicTitle: selectedLesson.topicTitle,
        pdfBase64,
        rawText: pdfBase64 ? undefined : rawText,
      });

      if (!extracted.foundInDocument) {
        setStatusMsg({
          type: 'error',
          text: `Không tìm thấy nội dung của "${selectedLesson.title}" trong tài liệu vừa tải lên. Hệ thống không tự bịa nội dung.`,
        });
        return;
      }

      onUpdateLessonContent(selectedLesson.id, {
        hasContent: true,
        isPartialPdf: false,
        partialNote: undefined,
        objectives: extracted.objectives,
        keyContent: extracted.keyContent,
        concepts: extracted.concepts,
        examples: extracted.examples,
        remember: extracted.remember,
        keywords: extracted.keywords,
        mindMapBranches: extracted.keyContent.slice(0, 4).map((sec) => ({
          title: sec.heading,
          children: sec.points.slice(0, 3),
        })),
      });

      if (pdfFile) {
        onUpdateTextbookSourceName(`Đã bổ sung từ tệp: ${pdfFile.name}`);
      }

      setStatusMsg({
        type: 'success',
        text: `Đã trích xuất và nạp thành công nội dung "${selectedLesson.title}" vào Thư viện bài học!`,
      });
      setRawText('');
    } catch (err) {
      setStatusMsg({
        type: 'error',
        text: err instanceof Error ? err.message : 'Lỗi khi trích xuất tài liệu.',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#12345A]/60 p-4 no-print">
      <div className="w-full max-w-5xl max-h-[90vh] flex flex-col rounded-xl bg-white border border-[#DCE6F2] shadow-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#12345A] text-white">
          <div>
            <h2 className="text-lg font-bold">Tài liệu Sách giáo khoa Giáo dục Kinh tế và Pháp luật 10</h2>
            <p className="text-xs text-[#93C5FD] mt-0.5">
              Bản PDF mẫu đã nạp sẵn nội dung Bài 1 – Bài 11 (Trang 1–80). Có thể tải bổ sung file PDF cho Bài 12 – Bài 21.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10"
            aria-label="Đóng cửa sổ tài liệu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 px-6 py-3 bg-[#F2F7FC] border-b border-[#DCE6F2]">
          <button
            type="button"
            onClick={() => setActiveTab('viewer')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
              activeTab === 'viewer'
                ? 'bg-[#1677D2] text-white'
                : 'bg-white text-[#12345A] border border-[#DCE6F2] hover:bg-slate-50'
            }`}
          >
            Xem file SGK PDF gốc
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
              activeTab === 'upload'
                ? 'bg-[#1677D2] text-white'
                : 'bg-white text-[#12345A] border border-[#DCE6F2] hover:bg-slate-50'
            }`}
          >
            Tải lên &amp; Nạp thêm bài học từ PDF
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'viewer' ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#F2F7FC] border border-[#DCE6F2] px-4 py-3 text-sm">
                <span className="truncate max-w-xl">
                  Tệp nguồn:{' '}
                  <strong>
                    {localPreviewName ||
                      'SGK Giáo dục Kinh tế và Pháp luật 10 (Kết nối tri thức với cuộc sống)'}
                  </strong>
                </span>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <label className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE6F2] bg-white px-3 py-1.5 text-xs font-bold text-[#12345A] hover:border-[#1677D2] cursor-pointer">
                    <FileUp className="h-3.5 w-3.5 text-[#1677D2]" />
                    <span>Mở PDF từ máy tính</span>
                    <input
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        if (localPreviewUrl) URL.revokeObjectURL(localPreviewUrl);
                        setLocalPreviewUrl(URL.createObjectURL(file));
                        setLocalPreviewName(file.name);
                      }}
                    />
                  </label>
                  <a
                    href={activePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-[#1677D2] hover:underline"
                  >
                    <span>Mở ở thẻ mới</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
              <div className="w-full h-[58vh] rounded-lg border border-[#DCE6F2] overflow-hidden bg-slate-100">
                <iframe
                  src={activePdfUrl}
                  title="Sách giáo khoa Giáo dục Kinh tế và Pháp luật 10 PDF"
                  className="w-full h-full"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-5 max-w-3xl mx-auto">
              <div className="rounded-xl border border-[#DCE6F2] bg-[#F2F7FC] p-4 text-sm text-[#12345A]">
                Chọn bài học cần nạp nội dung (đặc biệt các bài từ <strong>Bài 12 đến Bài 21</strong> chưa có trong bản PDF mẫu), sau đó tải lên tệp PDF sách giáo khoa đầy đủ hoặc dán nội dung văn bản bài học để AI trích xuất chuẩn xác vào Thư viện bài học.
              </div>

              <div>
                <label className="block text-sm font-bold text-[#12345A] mb-1.5">
                  1. Chọn bài học mục tiêu
                </label>
                <select
                  value={selectedLessonId}
                  onChange={(e) => setSelectedLessonId(e.target.value)}
                  className="w-full rounded-lg border border-[#DCE6F2] bg-white px-3.5 py-2.5 text-sm text-[#12345A] focus:border-[#1677D2] focus:outline-none"
                >
                  {lessons.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.title} {l.hasContent ? (l.isPartialPdf ? '(Có phần đầu)' : '(Đã có nội dung)') : '(Chưa có nội dung PDF)'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#12345A] mb-1.5">
                  2. Tải lên tệp SGK PDF (tối đa 15MB)
                </label>
                <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#39A9FF] bg-[#F2F7FC] p-6 cursor-pointer hover:bg-[#E8F2FC] transition-colors">
                  <FileUp className="h-8 w-8 text-[#1677D2] mb-2" />
                  <span className="text-sm font-bold text-[#12345A]">
                    {pdfFile ? pdfFile.name : 'Nhấn để chọn tệp .pdf từ máy tính'}
                  </span>
                  <span className="text-xs text-slate-600 mt-1">
                    Hệ thống sẽ trích xuất mục tiêu, kiến thức trọng tâm, khái niệm, ví dụ và ghi nhớ.
                  </span>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#12345A] mb-1.5">
                  Hoặc dán trực tiếp nội dung văn bản bài học từ SGK
                </label>
                <textarea
                  rows={5}
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  placeholder="Dán nội dung bài học từ SGK vào đây nếu không tải tệp PDF..."
                  className="w-full rounded-lg border border-[#DCE6F2] bg-white px-3.5 py-2.5 text-sm text-[#12345A] focus:border-[#1677D2] focus:outline-none"
                />
              </div>

              {statusMsg && (
                <div
                  className={`flex items-start gap-2.5 rounded-lg p-3.5 text-sm border ${
                    statusMsg.type === 'success'
                      ? 'bg-teal-50 border-teal-200 text-teal-900'
                      : 'bg-red-50 border-red-200 text-red-900'
                  }`}
                >
                  {statusMsg.type === 'success' && <CheckCircle2 className="h-5 w-5 text-[#0D9488] shrink-0" />}
                  <span>{statusMsg.text}</span>
                </div>
              )}

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-lg border border-[#DCE6F2] text-sm font-bold text-[#12345A] hover:bg-slate-50"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  onClick={handleExtractAndSave}
                  disabled={isProcessing}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1677D2] text-white text-sm font-bold hover:bg-[#12345A] disabled:opacity-60 transition-colors"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Đang trích xuất từ tài liệu...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      <span>Trích xuất &amp; Lưu bài học</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
