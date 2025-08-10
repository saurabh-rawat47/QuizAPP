import axios from 'axios';
import { toast } from 'react-toastify';

// Base configuration for axios
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8765';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to: ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const message = error.response?.data?.message || error.message || 'An error occurred';
    toast.error(`API Error: ${message}`);
    return Promise.reject(error);
  }
);

// Question Service APIs
export const questionService = {
  // Get all questions
  getAllQuestions: async () => {
    try {
      const response = await api.get('/questionservice/question/allQuestions');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get questions by category
  getQuestionsByCategory: async (category) => {
    try {
      const response = await api.get(`/questionservice/question/category/${category}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Add a new question
  addQuestion: async (questionData) => {
    try {
      const response = await api.post('/questionservice/question/add-question', questionData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Delete a question
  deleteQuestion: async (id) => {
    try {
      const response = await api.delete(`/questionservice/question/remove/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Generate questions for quiz
  generateQuestions: async (category, numQuestions) => {
    try {
      const response = await api.get('/questionservice/question/generate', {
        params: {
          categoryName: category,
          numQuestions: numQuestions
        }
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get questions from IDs
  getQuestionsFromIds: async (questionIds) => {
    try {
      const response = await api.post('/questionservice/question/getQuestions', questionIds);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Calculate score
  calculateScore: async (responses) => {
    try {
      const response = await api.post('/questionservice/question/getScore', responses);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

// Quiz Service APIs
export const quizService = {
  // Create a new quiz
  createQuiz: async (quizData) => {
    try {
      const response = await api.post('/quizservice/quiz/create', quizData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get quiz questions
  getQuizQuestions: async (quizId) => {
    try {
      const response = await api.get(`/quizservice/quiz/get/${quizId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Submit quiz
  submitQuiz: async (quizId, responses) => {
    try {
      const response = await api.post(`/quizservice/quiz/submit/${quizId}`, responses);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

// Utility functions
export const apiUtils = {
  // Get unique categories from questions
  getCategories: async () => {
    try {
      const questions = await questionService.getAllQuestions();
      const categories = [...new Set(questions.map(q => q.category))];
      return categories.filter(cat => cat && cat.trim() !== '');
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  },

  // Get difficulty levels
  getDifficultyLevels: async () => {
    try {
      const questions = await questionService.getAllQuestions();
      const levels = [...new Set(questions.map(q => q.difficultyLevel))];
      return levels.filter(level => level && level.trim() !== '');
    } catch (error) {
      console.error('Error fetching difficulty levels:', error);
      return ['Easy', 'Medium', 'Hard']; // Default fallback
    }
  }
};

export default api;