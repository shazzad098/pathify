export type Difficulty = "beginner" | "intermediate" | "advanced";
export type Language = "en" | "bn";

export type KeyTerm = { term: string; meaning: string };

export type Exercise = {
  level: "easy" | "medium" | "hard";
  question: string;
  hint: string;
  solution: string;
};

export type MiniQuizQ = {
  q: string;
  choices: string[];
  answer: string;
  why: string;
};

export type Lesson = {
  lessonId: string;
  title: string;
  timestampStart: string;
  timestampEnd: string;
  estimatedTimeMinutes: number;
  learningObjectives: string[];
  explanation: string;
  keyTerms: KeyTerm[];
  example: { title: string; content: string };
  exercises: Exercise[];
  miniQuiz: MiniQuizQ[];
  summary: string[];
  commonMistakes: string[];
  nextStep: string;
};

export type Module = {
  moduleTitle: string;
  lessons: Lesson[];
};

export type LearningPath = {
  videoTitle: string;
  totalDuration: string;
  modules: Module[];
};
