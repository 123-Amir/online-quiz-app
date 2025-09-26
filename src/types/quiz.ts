export interface Quiz {
  id: string;
  title: string;
  description: string;
  created_at: string;
}

export interface QuizOption {
  id: string;
  option_text: string;
  option_order: number;
}

export interface QuizQuestion {
  id: string;
  question_text: string;
  question_order: number;
  options: QuizOption[];
}

export interface QuizData {
  quiz: Quiz;
  questions: QuizQuestion[];
}

export interface UserAnswer {
  questionId: string;
  selectedOptionId: string;
}

export interface QuestionResult {
  questionId: string;
  questionText: string;
  isCorrect: boolean;
  correctAnswerText: string;
  selectedAnswerText: string;
}

export interface QuizResult {
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  results: QuestionResult[];
}