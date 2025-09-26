import { QuizData, UserAnswer, QuizResult } from '../types/quiz';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error('Missing Supabase environment variables');
}

const headers = {
  'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
  'Content-Type': 'application/json',
};

export const fetchQuizQuestions = async (quizId?: string): Promise<QuizData> => {
  const url = `${SUPABASE_URL}/functions/v1/quiz-questions${quizId ? `?quizId=${quizId}` : ''}`;
  
  const response = await fetch(url, { headers });
  
  if (!response.ok) {
    throw new Error('Failed to fetch quiz questions');
  }
  
  return response.json();
};

export const submitQuizAnswers = async (quizId: string, answers: UserAnswer[]): Promise<QuizResult> => {
  const url = `${SUPABASE_URL}/functions/v1/submit-quiz`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify({ quizId, answers }),
  });
  
  if (!response.ok) {
    throw new Error('Failed to submit quiz answers');
  }
  
  return response.json();
};