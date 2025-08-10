import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaPlus, 
  FaRocket, 
  FaCog, 
  FaListAlt,
  FaUsers,
  FaClock,
  FaTag
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import { quizService, apiUtils } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const QuizCreate = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    categoryName: '',
    numQuestions: 5
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const cats = await apiUtils.getCategories();
      setCategories(cats);
    } catch (error) {
      console.error('Error loading categories:', error);
      toast.error('Failed to load categories');
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Quiz title is required';
    }

    if (!formData.categoryName) {
      newErrors.categoryName = 'Please select a category';
    }

    if (!formData.numQuestions || formData.numQuestions < 1) {
      newErrors.numQuestions = 'Number of questions must be at least 1';
    } else if (formData.numQuestions > 50) {
      newErrors.numQuestions = 'Number of questions cannot exceed 50';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'numQuestions' ? parseInt(value) || 0 : value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      
      // Create the quiz
      const response = await quizService.createQuiz(formData);
      
      toast.success('Quiz created successfully!');
      
      // For now, we'll navigate back to home since we don't have the quiz ID
      // In a real implementation, you'd get the quiz ID from the response
      // and navigate to the quiz taking page
      setTimeout(() => {
        navigate('/');
      }, 1500);
      
    } catch (error) {
      console.error('Error creating quiz:', error);
      toast.error('Failed to create quiz. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const questionRanges = [
    { value: 5, label: '5 Questions', time: '~5 mins', icon: '🚀' },
    { value: 10, label: '10 Questions', time: '~10 mins', icon: '📝' },
    { value: 15, label: '15 Questions', time: '~15 mins', icon: '🎯' },
    { value: 20, label: '20 Questions', time: '~20 mins', icon: '💪' }
  ];

  if (categories.length === 0) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <FaListAlt className="text-6xl text-secondary-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-secondary-600 mb-2">
          No Categories Available
        </h3>
        <p className="text-secondary-500 mb-6">
          You need to add some questions first before creating a quiz.
        </p>
        <button
          onClick={() => navigate('/questions')}
          className="btn-primary flex items-center space-x-2 mx-auto"
        >
          <FaPlus />
          <span>Add Questions</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="bg-gradient-to-r from-primary-600 to-purple-600 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
          <FaRocket className="text-white text-3xl" />
        </div>
        <h1 className="text-4xl font-bold text-secondary-800 mb-4">
          Create Your Quiz
        </h1>
        <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
          Build an engaging quiz by selecting a category and customizing the number of questions
        </p>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
      >
        <div className="bg-white rounded-xl p-6 shadow-lg text-center">
          <FaTag className="text-3xl text-blue-500 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-secondary-800 mb-2">
            Available Categories
          </h3>
          <p className="text-3xl font-bold text-blue-600">{categories.length}</p>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-lg text-center">
          <FaClock className="text-3xl text-green-500 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-secondary-800 mb-2">
            Estimated Time
          </h3>
          <p className="text-3xl font-bold text-green-600">{formData.numQuestions || 5} mins</p>
        </div>
        
        <div className="bg-white rounded-xl p-6 shadow-lg text-center">
          <FaUsers className="text-3xl text-purple-500 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-secondary-800 mb-2">
            Quiz Format
          </h3>
          <p className="text-lg font-semibold text-purple-600">Multiple Choice</p>
        </div>
      </motion.div>

      {/* Quiz Creation Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-xl shadow-lg p-8"
      >
        <div className="flex items-center space-x-3 mb-6">
          <FaCog className="text-2xl text-primary-600" />
          <h2 className="text-2xl font-bold text-secondary-800">Quiz Configuration</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Quiz Title */}
          <div>
            <label className="form-label text-lg">
              Quiz Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter an engaging title for your quiz"
              className={`form-input text-lg ${errors.title ? 'border-red-500' : ''}`}
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">{errors.title}</p>
            )}
            <p className="text-secondary-500 text-sm mt-1">
              Choose a descriptive title that reflects the quiz content
            </p>
          </div>

          {/* Category Selection */}
          <div>
            <label className="form-label text-lg">
              Category *
            </label>
            <select
              name="categoryName"
              value={formData.categoryName}
              onChange={handleChange}
              className={`form-input text-lg ${errors.categoryName ? 'border-red-500' : ''}`}
            >
              <option value="">Select a category</option>
              {categories.map((category, index) => (
                <option key={index} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.categoryName && (
              <p className="text-red-500 text-sm mt-1">{errors.categoryName}</p>
            )}
            <p className="text-secondary-500 text-sm mt-1">
              Questions will be randomly selected from this category
            </p>
          </div>

          {/* Number of Questions */}
          <div>
            <label className="form-label text-lg">
              Number of Questions *
            </label>
            
            {/* Quick Selection Buttons */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              {questionRanges.map((range) => (
                <button
                  key={range.value}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, numQuestions: range.value }))}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                    formData.numQuestions === range.value
                      ? 'border-primary-500 bg-primary-50 shadow-md'
                      : 'border-secondary-200 hover:border-primary-300 hover:bg-primary-25'
                  }`}
                >
                  <div className="text-2xl mb-2">{range.icon}</div>
                  <div className="font-semibold text-secondary-800">{range.label}</div>
                  <div className="text-sm text-secondary-600">{range.time}</div>
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <input
              type="number"
              name="numQuestions"
              value={formData.numQuestions}
              onChange={handleChange}
              min="1"
              max="50"
              className={`form-input text-lg ${errors.numQuestions ? 'border-red-500' : ''}`}
            />
            {errors.numQuestions && (
              <p className="text-red-500 text-sm mt-1">{errors.numQuestions}</p>
            )}
            <p className="text-secondary-500 text-sm mt-1">
              You can select from quick options above or enter a custom number (1-50)
            </p>
          </div>

          {/* Submit Button */}
          <div className="pt-6 border-t">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary text-lg px-8 py-4 w-full flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="spinner w-6 h-6 border-2"></div>
                  <span>Creating Quiz...</span>
                </>
              ) : (
                <>
                  <FaRocket />
                  <span>Create Quiz</span>
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>

      {/* Tips Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6"
      >
        <h3 className="text-lg font-semibold text-secondary-800 mb-4">💡 Tips for Creating Great Quizzes</h3>
        <ul className="space-y-2 text-secondary-600">
          <li>• Choose a clear, descriptive title that indicates the quiz topic</li>
          <li>• Start with 5-10 questions for shorter, more engaging quizzes</li>
          <li>• Mix different difficulty levels to challenge all learners</li>
          <li>• Review your questions before publishing to ensure quality</li>
        </ul>
      </motion.div>
    </div>
  );
};

export default QuizCreate;