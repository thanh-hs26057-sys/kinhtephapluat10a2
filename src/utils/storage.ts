import { INITIAL_LESSONS } from '../data/textbookData';
import { QUESTION_BANK_SEED } from '../data/questionBankSeed';
import type {
  AiSummaryData,
  AppSettings,
  CaseSubmission,
  ChatMessage,
  Lesson,
  Question,
  QuizResult,
} from '../types/learning';

const KEYS = {
  SETTINGS: 'sl_gdktpl10_settings_v1',
  LESSONS: 'sl_gdktpl10_lessons_v1',
  COMPLETED_LESSONS: 'sl_gdktpl10_completed_lessons_v1',
  QUESTIONS: 'sl_gdktpl10_questions_v1',
  RESULTS: 'sl_gdktpl10_results_v1',
  CASE_SUBMISSIONS: 'sl_gdktpl10_case_submissions_v1',
  AI_SUMMARIES: 'sl_gdktpl10_ai_summaries_v1',
  CHAT_HISTORY: 'sl_gdktpl10_chat_history_v1',
};

export const DEFAULT_SETTINGS: AppSettings = {
  studentName: '',
  teacherName: 'Cô Ra Al',
  authorName: 'Võ Nguyễn Mai Thanh',
  schoolName: 'THCS, THPT NGÔI SAO',
  subjectName: 'GIÁO DỤC KINH TẾ VÀ PHÁP LUẬT 10',
  textbookSourceName: 'SGK Kết nối tri thức với cuộc sống (Bản PDF mẫu đã tải: Bài 1–11)',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error('Lỗi lưu LocalStorage:', err);
  }
}

export const storage = {
  getSettings(): AppSettings {
    const saved = safeRead<Partial<AppSettings>>(KEYS.SETTINGS, {});
    const merged = { ...DEFAULT_SETTINGS, ...saved };
    if (!merged.teacherName || merged.teacherName === '[TÊN GIÁO VIÊN – CHỜ CẬP NHẬT]') {
      merged.teacherName = DEFAULT_SETTINGS.teacherName;
    }
    if (!merged.authorName) {
      merged.authorName = DEFAULT_SETTINGS.authorName;
    }
    return merged;
  },
  saveSettings(settings: AppSettings): void {
    safeWrite(KEYS.SETTINGS, settings);
  },

  getLessons(): Lesson[] {
    const custom = safeRead<Record<string, Partial<Lesson>>>(KEYS.LESSONS, {});
    return INITIAL_LESSONS.map((lesson) => {
      const override = custom[lesson.id];
      if (!override) return lesson;
      return {
        ...lesson,
        ...override,
        cases: override.cases && override.cases.length > 0 ? override.cases : lesson.cases,
      };
    });
  },
  saveLessonOverride(lessonId: string, patch: Partial<Lesson>): void {
    const custom = safeRead<Record<string, Partial<Lesson>>>(KEYS.LESSONS, {});
    custom[lessonId] = { ...(custom[lessonId] || {}), ...patch };
    safeWrite(KEYS.LESSONS, custom);
  },

  getCompletedLessons(): string[] {
    return safeRead<string[]>(KEYS.COMPLETED_LESSONS, []);
  },
  saveCompletedLessons(ids: string[]): void {
    safeWrite(KEYS.COMPLETED_LESSONS, Array.from(new Set(ids)));
  },

  getQuestions(): Question[] {
    const saved = safeRead<Question[] | null>(KEYS.QUESTIONS, null);
    if (!saved || saved.length === 0) {
      safeWrite(KEYS.QUESTIONS, QUESTION_BANK_SEED);
      return QUESTION_BANK_SEED;
    }
    return saved;
  },
  saveQuestions(questions: Question[]): void {
    safeWrite(KEYS.QUESTIONS, questions);
  },

  getResults(): QuizResult[] {
    return safeRead<QuizResult[]>(KEYS.RESULTS, []);
  },
  saveResults(results: QuizResult[]): void {
    safeWrite(KEYS.RESULTS, results);
  },

  getCaseSubmissions(): CaseSubmission[] {
    return safeRead<CaseSubmission[]>(KEYS.CASE_SUBMISSIONS, []);
  },
  saveCaseSubmissions(items: CaseSubmission[]): void {
    safeWrite(KEYS.CASE_SUBMISSIONS, items);
  },

  getAiSummaries(): Record<string, AiSummaryData> {
    return safeRead<Record<string, AiSummaryData>>(KEYS.AI_SUMMARIES, {});
  },
  saveAiSummaries(map: Record<string, AiSummaryData>): void {
    safeWrite(KEYS.AI_SUMMARIES, map);
  },

  getChatHistory(): ChatMessage[] {
    return safeRead<ChatMessage[]>(KEYS.CHAT_HISTORY, []);
  },
  saveChatHistory(messages: ChatMessage[]): void {
    safeWrite(KEYS.CHAT_HISTORY, messages.slice(-40));
  },

  exportAllBackup(): string {
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        version: 1,
        settings: this.getSettings(),
        completedLessons: this.getCompletedLessons(),
        questions: this.getQuestions(),
        results: this.getResults(),
        caseSubmissions: this.getCaseSubmissions(),
        aiSummaries: this.getAiSummaries(),
        lessonOverrides: safeRead<Record<string, Partial<Lesson>>>(KEYS.LESSONS, {}),
      },
      null,
      2
    );
  },

  importAllBackup(jsonText: string): void {
    const data = JSON.parse(jsonText) as Record<string, unknown>;
    if (data.settings) safeWrite(KEYS.SETTINGS, data.settings);
    if (Array.isArray(data.completedLessons)) safeWrite(KEYS.COMPLETED_LESSONS, data.completedLessons);
    if (Array.isArray(data.questions)) safeWrite(KEYS.QUESTIONS, data.questions);
    if (Array.isArray(data.results)) safeWrite(KEYS.RESULTS, data.results);
    if (Array.isArray(data.caseSubmissions)) safeWrite(KEYS.CASE_SUBMISSIONS, data.caseSubmissions);
    if (data.aiSummaries) safeWrite(KEYS.AI_SUMMARIES, data.aiSummaries);
    if (data.lessonOverrides) safeWrite(KEYS.LESSONS, data.lessonOverrides);
  },

  resetAll(): void {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
  },
};
