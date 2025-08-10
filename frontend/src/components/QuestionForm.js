import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaTimes, FaSave, FaQuestionCircle } from 'react-icons/fa';

const QuestionForm = ({ 
  question, 
  onSubmit, 
  onCancel, 
  categories = [], 
  difficultyLevels = [] 
}) => {
  const [formData, setFormData] = useState({
    questionTitle: '',
    category: '',
    option1: '',
    option2: '',
    option3: '',
    option4: '',
    answer: '',
    difficultyLevel: 'Easy'
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (question) {
      setFormData({
        questionTitle: question.questionTitle || '',
        category: question.category || '',
        option1: question.option1 || '',
        option2: question.option2 || '',
        option3: question.option3 || '',
        option4: question.option4 || '',
        answer: question.answer || '',
        difficultyLevel: question.difficultyLevel || 'Easy'
      });
    }
  }, [question]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.questionTitle.trim()) {
      newErrors.questionTitle = 'Question title is required';
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    }

    if (!formData.option1.trim()) {
      newErrors.option1 = 'Option A is required';
    }

    if (!formData.option2.trim()) {
      newErrors.option2 = 'Option B is required';
    }

    if (!formData.option3.trim()) {
      newErrors.option3 = 'Option C is required';
    }

    if (!formData.option4.trim()) {
      newErrors.option4 = 'Option D is required';
    }

    if (!formData.answer.trim()) {
      newErrors.answer = 'Correct answer is required';
    } else {
      const options = [formData.option1, formData.option2, formData.option3, formData.option4];
      if (!options.includes(formData.answer)) {
        newErrors.answer = 'Answer must match one of the options exactly';
      }
    }

    if (!formData.difficultyLevel) {
      newErrors.difficultyLevel = 'Difficulty level is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={(e) => e.target === e.currentTarget && onCancel()}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-primary-100 p-2 rounded-lg">
              <FaQuestionCircle className="text-primary-600 text-xl" />
            </div>
            <h2 className="text-2xl font-bold text-secondary-800">
              {question ? 'Edit Question' : 'Add New Question'}
            </h2>
          </div>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-secondary-100 rounded-lg transition-colors"
          >
            <FaTimes className="text-xl text-secondary-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Question Title */}
          <div>
            <label className="form-label">
              Question Title *
            </label>
            <textarea
              name="questionTitle"
              value={formData.questionTitle}
              onChange={handleChange}
              placeholder="Enter your question here..."
              rows={3}
              className={`form-input resize-none ${errors.questionTitle ? 'border-red-500' : ''}`}
            />
            {errors.questionTitle && (
              <p className="text-red-500 text-sm mt-1">{errors.questionTitle}</p>
            )}
          </div>

          {/* Category and Difficulty */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">
                Category *
              </label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g., Science, History, Math"
                list="categories"
                className={`form-input ${errors.category ? 'border-red-500' : ''}`}
              />
              <datalist id="categories">
                {categories.map((category, index) => (
                  <option key={index} value={category} />
                ))}
              </datalist>
              {errors.category && (
                <p className="text-red-500 text-sm mt-1">{errors.category}</p>
              )}
            </div>

            <div>
              <label className="form-label">
                Difficulty Level *
              </label>
              <select
                name="difficultyLevel"
                value={formData.difficultyLevel}
                onChange={handleChange}
                className={`form-input ${errors.difficultyLevel ? 'border-red-500' : ''}`}
              >
                {difficultyLevels.length > 0 ? (
                  difficultyLevels.map((level, index) => (
                    <option key={index} value={level}>
                      {level}
                    </option>
                  ))
                ) : (
                  <>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </>
                )}
              </select>
              {errors.difficultyLevel && (
                <p className="text-red-500 text-sm mt-1">{errors.difficultyLevel}</p>
              )}
            </div>
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {['option1', 'option2', 'option3', 'option4'].map((optionKey, index) => (
              <div key={optionKey}>
                <label className="form-label">
                  Option {String.fromCharCode(65 + index)} *
                </label>
                <input
                  type="text"
                  name={optionKey}
                  value={formData[optionKey]}
                  onChange={handleChange}
                  placeholder={`Enter option ${String.fromCharCode(65 + index)}`}
                  className={`form-input ${errors[optionKey] ? 'border-red-500' : ''}`}
                />
                {errors[optionKey] && (
                  <p className="text-red-500 text-sm mt-1">{errors[optionKey]}</p>
                )}
              </div>
            ))}
          </div>

          {/* Correct Answer */}
          <div>
            <label className="form-label">
              Correct Answer *
            </label>
            <input
              type="text"
              name="answer"
              value={formData.answer}
              onChange={handleChange}
              placeholder="Enter the exact text of the correct option"
              list="options"
              className={`form-input ${errors.answer ? 'border-red-500' : ''}`}
            />
            <datalist id="options">
              <option value={formData.option1} />
              <option value={formData.option2} />
              <option value={formData.option3} />
              <option value={formData.option4} />
            </datalist>
            {errors.answer && (
              <p className="text-red-500 text-sm mt-1">{errors.answer}</p>
            )}
            <p className="text-sm text-secondary-500 mt-1">
              The answer must match exactly with one of the options above
            </p>
          </div>

          {/* Form Actions */}
          <div className="flex space-x-4 pt-4 border-t">
            <button
              type="submit"
              className="btn-primary flex items-center space-x-2 flex-1"
            >
              <FaSave />
              <span>{question ? 'Update Question' : 'Add Question'}</span>
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="btn-secondary flex items-center space-x-2"
            >
              <FaTimes />
              <span>Cancel</span>
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default QuestionForm;