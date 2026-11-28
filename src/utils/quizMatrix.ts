import type { AnswerKey, CognitiveLevel, LevelBreakdown, Question } from '../types/learning';

export interface MatrixTarget {
  total: 10 | 20 | 30;
  nhanBiet: number; // 40%
  thongHieu: number; // 40%
  vanDung: number; // 20%
}

export function getMatrixTargets(total: 10 | 20 | 30): MatrixTarget {
  if (total === 10) {
    return { total: 10, nhanBiet: 4, thongHieu: 4, vanDung: 2 };
  }
  if (total === 20) {
    return { total: 20, nhanBiet: 8, thongHieu: 8, vanDung: 4 };
  }
  return { total: 30, nhanBiet: 12, thongHieu: 12, vanDung: 6 };
}

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function shuffleQuestionOptions(q: Question): Question {
  const keys: AnswerKey[] = ['A', 'B', 'C', 'D'];
  const entries = keys.map((k) => ({
    text: q.options[k],
    isCorrect: k === q.correctAnswer,
  }));
  const shuffled = shuffleArray(entries);
  const newOptions: Record<AnswerKey, string> = {
    A: shuffled[0].text,
    B: shuffled[1].text,
    C: shuffled[2].text,
    D: shuffled[3].text,
  };
  const newCorrectIdx = shuffled.findIndex((item) => item.isCorrect);
  return {
    ...q,
    options: newOptions,
    correctAnswer: keys[newCorrectIdx >= 0 ? newCorrectIdx : 0],
  };
}

export interface MatrixBuildResult {
  questions: Question[];
  matrixSatisfied: boolean;
  availableCounts: Record<CognitiveLevel, number>;
  selectedCounts: Record<CognitiveLevel, number>;
  missingCounts: Record<CognitiveLevel, number>;
  usedFallbackPool: boolean;
}

/**
 * Builds a question set strictly enforcing the 40% Nhận biết - 40% Thông hiểu - 20% Vận dụng matrix.
 * If selected lessons don't have enough questions for a level, can optionally supplement from same-topic or all-bank questions
 * while keeping the 40-40-20 ratio intact, OR reports exact shortages so the user can generate more via AI.
 */
export function buildMatrixQuestions(
  allQuestions: Question[],
  selectedLessonIds: string[],
  total: 10 | 20 | 30,
  options: {
    allowExpandPool?: boolean;
    shuffleOptions?: boolean;
  } = {}
): MatrixBuildResult {
  const { allowExpandPool = false, shuffleOptions = false } = options;
  const targets = getMatrixTargets(total);

  const primaryPool = allQuestions.filter((q) => selectedLessonIds.includes(q.lessonId));

  const countByLevel = (pool: Question[]): Record<CognitiveLevel, number> => ({
    'Nhận biết': pool.filter((q) => q.level === 'Nhận biết').length,
    'Thông hiểu': pool.filter((q) => q.level === 'Thông hiểu').length,
    'Vận dụng': pool.filter((q) => q.level === 'Vận dụng').length,
  });

  const availableCounts = countByLevel(primaryPool);

  const pickLevel = (
    level: CognitiveLevel,
    needed: number
  ): { picked: Question[]; usedFallback: boolean } => {
    const primaryMatches = shuffleArray(primaryPool.filter((q) => q.level === level));
    if (primaryMatches.length >= needed) {
      return { picked: primaryMatches.slice(0, needed), usedFallback: false };
    }
    if (!allowExpandPool) {
      return { picked: primaryMatches, usedFallback: false };
    }
    const existingIds = new Set(primaryMatches.map((q) => q.id));
    const fallbackMatches = shuffleArray(
      allQuestions.filter((q) => q.level === level && !existingIds.has(q.id))
    );
    const combined = [...primaryMatches, ...fallbackMatches].slice(0, needed);
    return { picked: combined, usedFallback: fallbackMatches.length > 0 };
  };

  const nb = pickLevel('Nhận biết', targets.nhanBiet);
  const th = pickLevel('Thông hiểu', targets.thongHieu);
  const vd = pickLevel('Vận dụng', targets.vanDung);

  const selectedCounts: Record<CognitiveLevel, number> = {
    'Nhận biết': nb.picked.length,
    'Thông hiểu': th.picked.length,
    'Vận dụng': vd.picked.length,
  };

  const missingCounts: Record<CognitiveLevel, number> = {
    'Nhận biết': Math.max(0, targets.nhanBiet - nb.picked.length),
    'Thông hiểu': Math.max(0, targets.thongHieu - th.picked.length),
    'Vận dụng': Math.max(0, targets.vanDung - vd.picked.length),
  };

  const matrixSatisfied =
    missingCounts['Nhận biết'] === 0 &&
    missingCounts['Thông hiểu'] === 0 &&
    missingCounts['Vận dụng'] === 0;

  let combined = shuffleArray([...nb.picked, ...th.picked, ...vd.picked]);
  if (shuffleOptions) {
    combined = combined.map(shuffleQuestionOptions);
  }

  return {
    questions: combined,
    matrixSatisfied,
    availableCounts,
    selectedCounts,
    missingCounts,
    usedFallbackPool: nb.usedFallback || th.usedFallback || vd.usedFallback,
  };
}

export function gradeQuiz(
  questions: Question[],
  userAnswers: Record<string, AnswerKey>
): {
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  score: number;
  percentage: number;
  breakdown: {
    nhanBiet: LevelBreakdown;
    thongHieu: LevelBreakdown;
    vanDung: LevelBreakdown;
  };
} {
  let correctCount = 0;
  const breakdown = {
    nhanBiet: { total: 0, correct: 0 },
    thongHieu: { total: 0, correct: 0 },
    vanDung: { total: 0, correct: 0 },
  };

  for (const q of questions) {
    const isCorrect = userAnswers[q.id] === q.correctAnswer;
    if (isCorrect) correctCount++;

    if (q.level === 'Nhận biết') {
      breakdown.nhanBiet.total++;
      if (isCorrect) breakdown.nhanBiet.correct++;
    } else if (q.level === 'Thông hiểu') {
      breakdown.thongHieu.total++;
      if (isCorrect) breakdown.thongHieu.correct++;
    } else {
      breakdown.vanDung.total++;
      if (isCorrect) breakdown.vanDung.correct++;
    }
  }

  const totalQuestions = questions.length;
  const wrongCount = totalQuestions - correctCount;
  const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 10 * 100) / 100 : 0;

  return {
    totalQuestions,
    correctCount,
    wrongCount,
    score,
    percentage,
    breakdown,
  };
}

export function normalizeQuestionText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isDuplicateQuestion(candidateText: string, existingQuestions: Question[]): boolean {
  const normCandidate = normalizeQuestionText(candidateText);
  if (!normCandidate) return false;
  return existingQuestions.some((q) => {
    const normExisting = normalizeQuestionText(q.question);
    return normExisting === normCandidate;
  });
}
