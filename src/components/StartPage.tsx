import React from 'react';
import { Play, BookOpen, Clock, Award } from 'lucide-react';
import { Quiz } from '../types/quiz';

interface StartPageProps {
  quiz: Quiz | null;
  totalQuestions: number;
  onStartQuiz: () => void;
  loading: boolean;
}

export const StartPage: React.FC<StartPageProps> = ({ 
  quiz, 
  totalQuestions, 
  onStartQuiz, 
  loading 
}) => {
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading quiz...</p>
        </div>
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg">Failed to load quiz. Please try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="bg-gradient-to-br from-blue-100 to-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-10 h-10 text-blue-600" />
          </div>
          
          <h1 className="text-4xl font-bold text-gray-800 mb-4">{quiz.title}</h1>
          <p className="text-gray-600 text-lg mb-8">{quiz.description}</p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl border border-green-100">
              <Award className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-800 mb-1">{totalQuestions}</div>
              <div className="text-sm text-gray-600">Questions</div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100">
              <Clock className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-800 mb-1">~{Math.ceil(totalQuestions * 1.5)}</div>
              <div className="text-sm text-gray-600">Minutes</div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border border-purple-100">
              <Award className="w-8 h-8 text-purple-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-800 mb-1">100%</div>
              <div className="text-sm text-gray-600">Max Score</div>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <h3 className="font-semibold text-gray-800 mb-3">Instructions:</h3>
            <ul className="text-left text-gray-600 space-y-2">
              <li>• Read each question carefully</li>
              <li>• Select the best answer from the options provided</li>
              <li>• Use "Next" and "Previous" buttons to navigate</li>
              <li>• Submit your answers when you're ready</li>
            </ul>
          </div>
          
          <button
            onClick={onStartQuiz}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-8 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            <Play className="w-6 h-6 inline-block mr-2" />
            Start Quiz
          </button>
        </div>
      </div>
    </div>
  );
};