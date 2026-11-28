/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  FileSearch,
  GraduationCap,
  Play,
  User,
  X,
} from 'lucide-react';
import { AiAssistantView, type AiQuickActionType } from './components/AiAssistantView';
import { CasePracticeView } from './components/CasePracticeView';
import { DashboardView } from './components/DashboardView';
import { LessonLibraryView } from './components/LessonLibraryView';
import { MockExamView } from './components/MockExamView';
import { QuestionBankView } from './components/QuestionBankView';
import { QuizPracticeView } from './components/QuizPracticeView';
import { ResultsView } from './components/ResultsView';
import { SettingsView } from './components/SettingsView';
import { Sidebar } from './components/Sidebar';
import { SummaryView } from './components/SummaryView';
import { TextbookPdfModal } from './components/TextbookPdfModal';
import { TopBar } from './components/TopBar';
import type {
  AiSummaryData,
  AppModule,
  AppSettings,
  CaseScenario,
  CaseSubmission,
  ChatMessage,
  Lesson,
  Question,
  QuizResult,
} from './types/learning';
import { isDuplicateQuestion } from './utils/quizMatrix';
import { storage } from './utils/storage';

const SUBPAGE_LABELS: Record<AppModule, string> = {
  dashboard: 'Trang chủ',
  library: 'Thư viện bài học',
  summary: 'Tóm tắt kiến thức & Sơ đồ tư duy',
  quiz: 'Ôn tập trắc nghiệm thông minh',
  exam: 'Kiểm tra thử độc lập',
  cases: 'Thực hành tình huống thực tiễn',
  bank: 'Quản lý ngân hàng câu hỏi',
  results: 'Kết quả học tập & Xuất báo cáo',
  assistant: 'Trợ lý AI học tập (AI Study Assistant)',
  settings: 'Cài đặt hệ thống & Tài liệu SGK',
};

export default function App() {
  const [activeModule, setActiveModule] = useState<AppModule>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pdfModalOpen, setPdfModalOpen] = useState(false);

  const [settings, setSettings] = useState<AppSettings>(() => storage.getSettings());
  const [lessons, setLessons] = useState<Lesson[]>(() => storage.getLessons());
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(() =>
    storage.getCompletedLessons()
  );
  const [questions, setQuestions] = useState<Question[]>(() => storage.getQuestions());
  const [results, setResults] = useState<QuizResult[]>(() => storage.getResults());
  const [caseSubmissions, setCaseSubmissions] = useState<CaseSubmission[]>(() =>
    storage.getCaseSubmissions()
  );
  const [aiSummaries, setAiSummaries] = useState<Record<string, AiSummaryData>>(() =>
    storage.getAiSummaries()
  );
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(() => storage.getChatHistory());

  const [selectedLessonId, setSelectedLessonId] = useState<string>('bai-1');
  const [preferredQuestionCount, setPreferredQuestionCount] = useState<10 | 20 | 30>(10);
  const [pendingAiAction, setPendingAiAction] = useState<AiQuickActionType | null>(null);
  const [justStarted, setJustStarted] = useState(false);

  const [studentNameDraft, setStudentNameDraft] = useState<string>(() => settings.studentName);
  const [nameError, setNameError] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    setStudentNameDraft(settings.studentName);
  }, [settings.studentName]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  }, []);

  const handleSaveSettings = useCallback(
    (next: AppSettings) => {
      setSettings(next);
      storage.saveSettings(next);
      showToast('Đã lưu cài đặt hệ thống.');
    },
    [showToast]
  );

  const handleSaveStudentName = useCallback(
    (name: string) => {
      const next = { ...settings, studentName: name };
      setSettings(next);
      storage.saveSettings(next);
      setJustStarted(true);
      showToast(`Xin chào, ${name}! Đã lưu tên học sinh.`);
    },
    [settings, showToast]
  );

  const handleTopStartSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = studentNameDraft.trim();
    if (trimmed.length < 2) {
      setNameError('Vui lòng nhập họ và tên học sinh (tối thiểu 2 ký tự).');
      return;
    }
    setNameError('');
    handleSaveStudentName(trimmed);
  };

  const handleToggleCompleteLesson = useCallback((id: string) => {
    setCompletedLessonIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      storage.saveCompletedLessons(next);
      return next;
    });
  }, []);

  const handleUpdateLessonContent = useCallback(
    (lessonId: string, patch: Partial<Lesson>) => {
      storage.saveLessonOverride(lessonId, patch);
      setLessons(storage.getLessons());
      showToast('Đã cập nhật nội dung bài học từ tài liệu SGK.');
    },
    [showToast]
  );

  const handleReplaceLessonCases = useCallback(
    (lessonId: string, newCases: CaseScenario[]) => {
      storage.saveLessonOverride(lessonId, { cases: newCases });
      setLessons(storage.getLessons());
      showToast('Đã cập nhật 3 tình huống thực hành mới cho bài học.');
    },
    [showToast]
  );

  const handleAddQuestions = useCallback(
    (newQuestions: Question[]): number => {
      let added = 0;
      setQuestions((prev) => {
        const filtered = newQuestions.filter((nq) => !isDuplicateQuestion(nq.question, prev));
        added = filtered.length;
        if (added === 0) return prev;
        const next = [...filtered, ...prev];
        storage.saveQuestions(next);
        return next;
      });
      if (added > 0) {
        showToast(`Đã thêm ${added} câu hỏi mới vào Ngân hàng câu hỏi.`);
      }
      return added;
    },
    [showToast]
  );

  const handleUpdateQuestion = useCallback(
    (updated: Question) => {
      setQuestions((prev) => {
        const next = prev.map((q) => (q.id === updated.id ? updated : q));
        storage.saveQuestions(next);
        return next;
      });
      showToast('Đã cập nhật câu hỏi.');
    },
    [showToast]
  );

  const handleDeleteQuestion = useCallback(
    (id: string) => {
      setQuestions((prev) => {
        const next = prev.filter((q) => q.id !== id);
        storage.saveQuestions(next);
        return next;
      });
      showToast('Đã xoá câu hỏi khỏi ngân hàng.');
    },
    [showToast]
  );

  const handleSaveResult = useCallback(
    (result: QuizResult) => {
      setResults((prev) => {
        const next = [...prev, result];
        storage.saveResults(next);
        return next;
      });
      if (result.score >= 5 && result.lessonIds.length > 0) {
        setCompletedLessonIds((prev) => {
          const next = Array.from(new Set([...prev, ...result.lessonIds]));
          storage.saveCompletedLessons(next);
          return next;
        });
      }
      showToast(`Đã lưu kết quả (${result.score} điểm) vào hồ sơ học tập!`);
    },
    [showToast]
  );

  const handleDeleteResult = useCallback(
    (id: string) => {
      setResults((prev) => {
        const next = prev.filter((r) => r.id !== id);
        storage.saveResults(next);
        return next;
      });
      showToast('Đã xoá bản ghi kết quả.');
    },
    [showToast]
  );

  const handleSaveCaseSubmission = useCallback(
    (sub: CaseSubmission) => {
      setCaseSubmissions((prev) => {
        const next = [sub, ...prev.filter((item) => item.caseId !== sub.caseId)];
        storage.saveCaseSubmissions(next);
        return next;
      });
      showToast('Đã lưu kết quả phân tích tình huống.');
    },
    [showToast]
  );

  const handleSaveAiSummary = useCallback(
    (lessonId: string, summary: AiSummaryData) => {
      setAiSummaries((prev) => {
        const next = { ...prev, [lessonId]: summary };
        storage.saveAiSummaries(next);
        return next;
      });
      showToast('Đã tạo và lưu tóm tắt kiến thức từ AI.');
    },
    [showToast]
  );

  const handleSaveChatHistory = useCallback((messages: ChatMessage[]) => {
    setChatHistory(messages);
    storage.saveChatHistory(messages);
  }, []);

  const handleNavigate = useCallback((mod: AppModule, lessonId?: string) => {
    if (lessonId) setSelectedLessonId(lessonId);
    setActiveModule(mod);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenAiAction = useCallback(
    (action: AiQuickActionType) => {
      setPendingAiAction(action);
      handleNavigate('assistant');
    },
    [handleNavigate]
  );

  const handleReloadAllData = useCallback(() => {
    setSettings(storage.getSettings());
    setLessons(storage.getLessons());
    setCompletedLessonIds(storage.getCompletedLessons());
    setQuestions(storage.getQuestions());
    setResults(storage.getResults());
    setCaseSubmissions(storage.getCaseSubmissions());
    setAiSummaries(storage.getAiSummaries());
    setChatHistory(storage.getChatHistory());
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#082450] text-[#12345A]">
      {/* Full-Width Top Header Banner matching reference template */}
      <TopBar
        activeModule={activeModule}
        settings={settings}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onOpenPdfModal={() => setPdfModalOpen(true)}
        onNavigateDashboard={() => handleNavigate('dashboard')}
      />

      {/* Body Split: Left Navy Sidebar + Curved Light-Blue Main Workspace */}
      <div className="flex-1 flex min-w-0 bg-gradient-to-b from-[#092554] to-[#07204A]">
        <Sidebar
          activeModule={activeModule}
          onSelectModule={(mod) => handleNavigate(mod)}
          studentName={settings.studentName}
          schoolName={settings.schoolName}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        {/* Curved Frosted Light-Blue Main Content Shell */}
        <div className="flex-1 min-w-0 flex flex-col bg-gradient-to-b from-[#EFF6FE] via-[#EAF3FD] to-[#DFECFA] lg:rounded-tl-[26px] border-t border-l border-white/70 shadow-inner">
          {/* Top Workspace Strip */}
          <div className="border-b border-[#CFE3F8] bg-white/60 backdrop-blur-xs lg:rounded-tl-[26px] px-4 sm:px-6 py-3 no-print">
            {activeModule === 'dashboard' ? (
              <div className="max-w-[1380px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <form
                  onSubmit={handleTopStartSubmit}
                  className="flex flex-wrap items-center gap-2.5 flex-1"
                >
                  <div className="relative flex-1 min-w-[220px] max-w-md">
                    <User className="h-4 w-4 text-[#1677D2] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={studentNameDraft}
                      onChange={(e) => {
                        setStudentNameDraft(e.target.value);
                        if (nameError) setNameError('');
                      }}
                      placeholder="Nhập tên học sinh..."
                      aria-label="Nhập tên học sinh"
                      className="w-full rounded-full border border-[#C6DDF4] bg-white pl-10 pr-4 py-2 text-sm text-[#12345A] shadow-xs focus:border-[#1677D2] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#2192F8] to-[#0E59B8] hover:brightness-110 px-5 py-2 text-sm font-bold text-white shadow-sm border border-[#60B8FF]/50 transition-all whitespace-nowrap shrink-0"
                  >
                    <Play className="h-3.5 w-3.5 fill-white" />
                    <span>Bắt đầu học</span>
                  </button>
                  {nameError && (
                    <span className="text-xs font-bold text-red-600">{nameError}</span>
                  )}
                </form>

                <div className="flex items-center justify-between lg:justify-end gap-4">
                  <div className="flex items-center gap-2 text-[#12345A]">
                    <div className="hidden sm:block h-px w-10 bg-[#9CC4EB]" aria-hidden="true" />
                    <GraduationCap className="h-5 w-5 text-[#12345A] shrink-0" />
                    <span className="text-sm sm:text-base font-bold italic text-[#12345A] whitespace-nowrap">
                      Học thông minh – Vững tương lai
                    </span>
                    <div className="hidden sm:block h-px w-6 bg-[#9CC4EB]" aria-hidden="true" />
                  </div>

                  <button
                    type="button"
                    onClick={() => setPdfModalOpen(true)}
                    className="xl:hidden inline-flex items-center gap-1.5 rounded-lg border border-[#C6DDF4] bg-white px-3 py-1.5 text-xs font-bold text-[#12345A] hover:border-[#1677D2] whitespace-nowrap shrink-0"
                  >
                    <FileSearch className="h-3.5 w-3.5 text-[#1677D2]" />
                    <span>SGK PDF</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => handleNavigate('dashboard')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#C6DDF4] bg-white px-3 py-1.5 text-xs font-bold text-[#12345A] hover:border-[#1677D2] hover:text-[#1677D2] transition-colors whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Trang chủ</span>
                  </button>
                  <h1 className="text-base sm:text-lg font-bold text-[#12345A] truncate">
                    {SUBPAGE_LABELS[activeModule]}
                  </h1>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPdfModalOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#C6DDF4] bg-white px-3 py-1.5 text-xs font-bold text-[#12345A] hover:border-[#1677D2] hover:text-[#1677D2] transition-colors whitespace-nowrap"
                  >
                    <FileSearch className="h-3.5 w-3.5 text-[#1677D2]" />
                    <span>Tài liệu SGK PDF</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Active Subsystem Viewport */}
          <main className="flex-1 p-4 sm:p-5 lg:p-6 max-w-[1380px] w-full mx-auto">
            {activeModule === 'dashboard' && (
              <DashboardView
                settings={settings}
                lessons={lessons}
                completedLessonIds={completedLessonIds}
                results={results}
                caseSubmissions={caseSubmissions}
                preferredQuestionCount={preferredQuestionCount}
                onSelectQuestionCount={setPreferredQuestionCount}
                onNavigate={handleNavigate}
                onOpenAiAction={handleOpenAiAction}
                onOpenPdfModal={() => setPdfModalOpen(true)}
                justStarted={justStarted}
              />
            )}

            {activeModule === 'library' && (
              <LessonLibraryView
                lessons={lessons}
                selectedLessonId={selectedLessonId}
                onSelectLesson={setSelectedLessonId}
                completedLessonIds={completedLessonIds}
                onToggleCompleteLesson={handleToggleCompleteLesson}
                onNavigateWithLesson={handleNavigate}
                onOpenPdfModal={() => setPdfModalOpen(true)}
              />
            )}

            {activeModule === 'summary' && (
              <SummaryView
                lessons={lessons}
                selectedLessonId={selectedLessonId}
                onSelectLesson={setSelectedLessonId}
                aiSummaries={aiSummaries}
                onSaveAiSummary={handleSaveAiSummary}
                onNavigateWithLesson={handleNavigate}
                onOpenPdfModal={() => setPdfModalOpen(true)}
              />
            )}

            {activeModule === 'quiz' && (
              <QuizPracticeView
                studentName={settings.studentName}
                onUpdateStudentName={handleSaveStudentName}
                lessons={lessons}
                questions={questions}
                preselectedLessonId={selectedLessonId}
                preferredQuestionCount={preferredQuestionCount}
                onAddQuestions={handleAddQuestions}
                onSaveResult={handleSaveResult}
              />
            )}

            {activeModule === 'exam' && (
              <MockExamView
                studentName={settings.studentName}
                onUpdateStudentName={handleSaveStudentName}
                lessons={lessons}
                questions={questions}
                preselectedLessonId={selectedLessonId}
                onSaveResult={handleSaveResult}
              />
            )}

            {activeModule === 'cases' && (
              <CasePracticeView
                studentName={settings.studentName}
                lessons={lessons}
                selectedLessonId={selectedLessonId}
                onSelectLesson={setSelectedLessonId}
                submissions={caseSubmissions}
                onSaveSubmission={handleSaveCaseSubmission}
                onReplaceLessonCases={handleReplaceLessonCases}
                onOpenPdfModal={() => setPdfModalOpen(true)}
              />
            )}

            {activeModule === 'bank' && (
              <QuestionBankView
                lessons={lessons}
                questions={questions}
                onAddQuestions={handleAddQuestions}
                onUpdateQuestion={handleUpdateQuestion}
                onDeleteQuestion={handleDeleteQuestion}
              />
            )}

            {activeModule === 'results' && (
              <ResultsView
                settings={settings}
                lessons={lessons}
                results={results}
                onDeleteResult={handleDeleteResult}
                onNavigateWithLesson={handleNavigate}
              />
            )}

            {activeModule === 'assistant' && (
              <AiAssistantView
                studentName={settings.studentName}
                lessons={lessons}
                questions={questions}
                results={results}
                chatHistory={chatHistory}
                pendingQuickAction={pendingAiAction}
                onConsumeQuickAction={() => setPendingAiAction(null)}
                onSaveChatHistory={handleSaveChatHistory}
                onAddQuestions={handleAddQuestions}
                onReplaceLessonCases={handleReplaceLessonCases}
                onNavigateWithLesson={handleNavigate}
              />
            )}

            {activeModule === 'settings' && (
              <SettingsView
                settings={settings}
                lessons={lessons}
                onSaveSettings={handleSaveSettings}
                onOpenPdfModal={() => setPdfModalOpen(true)}
                onReloadAllData={handleReloadAllData}
              />
            )}
          </main>
        </div>
      </div>

      {/* SGK PDF Viewer & Uploader Modal */}
      <TextbookPdfModal
        isOpen={pdfModalOpen}
        onClose={() => setPdfModalOpen(false)}
        lessons={lessons}
        onUpdateLessonContent={handleUpdateLessonContent}
        onUpdateTextbookSourceName={(sourceName) =>
          handleSaveSettings({ ...settings, textbookSourceName: sourceName })
        }
      />

      {/* Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-xl bg-[#0B2B5C] text-white px-4 py-3 shadow-lg border border-[#39A9FF]/50 text-sm no-print">
          <CheckCircle2 className="h-4 w-4 text-[#14B8A6] shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="text-white/70 hover:text-white"
            aria-label="Đóng thông báo"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
