import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { questions as allQuestions } from './questions';

// Constants
const QUESTIONS_PER_TEST = 110;
const TEST_DURATION_MINUTES = 120;
const NEGATIVE_MARKING = 1/3;

// Storage keys
const STORAGE_KEYS = {
  DONE_QUESTIONS: 'cli_exam_done_questions',
  TEST_HISTORY: 'cli_exam_test_history',
};

// Utility functions for localStorage
const storage = {
  getDoneQuestions: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.DONE_QUESTIONS) || '[]');
    } catch {
      return [];
    }
  },
  saveDoneQuestions: (ids) => {
    localStorage.setItem(STORAGE_KEYS.DONE_QUESTIONS, JSON.stringify(ids));
  },
  getTestHistory: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.TEST_HISTORY) || '[]');
    } catch {
      return [];
    }
  },
  saveTestHistory: (history) => {
    localStorage.setItem(STORAGE_KEYS.TEST_HISTORY, JSON.stringify(history));
  },
  clearAll: () => {
    localStorage.removeItem(STORAGE_KEYS.DONE_QUESTIONS);
    localStorage.removeItem(STORAGE_KEYS.TEST_HISTORY);
  }
};

// Shuffle array utility
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Format time utility
const formatTime = (seconds) => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

// ============ COMPONENTS ============

// Start Screen Component
const StartScreen = ({ onStart, onViewHistory, availableQuestions, totalQuestions, testsCompleted, doneQuestions }) => {
  const canStartTest = availableQuestions >= QUESTIONS_PER_TEST;
  const completionPercentage = ((doneQuestions / totalQuestions) * 100).toFixed(1);
  const testsRemaining = Math.floor(availableQuestions / QUESTIONS_PER_TEST);
  
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-railway-blue to-railway-red rounded-full flex items-center justify-center shadow-2xl">
            <span className="text-4xl">🚂</span>
          </div>
          <h1 className="text-4xl font-display font-bold text-white mb-2">
            CLI परीक्षा CBT
          </h1>
          <p className="text-xl text-blue-300 font-body">
            Chief Loco Inspector Exam Simulation
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-700 overflow-hidden">
          {/* Railway stripe decoration */}
          <div className="h-2 railway-stripe"></div>
          
          <div className="p-8">
            {/* Progress Stats - NEW */}
            <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-5 mb-6 border border-blue-700/30">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                📊 आपकी प्रगति / Your Progress
              </h3>
              
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-slate-800/60 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-green-400">{doneQuestions}</div>
                  <div className="text-xs text-slate-400">पूर्ण / Done</div>
                </div>
                <div className="bg-slate-800/60 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-yellow-400">{availableQuestions}</div>
                  <div className="text-xs text-slate-400">शेष / Remaining</div>
                </div>
                <div className="bg-slate-800/60 rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-blue-400">{totalQuestions}</div>
                  <div className="text-xs text-slate-400">कुल / Total</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-2">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-300">तैयारी पूर्ण / Preparation Complete</span>
                  <span className="text-green-400 font-bold">{completionPercentage}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                  <div 
                    className="h-3 rounded-full transition-all duration-700 bg-gradient-to-r from-green-600 via-green-500 to-emerald-400"
                    style={{ width: `${completionPercentage}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="flex justify-between text-sm mt-3">
                <span className="text-slate-400">
                  📝 टेस्ट दिए / Tests Given: <span className="text-yellow-400 font-semibold">{testsCompleted}</span>
                </span>
                <span className="text-slate-400">
                  📋 टेस्ट बाकी / Tests Left: <span className="text-cyan-400 font-semibold">{testsRemaining}</span>
                </span>
              </div>
            </div>

            {/* Exam Info */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-700/50 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-blue-400">{QUESTIONS_PER_TEST}</div>
                <div className="text-slate-400 text-sm">प्रश्न / Questions</div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-green-400">{TEST_DURATION_MINUTES}</div>
                <div className="text-slate-400 text-sm">मिनट / Minutes</div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-yellow-400">+1</div>
                <div className="text-slate-400 text-sm">सही उत्तर / Correct</div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-red-400">-1/3</div>
                <div className="text-slate-400 text-sm">गलत उत्तर / Wrong</div>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-blue-900/30 border border-blue-700/50 rounded-xl p-4 mb-6">
              <h3 className="text-blue-300 font-semibold mb-2">📋 निर्देश / Instructions:</h3>
              <ul className="text-slate-300 text-sm space-y-1">
                <li>• प्रत्येक टेस्ट में {QUESTIONS_PER_TEST} नए प्रश्न होंगे</li>
                <li>• Each test will have {QUESTIONS_PER_TEST} new questions</li>
                <li>• एक बार हल किए प्रश्न दोबारा नहीं आएंगे</li>
                <li>• Previously solved questions won't repeat</li>
              </ul>
            </div>

            {/* Buttons */}
            <div className="space-y-3">
              {canStartTest ? (
                <button
                  onClick={onStart}
                  className="w-full py-4 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white font-bold text-xl rounded-xl shadow-lg transform hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-3"
                >
                  <span className="text-2xl">▶️</span>
                  परीक्षा शुरू करें / Start Exam
                </button>
              ) : (
                <div className="w-full py-4 bg-slate-600 text-slate-300 font-bold text-lg rounded-xl text-center">
                  ⚠️ पर्याप्त प्रश्न नहीं हैं / Not enough questions
                  <div className="text-sm font-normal mt-1">
                    कृपया रीसेट करें / Please reset to continue
                  </div>
                </div>
              )}
              
              <button
                onClick={onViewHistory}
                className="w-full py-3 bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
              >
                <span>📊</span>
                पिछले टेस्ट देखें / View Test History
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-slate-500 text-sm mt-6">
          भारतीय रेल - Indian Railways | CLI Exam Preparation
        </p>
      </div>
    </div>
  );
};

// Test Screen Component
const TestScreen = ({ questions, onSubmit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [markedForReview, setMarkedForReview] = useState(new Set());
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION_MINUTES * 60);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAnswer = (questionId, answer) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleMarkForReview = () => {
    const currentQ = questions[currentIndex];
    setMarkedForReview(prev => {
      const newSet = new Set(prev);
      if (newSet.has(currentQ.id)) {
        newSet.delete(currentQ.id);
      } else {
        newSet.add(currentQ.id);
      }
      return newSet;
    });
  };

  const handleSubmit = () => {
    onSubmit(answers, timeLeft);
  };

  const currentQuestion = questions[currentIndex];
  const isAnswered = answers[currentQuestion?.id] !== undefined;
  const isMarked = markedForReview.has(currentQuestion?.id);
  
  const stats = useMemo(() => ({
    answered: Object.keys(answers).length,
    marked: markedForReview.size,
    unanswered: questions.length - Object.keys(answers).length
  }), [answers, markedForReview, questions.length]);

  const isTimeWarning = timeLeft < 300; // 5 minutes warning

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <div className="bg-slate-800 border-b border-slate-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="text-xl">🚂</span>
              <span className="text-white font-semibold">CLI परीक्षा</span>
            </div>
            
            {/* Timer */}
            <div className={`px-4 py-2 rounded-lg font-mono text-xl font-bold ${
              isTimeWarning ? 'bg-red-900/50 timer-warning' : 'bg-slate-700 text-green-400'
            }`}>
              ⏱️ {formatTime(timeLeft)}
            </div>

            {/* Stats */}
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                <span className="text-slate-300">{stats.answered}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                <span className="text-slate-300">{stats.marked}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-slate-500"></span>
                <span className="text-slate-300">{stats.unanswered}</span>
              </div>
            </div>

            <button
              onClick={() => setShowSubmitConfirm(true)}
              className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-lg transition-colors"
            >
              Submit Test
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 flex flex-col lg:flex-row gap-4">
        {/* Question Panel */}
        <div className="flex-1">
          <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden animate-fade-in">
            {/* Question Header */}
            <div className="bg-slate-700/50 px-6 py-4 flex justify-between items-center">
              <span className="text-blue-400 font-semibold">
                प्रश्न {currentIndex + 1} / {questions.length}
              </span>
              <span className="text-xs px-3 py-1 bg-slate-600 rounded-full text-slate-300">
                {currentQuestion?.category}
              </span>
            </div>

            {/* Question Text */}
            <div className="p-6">
              <p className="text-white text-lg leading-relaxed font-body mb-6">
                {currentQuestion?.question}
              </p>

              {/* Options */}
              <div className="space-y-3">
                {currentQuestion?.options.map((option, idx) => {
                  const isSelected = answers[currentQuestion.id] === option;
                  const optionLetter = String.fromCharCode(65 + idx);
                  
                  return (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(currentQuestion.id, option)}
                      className={`option-btn w-full p-4 rounded-xl text-left flex items-start gap-4 border-2 transition-all ${
                        isSelected
                          ? 'bg-blue-600/30 border-blue-500 text-white'
                          : 'bg-slate-700/50 border-slate-600 text-slate-200 hover:border-blue-400'
                      }`}
                    >
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                        isSelected ? 'bg-blue-500 text-white' : 'bg-slate-600 text-slate-300'
                      }`}>
                        {optionLetter}
                      </span>
                      <span className="font-body">{option}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navigation */}
            <div className="px-6 py-4 bg-slate-700/30 flex flex-wrap justify-between items-center gap-4">
              <button
                onClick={handleMarkForReview}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  isMarked
                    ? 'bg-yellow-600 text-white'
                    : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                }`}
              >
                {isMarked ? '★ Marked' : '☆ Mark for Review'}
              </button>

              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
                  disabled={currentIndex === 0}
                  className="px-6 py-2 bg-slate-600 hover:bg-slate-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  ← Previous
                </button>
                <button
                  onClick={() => setCurrentIndex(Math.min(questions.length - 1, currentIndex + 1))}
                  disabled={currentIndex === questions.length - 1}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Question Navigator */}
        <div className="lg:w-80">
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-4 sticky top-24">
            <h3 className="text-white font-semibold mb-4">Question Navigator</h3>
            
            {/* Legend */}
            <div className="flex flex-wrap gap-4 mb-4 text-xs">
              <div className="flex items-center gap-1">
                <span className="w-4 h-4 rounded bg-green-600"></span>
                <span className="text-slate-400">Answered</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-4 h-4 rounded bg-yellow-600"></span>
                <span className="text-slate-400">Marked</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-4 h-4 rounded bg-slate-600"></span>
                <span className="text-slate-400">Not Visited</span>
              </div>
            </div>

            {/* Grid */}
            <div className="question-nav-grid max-h-[400px] overflow-y-auto pr-2">
              {questions.map((q, idx) => {
                const isCurrentQ = idx === currentIndex;
                const isAnsweredQ = answers[q.id] !== undefined;
                const isMarkedQ = markedForReview.has(q.id);
                
                let bgColor = 'bg-slate-600';
                if (isAnsweredQ && isMarkedQ) bgColor = 'bg-gradient-to-br from-green-600 to-yellow-600';
                else if (isAnsweredQ) bgColor = 'bg-green-600';
                else if (isMarkedQ) bgColor = 'bg-yellow-600';

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-9 h-9 rounded-lg text-xs font-semibold transition-all ${bgColor} ${
                      isCurrentQ ? 'ring-2 ring-white scale-110' : 'hover:scale-105'
                    } text-white`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 max-w-md w-full p-6 animate-slide-up">
            <h3 className="text-xl font-bold text-white mb-4">परीक्षा जमा करें? / Submit Test?</h3>
            
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-slate-300">
                <span>कुल प्रश्न / Total:</span>
                <span className="font-semibold">{questions.length}</span>
              </div>
              <div className="flex justify-between text-green-400">
                <span>हल किए / Answered:</span>
                <span className="font-semibold">{stats.answered}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>छोड़े गए / Unanswered:</span>
                <span className="font-semibold">{stats.unanswered}</span>
              </div>
              <div className="flex justify-between text-yellow-400">
                <span>चिह्नित / Marked:</span>
                <span className="font-semibold">{stats.marked}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowSubmitConfirm(false)}
                className="flex-1 py-3 bg-slate-600 hover:bg-slate-500 text-white rounded-xl transition-colors"
              >
                रद्द करें / Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 py-3 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-xl transition-colors"
              >
                जमा करें / Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Result Screen Component
const ResultScreen = ({ questions, answers, timeSpent, onBackToHome, onViewHistory }) => {
  const [showAnswers, setShowAnswers] = useState(false);
  const [filterType, setFilterType] = useState('all'); // all, correct, wrong, unanswered

  const results = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    
    const detailed = questions.map(q => {
      const userAnswer = answers[q.id];
      const isCorrect = userAnswer === q.answer;
      const isUnanswered = userAnswer === undefined;
      
      if (isUnanswered) unanswered++;
      else if (isCorrect) correct++;
      else wrong++;

      return {
        ...q,
        userAnswer,
        isCorrect,
        isUnanswered
      };
    });

    const score = correct - (wrong * NEGATIVE_MARKING);
    const maxScore = questions.length;
    const percentage = ((score / maxScore) * 100).toFixed(2);

    return { correct, wrong, unanswered, score, maxScore, percentage, detailed };
  }, [questions, answers]);

  const filteredQuestions = useMemo(() => {
    switch (filterType) {
      case 'correct': return results.detailed.filter(q => q.isCorrect);
      case 'wrong': return results.detailed.filter(q => !q.isCorrect && !q.isUnanswered);
      case 'unanswered': return results.detailed.filter(q => q.isUnanswered);
      default: return results.detailed;
    }
  }, [results.detailed, filterType]);

  const timeTaken = TEST_DURATION_MINUTES * 60 - timeSpent;

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        {/* Result Card */}
        <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden mb-6 animate-fade-in">
          <div className="h-2 railway-stripe"></div>
          
          <div className="p-8 text-center">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
              <span className="text-5xl font-bold text-white">{results.percentage}%</span>
            </div>

            <h2 className="text-3xl font-bold text-white mb-2">परीक्षा पूर्ण! / Test Complete!</h2>
            <p className="text-slate-400 mb-8">समय: {formatTime(timeTaken)} / Time Taken</p>

            {/* Score Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-green-900/30 border border-green-700/50 rounded-xl p-4">
                <div className="text-3xl font-bold text-green-400">{results.correct}</div>
                <div className="text-green-300 text-sm">सही / Correct</div>
                <div className="text-green-400 text-xs mt-1">+{results.correct} marks</div>
              </div>
              <div className="bg-red-900/30 border border-red-700/50 rounded-xl p-4">
                <div className="text-3xl font-bold text-red-400">{results.wrong}</div>
                <div className="text-red-300 text-sm">गलत / Wrong</div>
                <div className="text-red-400 text-xs mt-1">-{(results.wrong * NEGATIVE_MARKING).toFixed(2)} marks</div>
              </div>
              <div className="bg-slate-700/50 rounded-xl p-4">
                <div className="text-3xl font-bold text-slate-300">{results.unanswered}</div>
                <div className="text-slate-400 text-sm">छोड़े / Skipped</div>
                <div className="text-slate-500 text-xs mt-1">0 marks</div>
              </div>
              <div className="bg-blue-900/30 border border-blue-700/50 rounded-xl p-4">
                <div className="text-3xl font-bold text-blue-400">{results.score.toFixed(2)}</div>
                <div className="text-blue-300 text-sm">अंक / Score</div>
                <div className="text-blue-400 text-xs mt-1">out of {results.maxScore}</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setShowAnswers(!showAnswers)}
                className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl transition-colors"
              >
                {showAnswers ? '📕 उत्तर छुपाएं' : '📖 उत्तर देखें'}
              </button>
              <button
                onClick={onViewHistory}
                className="px-6 py-3 bg-slate-600 hover:bg-slate-500 text-white font-semibold rounded-xl transition-colors"
              >
                📊 इतिहास देखें
              </button>
              <button
                onClick={onBackToHome}
                className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-xl transition-colors"
              >
                🏠 मुख्य पृष्ठ
              </button>
            </div>
          </div>
        </div>

        {/* Answer Review Section */}
        {showAnswers && (
          <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden animate-slide-up">
            <div className="p-4 bg-slate-700/50 flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-white font-semibold">उत्तर समीक्षा / Answer Review</h3>
              
              <div className="flex gap-2">
                {[
                  { key: 'all', label: 'सभी', count: results.detailed.length },
                  { key: 'correct', label: 'सही', count: results.correct },
                  { key: 'wrong', label: 'गलत', count: results.wrong },
                  { key: 'unanswered', label: 'छोड़े', count: results.unanswered },
                ].map(f => (
                  <button
                    key={f.key}
                    onClick={() => setFilterType(f.key)}
                    className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                      filterType === f.key
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                    }`}
                  >
                    {f.label} ({f.count})
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 max-h-[600px] overflow-y-auto space-y-4">
              {filteredQuestions.map((q, idx) => (
                <div
                  key={q.id}
                  className={`p-4 rounded-xl border ${
                    q.isCorrect
                      ? 'bg-green-900/20 border-green-700/50'
                      : q.isUnanswered
                      ? 'bg-slate-700/30 border-slate-600'
                      : 'bg-red-900/20 border-red-700/50'
                  }`}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                      q.isCorrect ? 'bg-green-600' : q.isUnanswered ? 'bg-slate-600' : 'bg-red-600'
                    } text-white`}>
                      {q.isCorrect ? '✓' : q.isUnanswered ? '–' : '✗'}
                    </span>
                    <p className="text-white font-body">{q.question}</p>
                  </div>

                  <div className="ml-11 space-y-2 text-sm">
                    {!q.isUnanswered && (
                      <div className={q.isCorrect ? 'text-green-400' : 'text-red-400'}>
                        आपका उत्तर: {q.userAnswer}
                      </div>
                    )}
                    <div className="text-green-400">
                      सही उत्तर: {q.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// History Screen Component
const HistoryScreen = ({ history, onBack, onReset }) => {
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [expandedTest, setExpandedTest] = useState(null);

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
          >
            <span>←</span> वापस / Back
          </button>
          <h2 className="text-2xl font-bold text-white">📊 टेस्ट इतिहास / Test History</h2>
          <button
            onClick={() => setShowResetConfirm(true)}
            className="px-4 py-2 bg-red-600/50 hover:bg-red-600 text-red-200 rounded-lg transition-colors text-sm"
          >
            🔄 Reset All
          </button>
        </div>

        {history.length === 0 ? (
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-12 text-center">
            <div className="text-6xl mb-4">📋</div>
            <p className="text-slate-400 text-lg">कोई टेस्ट इतिहास नहीं</p>
            <p className="text-slate-500">No test history available</p>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((test, idx) => (
              <div
                key={idx}
                className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden animate-fade-in"
              >
                <div
                  className="p-4 flex flex-wrap items-center justify-between gap-4 cursor-pointer hover:bg-slate-700/50 transition-colors"
                  onClick={() => setExpandedTest(expandedTest === idx ? null : idx)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold">
                      #{history.length - idx}
                    </div>
                    <div>
                      <div className="text-white font-semibold">
                        {new Date(test.date).toLocaleDateString('hi-IN', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                      <div className="text-slate-400 text-sm">
                        {test.totalQuestions} प्रश्न
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-400">{test.percentage}%</div>
                      <div className="text-slate-500 text-xs">Score</div>
                    </div>
                    <div className="flex gap-4 text-sm">
                      <span className="text-green-400">✓ {test.correct}</span>
                      <span className="text-red-400">✗ {test.wrong}</span>
                      <span className="text-slate-500">– {test.unanswered}</span>
                    </div>
                    <span className="text-slate-500">{expandedTest === idx ? '▲' : '▼'}</span>
                  </div>
                </div>

                {expandedTest === idx && test.questions && (
                  <div className="border-t border-slate-700 p-4 max-h-96 overflow-y-auto">
                    <div className="space-y-3">
                      {test.questions.map((q, qIdx) => (
                        <div
                          key={qIdx}
                          className={`p-3 rounded-lg text-sm ${
                            q.isCorrect
                              ? 'bg-green-900/20 border border-green-800/50'
                              : q.isUnanswered
                              ? 'bg-slate-700/30 border border-slate-600'
                              : 'bg-red-900/20 border border-red-800/50'
                          }`}
                        >
                          <p className="text-slate-200 mb-2">{qIdx + 1}. {q.question}</p>
                          <div className="flex flex-wrap gap-4 text-xs">
                            {!q.isUnanswered && (
                              <span className={q.isCorrect ? 'text-green-400' : 'text-red-400'}>
                                Your: {q.userAnswer}
                              </span>
                            )}
                            <span className="text-green-400">Correct: {q.answer}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Reset Confirmation Modal */}
        {showResetConfirm && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-slate-800 rounded-2xl border border-slate-700 max-w-md w-full p-6 animate-slide-up">
              <h3 className="text-xl font-bold text-red-400 mb-4">⚠️ सभी डेटा रीसेट करें?</h3>
              <p className="text-slate-300 mb-6">
                यह सभी टेस्ट इतिहास और प्रश्न प्रगति को हटा देगा। यह क्रिया वापस नहीं की जा सकती।
                <br /><br />
                This will delete all test history and question progress. This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1 py-3 bg-slate-600 hover:bg-slate-500 text-white rounded-xl transition-colors"
                >
                  रद्द करें / Cancel
                </button>
                <button
                  onClick={() => {
                    onReset();
                    setShowResetConfirm(false);
                  }}
                  className="flex-1 py-3 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-colors"
                >
                  रीसेट करें / Reset
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============ MAIN APP ============
function App() {
  const [screen, setScreen] = useState('start'); // start, test, result, history
  const [testQuestions, setTestQuestions] = useState([]);
  const [testAnswers, setTestAnswers] = useState({});
  const [timeSpent, setTimeSpent] = useState(0);
  const [doneQuestionIds, setDoneQuestionIds] = useState(() => storage.getDoneQuestions());
  const [testHistory, setTestHistory] = useState(() => storage.getTestHistory());

  // Calculate available questions
  const availableQuestions = useMemo(() => {
    return allQuestions.filter(q => !doneQuestionIds.includes(q.id));
  }, [doneQuestionIds]);

  // Start a new test
  const handleStartTest = useCallback(() => {
    if (availableQuestions.length < QUESTIONS_PER_TEST) {
      alert('पर्याप्त प्रश्न नहीं हैं! कृपया रीसेट करें।\nNot enough questions! Please reset.');
      return;
    }

    // Shuffle and pick random questions
    const shuffled = shuffleArray(availableQuestions);
    const selected = shuffled.slice(0, QUESTIONS_PER_TEST);
    
    // Also shuffle options for each question
    const questionsWithShuffledOptions = selected.map(q => ({
      ...q,
      options: shuffleArray(q.options)
    }));

    setTestQuestions(questionsWithShuffledOptions);
    setTestAnswers({});
    setScreen('test');
  }, [availableQuestions]);

  // Submit test
  const handleSubmitTest = useCallback((answers, remainingTime) => {
    setTestAnswers(answers);
    setTimeSpent(remainingTime);

    // Mark questions as done
    const newDoneIds = [...doneQuestionIds, ...testQuestions.map(q => q.id)];
    setDoneQuestionIds(newDoneIds);
    storage.saveDoneQuestions(newDoneIds);

    // Calculate results
    let correct = 0, wrong = 0, unanswered = 0;
    const detailedResults = testQuestions.map(q => {
      const userAnswer = answers[q.id];
      const isCorrect = userAnswer === q.answer;
      const isUnanswered = userAnswer === undefined;
      
      if (isUnanswered) unanswered++;
      else if (isCorrect) correct++;
      else wrong++;

      return {
        question: q.question,
        answer: q.answer,
        userAnswer,
        isCorrect,
        isUnanswered
      };
    });

    const score = correct - (wrong * NEGATIVE_MARKING);
    const percentage = ((score / testQuestions.length) * 100).toFixed(2);

    // Save to history
    const historyEntry = {
      date: new Date().toISOString(),
      totalQuestions: testQuestions.length,
      correct,
      wrong,
      unanswered,
      score: score.toFixed(2),
      percentage,
      timeTaken: TEST_DURATION_MINUTES * 60 - remainingTime,
      questions: detailedResults
    };

    const newHistory = [historyEntry, ...testHistory];
    setTestHistory(newHistory);
    storage.saveTestHistory(newHistory);

    setScreen('result');
  }, [doneQuestionIds, testQuestions, testHistory]);

  // Reset all data
  const handleReset = useCallback(() => {
    storage.clearAll();
    setDoneQuestionIds([]);
    setTestHistory([]);
    setScreen('start');
  }, []);

  // Render based on screen
  switch (screen) {
    case 'test':
      return (
        <TestScreen
          questions={testQuestions}
          onSubmit={handleSubmitTest}
        />
      );
    case 'result':
      return (
        <ResultScreen
          questions={testQuestions}
          answers={testAnswers}
          timeSpent={timeSpent}
          onBackToHome={() => setScreen('start')}
          onViewHistory={() => setScreen('history')}
        />
      );
    case 'history':
      return (
        <HistoryScreen
          history={testHistory}
          onBack={() => setScreen('start')}
          onReset={handleReset}
        />
      );
    default:
      return (
        <StartScreen
          onStart={handleStartTest}
          onViewHistory={() => setScreen('history')}
          availableQuestions={availableQuestions.length}
          totalQuestions={allQuestions.length}
          testsCompleted={testHistory.length}
          doneQuestions={doneQuestionIds.length}
        />
      );
  }
}

export default App;
