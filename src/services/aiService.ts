import type {
  AiSummaryData,
  CaseEvaluation,
  CaseScenario,
  Lesson,
  Question,
} from '../types/learning';

export function buildLessonTextContext(lesson: Lesson): string {
  if (!lesson.hasContent) return '';
  const parts: string[] = [
    `Chủ đề: ${lesson.topicTitle}`,
    `Bài học: ${lesson.title}`,
    `Yêu cầu cần đạt:\n${lesson.objectives.map((o) => `- ${o}`).join('\n')}`,
  ];
  if (lesson.keyContent.length > 0) {
    parts.push(
      `Kiến thức trọng tâm:\n${lesson.keyContent
        .map((s) => `${s.heading}:\n${s.points.map((p) => `  + ${p}`).join('\n')}`)
        .join('\n')}`
    );
  }
  if (lesson.concepts.length > 0) {
    parts.push(
      `Khái niệm quan trọng:\n${lesson.concepts
        .map((c) => `- ${c.term}: ${c.definition}`)
        .join('\n')}`
    );
  }
  if (lesson.examples.length > 0) {
    parts.push(`Ví dụ thực tiễn trong SGK:\n${lesson.examples.map((e) => `- ${e}`).join('\n')}`);
  }
  if (lesson.remember.length > 0) {
    parts.push(`Ghi nhớ:\n${lesson.remember.map((r) => `- ${r}`).join('\n')}`);
  }
  return parts.join('\n\n');
}

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Có lỗi xảy ra khi kết nối máy chủ AI.');
  }
  return data as T;
}

export const aiService = {
  async checkHealth(): Promise<{ status: string; aiConfigured: boolean; model: string }> {
    const res = await fetch('/api/health');
    return res.json();
  },

  async chat(params: {
    message: string;
    history: Array<{ role: 'user' | 'model'; text: string }>;
    textbookContext: string;
    studentContext?: string;
  }): Promise<string> {
    const data = await postJson<{ reply: string }>('/api/ai/chat', params);
    return data.reply;
  },

  async summarizeLesson(lesson: Lesson): Promise<AiSummaryData> {
    const lessonContent = buildLessonTextContext(lesson);
    const data = await postJson<{ summary: AiSummaryData }>('/api/ai/summarize', {
      lessonTitle: lesson.title,
      topicTitle: lesson.topicTitle,
      lessonContent,
    });
    return data.summary;
  },

  async generateQuestions(params: {
    lesson: Lesson;
    counts: { nhanBiet: number; thongHieu: number; vanDung: number };
    existingQuestions: string[];
  }): Promise<Question[]> {
    const lessonContent = buildLessonTextContext(params.lesson);
    const data = await postJson<{ questions: Question[] }>('/api/ai/generate-questions', {
      topicId: params.lesson.topicId,
      topicTitle: params.lesson.topicTitle,
      lessonId: params.lesson.id,
      lessonTitle: params.lesson.title,
      lessonContent,
      counts: params.counts,
      existingQuestions: params.existingQuestions,
    });
    return data.questions.map((q) => ({ ...q, isAiGenerated: true }));
  },

  async evaluateCase(params: {
    lesson: Lesson;
    caseItem: CaseScenario;
    studentAnswer: string;
  }): Promise<CaseEvaluation> {
    const lessonContent = buildLessonTextContext(params.lesson);
    const data = await postJson<{ evaluation: CaseEvaluation }>('/api/ai/evaluate-case', {
      lessonTitle: params.lesson.title,
      scenario: params.caseItem.scenario,
      requirement: params.caseItem.requirement,
      studentAnswer: params.studentAnswer,
      referenceAnswer: params.caseItem.referenceAnswer,
      lessonContent,
    });
    return data.evaluation;
  },

  async generateCases(lesson: Lesson): Promise<CaseScenario[]> {
    const lessonContent = buildLessonTextContext(lesson);
    const data = await postJson<{ cases: CaseScenario[] }>('/api/ai/generate-cases', {
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      lessonContent,
    });
    return data.cases;
  },

  async parseTextbook(params: {
    lessonTitle: string;
    topicTitle: string;
    pdfBase64?: string;
    rawText?: string;
  }): Promise<{
    foundInDocument: boolean;
    objectives: string[];
    keyContent: Array<{ heading: string; points: string[] }>;
    concepts: Array<{ term: string; definition: string }>;
    examples: string[];
    remember: string[];
    keywords: string[];
  }> {
    const data = await postJson<{
      extracted: {
        foundInDocument: boolean;
        objectives: string[];
        keyContent: Array<{ heading: string; points: string[] }>;
        concepts: Array<{ term: string; definition: string }>;
        examples: string[];
        remember: string[];
        keywords: string[];
      };
    }>('/api/ai/parse-textbook', params);
    return data.extracted;
  },
};
