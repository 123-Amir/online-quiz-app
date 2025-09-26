import React, { useState, useEffect } from 'react';
import { StartPage } from './components/StartPage';
import { QuestionView } from './components/QuestionView';
import { ResultsPage } from './components/ResultsPage';
import { fetchQuizQuestions, submitQuizAnswers } from './services/quizApi';
import { QuizData, UserAnswer, QuizResult } from './types/quiz';

type AppState = 'start' | 'quiz' | 'results';

function App() {
  const [appState, setAppState] = useState<AppState>('start');
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadQuiz();
  }, []);

  const loadQuiz = async () => {
    try {
      setLoading(true);
      const data = await fetchQuizQuestions();
      setQuizData(data);
    } catch (error) {
      console.error('Failed to load quiz:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStartQuiz = () => {
    setAppState('quiz');
    setCurrentQuestionIndex(0);
    setAnswers([]);
  };

  const handleAnswerSelect = (optionId: string) => {
    if (!quizData) return;

    const currentQuestion = quizData.questions[currentQuestionIndex];
    const newAnswers = answers.filter(a => a.questionId !== currentQuestion.id);
    newAnswers.push({
      questionId: currentQuestion.id,
      selectedOptionId: optionId
    });
    setAnswers(newAnswers);
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleNext = () => {
    if (quizData && currentQuestionIndex < quizData.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleSubmit = async () => {
    if (!quizData || submitting) return;

    try {
      setSubmitting(true);
      const result = await submitQuizAnswers(quizData.quiz.id, answers);
      setQuizResult(result);
      setAppState('results');
    } catch (error) {
      console.error('Failed to submit quiz:', error);
      alert('Failed to submit quiz. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRetakeQuiz = () => {
    setAppState('start');
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setQuizResult(null);
  };

  const getCurrentAnswer = () => {
    if (!quizData) return null;
    const currentQuestion = quizData.questions[currentQuestionIndex];
    const answer = answers.find(a => a.questionId === currentQuestion.id);
    return answer?.selectedOptionId || null;
  };

  if (appState === 'start') {
    return (
      <StartPage
        quiz={quizData?.quiz || null}
        totalQuestions={quizData?.questions.length || 0}
        onStartQuiz={handleStartQuiz}
        loading={loading}
      />
    );
  }

  if (appState === 'quiz' && quizData) {
    const currentQuestion = quizData.questions[currentQuestionIndex];
    
    if (submitting) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Submitting your answers...</p>
          </div>
        </div>
      );
    }

    return (
      <QuestionView
        question={currentQuestion}
        currentQuestionIndex={currentQuestionIndex}
        totalQuestions={quizData.questions.length}
        selectedAnswer={getCurrentAnswer()}
        onAnswerSelect={handleAnswerSelect}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onSubmit={handleSubmit}
        isLastQuestion={currentQuestionIndex === quizData.questions.length - 1}
        isFirstQuestion={currentQuestionIndex === 0}
        answers={answers}
      />
    );
  }

  if (appState === 'results' && quizResult) {
    return (
      <ResultsPage
        result={quizResult}
        onRetakeQuiz={handleRetakeQuiz}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading...</p>
      </div>
    </div>
  );
}

export default App;
