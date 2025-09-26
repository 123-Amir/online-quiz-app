import React from 'react';
import { Trophy, RotateCcw, CheckCircle, XCircle, Target } from 'lucide-react';
import { QuizResult } from '../types/quiz';

interface ResultsPageProps {
  result: QuizResult;
  onRetakeQuiz: () => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({ result, onRetakeQuiz }) => {
  const percentage = result.score;
  const getGrade = (score: number) => {
    if (score >= 90) return { grade: 'A+', color: 'text-green-600', bg: 'bg-green-100' };
    if (score >= 80) return { grade: 'A', color: 'text-green-600', bg: 'bg-green-100' };
    if (score >= 70) return { grade: 'B', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (score >= 60) return { grade: 'C', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { grade: 'F', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const gradeInfo = getGrade(percentage);

  const getMessage = (score: number) => {
    if (score >= 90) return "Outstanding! You're a JavaScript expert! 🎉";
    if (score >= 80) return "Excellent work! You have a solid understanding! 👏";
    if (score >= 70) return "Good job! You're on the right track! 👍";
    if (score >= 60) return "Not bad! With some practice, you'll improve! 💪";
    return "Keep practicing! Every expert was once a beginner! 📚";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Score Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="text-center mb-8">
            <div className={`${gradeInfo.bg} w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6`}>
              <Trophy className={`w-12 h-12 ${gradeInfo.color}`} />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Quiz Complete!</h1>
            <p className="text-gray-600 text-lg">{getMessage(percentage)}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${gradeInfo.bg}`}>
                <span className={`text-2xl font-bold ${gradeInfo.color}`}>{gradeInfo.grade}</span>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{percentage}%</div>
              <div className="text-sm text-gray-600">Your Score</div>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-800 mb-1">{result.correctAnswers}</div>
              <div className="text-sm text-gray-600">Correct Answers</div>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-100">
              <Target className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <div className="text-3xl font-bold text-gray-800 mb-1">{result.totalQuestions}</div>
              <div className="text-sm text-gray-600">Total Questions</div>
            </div>
          </div>

          <button
            onClick={onRetakeQuiz}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            <RotateCcw className="w-6 h-6 inline-block mr-2" />
            Retake Quiz
          </button>
        </div>

        {/* Detailed Results */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Question Review</h2>
          <div className="space-y-6">
            {result.results.map((questionResult, index) => (
              <div
                key={questionResult.questionId}
                className={`p-6 rounded-xl border-2 ${
                  questionResult.isCorrect
                    ? 'border-green-200 bg-green-50'
                    : 'border-red-200 bg-red-50'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="bg-gray-100 text-gray-700 text-sm font-medium px-3 py-1 rounded-full">
                        Question {index + 1}
                      </span>
                      {questionResult.isCorrect ? (
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-600" />
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">
                      {questionResult.questionText}
                    </h3>
                  </div>
                </div>

                <div className="space-y-2">
                  {!questionResult.isCorrect && (
                    <div className="p-4 bg-white rounded-lg border border-green-200">
                      <div className="text-sm text-green-700 font-medium mb-1">Correct Answer:</div>
                      <div className="text-gray-800">{questionResult.correctAnswerText}</div>
                    </div>
                  )}
                  {questionResult.isCorrect && (
                    <div className="text-green-700 font-medium">
                      ✅ You selected the correct answer!
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};