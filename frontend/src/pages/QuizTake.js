import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaClock, 
  FaQuestionCircle, 
  FaCheckCircle,
  FaArrowLeft,
  FaArrowRight,
  FaFlag,
  FaPaperPlane
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import { quizService } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const QuizTake = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [timeStarted, setTimeStarted] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    loadQuiz();
    setTimeStarted(Date.now());
  }, [id]);

  useEffect(() => {
    if (timeStarted) {
      const interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - timeStarted) / 1000));
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [timeStarted]);

  const loadQuiz = async () => {
    try {
      setLoading(true);
      const data = await quizService.getQuizQuestions(id);
      setQuestions(data);
      setQuiz({ id, title: `Quiz ${id}` }); // Since we don't have quiz metadata from API
    } catch (error) {
      toast.error('Failed to load quiz questions');
      console.error('Error loading quiz:', error);
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (questionId, selectedAnswer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: selectedAnswer
    }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const goToQuestion = (index) => {
    setCurrentQuestionIndex(index);
  };

  const handleSubmit = async () => {
    const unansweredQuestions = questions.filter(q => !answers[q.id]);
    
    if (unansweredQuestions.length > 0) {
      const confirm = window.confirm(
        `You have ${unansweredQuestions.length} unanswered questions. Are you sure you want to submit?`
      );
      if (!confirm) return;
    }

    try {
      setSubmitting(true);
      
      // Convert answers to the format expected by the API
      const responses = questions.map(question => ({
        id: question.id,
        response: answers[question.id] || ''
      }));

      const score = await quizService.submitQuiz(id, responses);
      
      // Navigate to results page with score and answers
      navigate('/quiz/results', {
        state: {
          score,
          totalQuestions: questions.length,
          answers,
          questions,
          elapsedTime
        }
      });
      
    } catch (error) {
      toast.error('Failed to submit quiz');
      console.error('Error submitting quiz:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getAnsweredQuestionsCount = () => {
    return Object.keys(answers).length;
  };

  if (loading) {
    return <LoadingSpinner message="Loading quiz..." />;
  }

  if (!questions || questions.length === 0) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <FaQuestionCircle className="text-6xl text-secondary-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-secondary-600 mb-2">
          No Questions Available
        </h3>
        <p className="text-secondary-500 mb-6">
          This quiz doesn't have any questions or failed to load.
        </p>
        <button
          onClick={() => navigate('/')}
          className="btn-primary flex items-center space-x-2 mx-auto"
        >
          <FaArrowLeft />
          <span>Back to Home</span>
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-lg p-6 mb-6"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <h1 className="text-2xl font-bold text-secondary-800 mb-2">
              {quiz?.title || 'Quiz'}
            </h1>
            <div className="flex items-center space-x-4 text-secondary-600">
              <div className="flex items-center space-x-2">
                <FaQuestionCircle />
                <span>
                  Question {currentQuestionIndex + 1} of {questions.length}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <FaCheckCircle />
                <span>
                  {getAnsweredQuestionsCount()} answered
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <div className="flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-lg">
              <FaClock className="text-blue-600" />
              <span className="font-mono font-semibold text-blue-800">
                {formatTime(elapsedTime)}
              </span>
            </div>
            
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="btn-primary flex items-center space-x-2 disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <div className="spinner w-4 h-4 border-2"></div>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <FaPaperPlane />
                  <span>Submit Quiz</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-sm text-secondary-600 mb-2">
            <span>Progress</span>
            <span>{Math.round((getAnsweredQuestionsCount() / questions.length) * 100)}%</span>
          </div>
          <div className="w-full bg-secondary-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(getAnsweredQuestionsCount() / questions.length) * 100}%` }}
            />
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Question Navigator */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1"
        >
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
            <h3 className="text-lg font-semibold text-secondary-800 mb-4 flex items-center space-x-2">
              <FaFlag />
              <span>Questions</span>
            </h3>
            
            <div className="grid grid-cols-5 lg:grid-cols-4 gap-2">
              {questions.map((question, index) => (
                <button
                  key={question.id}
                  onClick={() => goToQuestion(index)}
                  className={`
                    w-10 h-10 rounded-lg font-semibold text-sm transition-all duration-200
                    ${index === currentQuestionIndex
                      ? 'bg-primary-600 text-white shadow-lg'
                      : answers[question.id]
                        ? 'bg-green-100 text-green-800 hover:bg-green-200'
                        : 'bg-secondary-100 text-secondary-600 hover:bg-secondary-200'
                    }
                  `}
                >
                  {index + 1}
                </button>
              ))}
            </div>
            
            <div className="mt-6 space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-primary-600 rounded"></div>
                <span>Current question</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span>Answered</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-secondary-300 rounded"></div>
                <span>Not answered</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Question Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-3"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestionIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-xl shadow-lg p-8"
            >
              {/* Question */}
              <div className="mb-8">
                <div className="flex items-start space-x-3 mb-4">
                  <div className="bg-primary-100 p-2 rounded-lg flex-shrink-0">
                    <FaQuestionCircle className="text-primary-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-secondary-800 leading-relaxed">
                      {currentQuestion.questionTitle}
                    </h2>
                  </div>
                </div>
              </div>

              {/* Options */}
              <div className="space-y-4 mb-8">
                {[
                  { key: 'option1', label: 'A' },
                  { key: 'option2', label: 'B' },
                  { key: 'option3', label: 'C' },
                  { key: 'option4', label: 'D' }
                ].map(({ key, label }) => (
                  <motion.button
                    key={key}
                    onClick={() => handleAnswerSelect(currentQuestion.id, currentQuestion[key])}
                    className={`
                      w-full p-4 rounded-lg border-2 text-left transition-all duration-200
                      ${answers[currentQuestion.id] === currentQuestion[key]
                        ? 'border-primary-500 bg-primary-50 shadow-md'
                        : 'border-secondary-200 hover:border-primary-300 hover:bg-primary-25'
                      }
                    `}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`
                        w-8 h-8 rounded-full flex items-center justify-center font-semibold
                        ${answers[currentQuestion.id] === currentQuestion[key]
                          ? 'bg-primary-600 text-white'
                          : 'bg-secondary-200 text-secondary-600'
                        }
                      `}>
                        {label}
                      </div>
                      <span className="text-secondary-800">{currentQuestion[key]}</span>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Navigation */}
              <div className="flex justify-between items-center pt-6 border-t">
                <button
                  onClick={previousQuestion}
                  disabled={currentQuestionIndex === 0}
                  className="btn-secondary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaArrowLeft />
                  <span>Previous</span>
                </button>

                <span className="text-secondary-600 font-medium">
                  {currentQuestionIndex + 1} / {questions.length}
                </span>

                <button
                  onClick={nextQuestion}
                  disabled={currentQuestionIndex === questions.length - 1}
                  className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>Next</span>
                  <FaArrowRight />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default QuizTake;