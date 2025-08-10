import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaTrophy, 
  FaCheckCircle, 
  FaTimesCircle,
  FaClock,
  FaRedo,
  FaHome,
  FaShare,
  FaDownload,
  FaStar,
  FaChartBar
} from 'react-icons/fa';
import { toast } from 'react-toastify';

const QuizResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [confettiVisible, setConfettiVisible] = useState(false);

  const {
    score = 0,
    totalQuestions = 0,
    answers = {},
    questions = [],
    elapsedTime = 0
  } = location.state || {};

  useEffect(() => {
    if (!location.state) {
      navigate('/');
      return;
    }

    // Show confetti for good scores
    if (getPercentage() >= 70) {
      setConfettiVisible(true);
      setTimeout(() => setConfettiVisible(false), 3000);
    }
  }, [location.state, navigate]);

  const getPercentage = () => {
    return totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
  };

  const getGrade = () => {
    const percentage = getPercentage();
    if (percentage >= 90) return { grade: 'A+', color: 'text-green-600', bg: 'bg-green-100' };
    if (percentage >= 80) return { grade: 'A', color: 'text-green-600', bg: 'bg-green-100' };
    if (percentage >= 70) return { grade: 'B', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (percentage >= 60) return { grade: 'C', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    if (percentage >= 50) return { grade: 'D', color: 'text-orange-600', bg: 'bg-orange-100' };
    return { grade: 'F', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const getEncouragementMessage = () => {
    const percentage = getPercentage();
    if (percentage >= 90) return "Outstanding! You're a quiz master! 🎉";
    if (percentage >= 80) return "Excellent work! You really know your stuff! 🌟";
    if (percentage >= 70) return "Great job! You have a solid understanding! 👏";
    if (percentage >= 60) return "Good effort! Keep practicing to improve! 💪";
    if (percentage >= 50) return "Not bad! There's room for improvement! 📚";
    return "Don't give up! Practice makes perfect! 💪";
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleShare = () => {
    const text = `I just scored ${score}/${totalQuestions} (${getPercentage()}%) on a quiz! 🎯`;
    if (navigator.share) {
      navigator.share({
        title: 'Quiz Results',
        text: text,
        url: window.location.origin
      });
    } else {
      navigator.clipboard.writeText(text + ` Check it out at ${window.location.origin}`);
      toast.success('Results copied to clipboard!');
    }
  };

  const downloadResults = () => {
    const resultsData = {
      score,
      totalQuestions,
      percentage: getPercentage(),
      grade: getGrade().grade,
      timeElapsed: formatTime(elapsedTime),
      answers: Object.keys(answers).length,
      timestamp: new Date().toISOString()
    };

    const dataStr = JSON.stringify(resultsData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `quiz-results-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    toast.success('Results downloaded!');
  };

  if (!location.state) {
    return null;
  }

  const gradeInfo = getGrade();

  return (
    <div className="max-w-4xl mx-auto">
      {/* Confetti Effect */}
      {confettiVisible && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-yellow-400 rounded"
              initial={{
                x: Math.random() * window.innerWidth,
                y: -10,
                rotate: 0
              }}
              animate={{
                y: window.innerHeight + 10,
                rotate: 360
              }}
              transition={{
                duration: Math.random() * 2 + 3,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>
      )}

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="bg-gradient-to-r from-primary-600 to-purple-600 p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
          <FaTrophy className="text-white text-4xl" />
        </div>
        <h1 className="text-4xl font-bold text-secondary-800 mb-4">
          Quiz Complete!
        </h1>
        <p className="text-xl text-secondary-600">
          {getEncouragementMessage()}
        </p>
      </motion.div>

      {/* Results Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-lg p-8 mb-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Score */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 rounded-lg mb-3">
              <FaCheckCircle className="text-white text-3xl mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-secondary-800 mb-1">Final Score</h3>
            <p className="text-3xl font-bold text-green-600">
              {score}/{totalQuestions}
            </p>
          </div>

          {/* Percentage */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 rounded-lg mb-3">
              <FaChartBar className="text-white text-3xl mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-secondary-800 mb-1">Percentage</h3>
            <p className="text-3xl font-bold text-blue-600">
              {getPercentage()}%
            </p>
          </div>

          {/* Grade */}
          <div className="text-center">
            <div className={`${gradeInfo.bg} p-4 rounded-lg mb-3`}>
              <FaStar className={`${gradeInfo.color} text-3xl mx-auto`} />
            </div>
            <h3 className="text-lg font-semibold text-secondary-800 mb-1">Grade</h3>
            <p className={`text-3xl font-bold ${gradeInfo.color}`}>
              {gradeInfo.grade}
            </p>
          </div>

          {/* Time */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-4 rounded-lg mb-3">
              <FaClock className="text-white text-3xl mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-secondary-800 mb-1">Time Taken</h3>
            <p className="text-3xl font-bold text-purple-600">
              {formatTime(elapsedTime)}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Performance Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl shadow-lg p-8 mb-8"
      >
        <h3 className="text-2xl font-bold text-secondary-800 mb-6 flex items-center space-x-2">
          <FaChartBar className="text-primary-600" />
          <span>Performance Analysis</span>
        </h3>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-secondary-600 mb-2">
            <span>Correct Answers</span>
            <span>{score} out of {totalQuestions}</span>
          </div>
          <div className="w-full bg-secondary-200 rounded-full h-4">
            <motion.div
              className="bg-gradient-to-r from-green-500 to-green-600 h-4 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${getPercentage()}%` }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center space-x-3">
              <FaCheckCircle className="text-green-600 text-xl" />
              <div>
                <p className="text-sm text-secondary-600">Correct</p>
                <p className="text-xl font-bold text-green-600">{score}</p>
              </div>
            </div>
          </div>

          <div className="bg-red-50 p-4 rounded-lg">
            <div className="flex items-center space-x-3">
              <FaTimesCircle className="text-red-600 text-xl" />
              <div>
                <p className="text-sm text-secondary-600">Incorrect</p>
                <p className="text-xl font-bold text-red-600">{totalQuestions - score}</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center space-x-3">
              <FaClock className="text-blue-600 text-xl" />
              <div>
                <p className="text-sm text-secondary-600">Avg. Time per Question</p>
                <p className="text-xl font-bold text-blue-600">
                  {totalQuestions > 0 ? Math.round(elapsedTime / totalQuestions) : 0}s
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        <Link
          to="/quiz/create"
          className="btn-primary flex items-center justify-center space-x-2 py-4"
        >
          <FaRedo />
          <span>Try Another Quiz</span>
        </Link>

        <Link
          to="/"
          className="btn-secondary flex items-center justify-center space-x-2 py-4"
        >
          <FaHome />
          <span>Back to Home</span>
        </Link>

        <button
          onClick={handleShare}
          className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
        >
          <FaShare />
          <span>Share Results</span>
        </button>

        <button
          onClick={downloadResults}
          className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-6 py-4 rounded-lg font-medium hover:from-purple-700 hover:to-purple-800 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
        >
          <FaDownload />
          <span>Download</span>
        </button>
      </motion.div>

      {/* Improvement Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6"
      >
        <h3 className="text-lg font-semibold text-secondary-800 mb-4">💡 Tips for Next Time</h3>
        <ul className="space-y-2 text-secondary-600">
          {getPercentage() < 70 ? (
            <>
              <li>• Review the topics you found challenging</li>
              <li>• Take your time to read questions carefully</li>
              <li>• Practice more questions in this category</li>
              <li>• Don't hesitate to eliminate obviously wrong answers</li>
            </>
          ) : (
            <>
              <li>• Great job! Keep up the excellent work</li>
              <li>• Try quizzes in different categories to expand your knowledge</li>
              <li>• Challenge yourself with harder difficulty levels</li>
              <li>• Share your knowledge with others</li>
            </>
          )}
        </ul>
      </motion.div>
    </div>
  );
};

export default QuizResults;