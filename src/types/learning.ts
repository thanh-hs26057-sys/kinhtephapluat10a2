export type AppModule =
  | 'dashboard'
  | 'library'
  | 'summary'
  | 'quiz'
  | 'exam'
  | 'cases'
  | 'bank'
  | 'results'
  | 'assistant'
  | 'settings';

export type CognitiveLevel = 'Nhận biết' | 'Thông hiểu' | 'Vận dụng';

export type AnswerKey = 'A' | 'B' | 'C' | 'D';

export interface ConceptItem {
  term: string;
  definition: string;
}

export interface LessonSection {
  heading: string;
  points: string[];
}

export interface SelfCheckItem {
  id: string;
  question: string;
  answer: string;
}

export interface MindMapBranch {
  title: string;
  children: string[];
}

export interface CaseScenario {
  id: string;
  lessonId: string;
  category: 'Kinh tế' | 'Pháp luật' | 'Đời sống';
  title: string;
  scenario: string;
  requirement: string;
  hint: string;
  referenceAnswer: string;
}

export interface Lesson {
  id: string;
  number: number;
  title: string;
  topicId: string;
  topicTitle: string;
  part: 'Phần một: Giáo dục Kinh tế' | 'Phần hai: Giáo dục Pháp luật';
  pageStart: number;
  hasContent: boolean;
  isPartialPdf?: boolean;
  partialNote?: string;
  objectives: string[];
  keyContent: LessonSection[];
  concepts: ConceptItem[];
  examples: string[];
  remember: string[];
  selfCheck: SelfCheckItem[];
  keywords: string[];
  mindMapBranches: MindMapBranch[];
  cases: CaseScenario[];
}

export interface Topic {
  id: string;
  number: number;
  title: string;
  part: 'Phần một: Giáo dục Kinh tế' | 'Phần hai: Giáo dục Pháp luật';
}

export interface Question {
  id: string;
  topicId: string;
  topicTitle: string;
  lessonId: string;
  lessonTitle: string;
  question: string;
  options: Record<AnswerKey, string>;
  correctAnswer: AnswerKey;
  level: CognitiveLevel;
  explanation: string;
  source: string;
  isAiGenerated?: boolean;
}

export interface LevelBreakdown {
  total: number;
  correct: number;
}

export interface QuizResult {
  id: string;
  studentName: string;
  completedAt: string;
  topicTitle: string;
  lessonTitles: string[];
  lessonIds: string[];
  type: 'Ôn tập trắc nghiệm' | 'Kiểm tra thử';
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  score: number;
  percentage: number;
  durationSeconds: number;
  breakdown: {
    nhanBiet: LevelBreakdown;
    thongHieu: LevelBreakdown;
    vanDung: LevelBreakdown;
  };
  questionIds: string[];
  userAnswers: Record<string, AnswerKey>;
}

export interface CaseEvaluation {
  suitabilityLevel: string;
  scorePercent: number;
  analysis: string;
  correctKnowledgeApplied: string[];
  suggestionsToImprove: string[];
  referenceAnswer: string;
}

export interface CaseSubmission {
  id: string;
  studentName: string;
  lessonId: string;
  lessonTitle: string;
  caseId: string;
  caseTitle: string;
  studentAnswer: string;
  submittedAt: string;
  evaluation: CaseEvaluation;
}

export interface AiSummaryData {
  coreKnowledge: string[];
  concepts: ConceptItem[];
  mustRemember: string[];
  practicalExamples: string[];
  keywords: string[];
  mindMapBranches: MindMapBranch[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface AppSettings {
  studentName: string;
  teacherName: string;
  authorName: string;
  schoolName: string;
  subjectName: string;
  textbookSourceName: string;
}
