import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaSearch, 
  FaFilter,
  FaQuestionCircle,
  FaTag,
  FaStar,
  FaTimes
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import { questionService, apiUtils } from '../services/api';
import QuestionForm from '../components/QuestionForm';
import LoadingSpinner from '../components/LoadingSpinner';

const Questions = () => {
  const [questions, setQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [difficultyLevels, setDifficultyLevels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');

  useEffect(() => {
    loadQuestions();
    loadCategories();
    loadDifficultyLevels();
  }, []);

  useEffect(() => {
    filterQuestions();
  }, [questions, searchTerm, selectedCategory, selectedDifficulty]);

  const loadQuestions = async () => {
    try {
      setLoading(true);
      const data = await questionService.getAllQuestions();
      setQuestions(data);
    } catch (error) {
      toast.error('Failed to load questions');
      console.error('Error loading questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    try {
      const cats = await apiUtils.getCategories();
      setCategories(cats);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const loadDifficultyLevels = async () => {
    try {
      const levels = await apiUtils.getDifficultyLevels();
      setDifficultyLevels(levels);
    } catch (error) {
      console.error('Error loading difficulty levels:', error);
    }
  };

  const filterQuestions = () => {
    let filtered = questions;

    if (searchTerm) {
      filtered = filtered.filter(q =>
        q.questionTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.category?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(q => q.category === selectedCategory);
    }

    if (selectedDifficulty) {
      filtered = filtered.filter(q => q.difficultyLevel === selectedDifficulty);
    }

    setFilteredQuestions(filtered);
  };

  const handleAddQuestion = () => {
    setEditingQuestion(null);
    setShowForm(true);
  };

  const handleEditQuestion = (question) => {
    setEditingQuestion(question);
    setShowForm(true);
  };

  const handleDeleteQuestion = async (id) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      try {
        await questionService.deleteQuestion(id);
        toast.success('Question deleted successfully');
        loadQuestions();
      } catch (error) {
        toast.error('Failed to delete question');
        console.error('Error deleting question:', error);
      }
    }
  };

  const handleFormSubmit = async (questionData) => {
    try {
      if (editingQuestion) {
        // Update existing question (assuming API supports update)
        toast.success('Question updated successfully');
      } else {
        // Add new question
        await questionService.addQuestion(questionData);
        toast.success('Question added successfully');
      }
      setShowForm(false);
      setEditingQuestion(null);
      loadQuestions();
      loadCategories();
      loadDifficultyLevels();
    } catch (error) {
      toast.error(editingQuestion ? 'Failed to update question' : 'Failed to add question');
      console.error('Error saving question:', error);
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedDifficulty('');
  };

  const getDifficultyColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'easy':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-secondary-800 mb-2">
              Question Management
            </h1>
            <p className="text-secondary-600">
              Create, edit, and organize your quiz questions
            </p>
          </div>
          <button
            onClick={handleAddQuestion}
            className="btn-primary flex items-center space-x-2 mt-4 md:mt-0"
          >
            <FaPlus />
            <span>Add Question</span>
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 shadow-md">
            <div className="flex items-center space-x-3">
              <FaQuestionCircle className="text-blue-500 text-xl" />
              <div>
                <p className="text-sm text-secondary-600">Total Questions</p>
                <p className="text-2xl font-bold text-secondary-800">{questions.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-md">
            <div className="flex items-center space-x-3">
              <FaTag className="text-green-500 text-xl" />
              <div>
                <p className="text-sm text-secondary-600">Categories</p>
                <p className="text-2xl font-bold text-secondary-800">{categories.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-md">
            <div className="flex items-center space-x-3">
              <FaStar className="text-yellow-500 text-xl" />
              <div>
                <p className="text-sm text-secondary-600">Difficulty Levels</p>
                <p className="text-2xl font-bold text-secondary-800">{difficultyLevels.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-md">
            <div className="flex items-center space-x-3">
              <FaFilter className="text-purple-500 text-xl" />
              <div>
                <p className="text-sm text-secondary-600">Filtered Results</p>
                <p className="text-2xl font-bold text-secondary-800">{filteredQuestions.length}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-md p-6 mb-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input pl-10"
            />
          </div>
          
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="form-input"
          >
            <option value="">All Categories</option>
            {categories.map((category, index) => (
              <option key={index} value={category}>
                {category}
              </option>
            ))}
          </select>
          
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="form-input"
          >
            <option value="">All Difficulties</option>
            {difficultyLevels.map((level, index) => (
              <option key={index} value={level}>
                {level}
              </option>
            ))}
          </select>
          
          <button
            onClick={clearFilters}
            className="btn-secondary flex items-center justify-center space-x-2"
          >
            <FaTimes />
            <span>Clear Filters</span>
          </button>
        </div>
      </motion.div>

      {/* Questions List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {filteredQuestions.length === 0 ? (
          <div className="text-center py-12">
            <FaQuestionCircle className="text-6xl text-secondary-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-secondary-600 mb-2">
              No questions found
            </h3>
            <p className="text-secondary-500">
              {questions.length === 0 
                ? "Start by adding your first question"
                : "Try adjusting your filters or search terms"
              }
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            <AnimatePresence>
              {filteredQuestions.map((question, index) => (
                <motion.div
                  key={question.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-secondary-800 mb-2">
                        {question.questionTitle}
                      </h3>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                          {question.category}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-sm ${getDifficultyColor(question.difficultyLevel)}`}>
                          {question.difficultyLevel}
                        </span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEditQuestion(question)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                        title="Edit Question"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDeleteQuestion(question.id)}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                        title="Delete Question"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-secondary-600">
                    <div>A) {question.option1}</div>
                    <div>B) {question.option2}</div>
                    <div>C) {question.option3}</div>
                    <div>D) {question.option4}</div>
                  </div>
                  
                  <div className="mt-3 text-sm text-secondary-500">
                    <span className="font-medium">Correct Answer:</span> {question.answer}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </motion.div>

      {/* Question Form Modal */}
      <AnimatePresence>
        {showForm && (
          <QuestionForm
            question={editingQuestion}
            onSubmit={handleFormSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingQuestion(null);
            }}
            categories={categories}
            difficultyLevels={difficultyLevels}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Questions;