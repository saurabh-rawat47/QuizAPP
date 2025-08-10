import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaRocket, 
  FaQuestionCircle, 
  FaPlus, 
  FaTrophy, 
  FaUsers, 
  FaBookOpen,
  FaChartLine,
  FaStar
} from 'react-icons/fa';
import { apiUtils } from '../services/api';

const Home = () => {
  const [stats, setStats] = useState({
    totalCategories: 0,
    totalQuestions: 0,
    availableLevels: 0
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [categories, levels] = await Promise.all([
        apiUtils.getCategories(),
        apiUtils.getDifficultyLevels()
      ]);
      
      setStats({
        totalCategories: categories.length,
        totalQuestions: 0, // Will be updated when we fetch questions
        availableLevels: levels.length
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const features = [
    {
      icon: FaQuestionCircle,
      title: 'Question Management',
      description: 'Create, edit, and organize questions across multiple categories',
      color: 'from-blue-500 to-blue-600',
      link: '/questions'
    },
    {
      icon: FaPlus,
      title: 'Create Quizzes',
      description: 'Build custom quizzes with questions from different categories',
      color: 'from-green-500 to-green-600',
      link: '/quiz/create'
    },
    {
      icon: FaTrophy,
      title: 'Take Challenges',
      description: 'Test your knowledge with interactive quizzes and get instant results',
      color: 'from-purple-500 to-purple-600',
      link: '/quiz/create'
    },
    {
      icon: FaChartLine,
      title: 'Track Progress',
      description: 'Monitor your learning progress and identify areas for improvement',
      color: 'from-orange-500 to-orange-600',
      link: '/about'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section 
        className="text-center py-20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <FaRocket className="text-6xl text-primary-600 mx-auto mb-6 animate-bounce" />
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Welcome to QuizApp
          </h1>
          
          <p className="text-xl md:text-2xl text-secondary-600 mb-8 leading-relaxed">
            Your ultimate platform for creating, managing, and taking interactive quizzes. 
            Test your knowledge, challenge your friends, and track your learning progress.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/quiz/create"
              className="btn-primary text-lg px-8 py-4 flex items-center space-x-2"
            >
              <FaPlus />
              <span>Create Your First Quiz</span>
            </Link>
            
            <Link
              to="/questions"
              className="btn-secondary text-lg px-8 py-4 flex items-center space-x-2"
            >
              <FaBookOpen />
              <span>Explore Questions</span>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section 
        className="py-16 bg-white bg-opacity-50 backdrop-blur-sm rounded-3xl mx-4 mb-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2 
            className="text-3xl font-bold text-center mb-12 text-secondary-800"
            variants={itemVariants}
          >
            Platform Statistics
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className="text-center p-6"
              variants={itemVariants}
            >
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaBookOpen className="text-white text-2xl" />
              </div>
              <h3 className="text-3xl font-bold text-secondary-800 mb-2">{stats.totalCategories}+</h3>
              <p className="text-secondary-600">Categories Available</p>
            </motion.div>
            
            <motion.div 
              className="text-center p-6"
              variants={itemVariants}
            >
              <div className="bg-gradient-to-r from-green-500 to-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaQuestionCircle className="text-white text-2xl" />
              </div>
              <h3 className="text-3xl font-bold text-secondary-800 mb-2">∞</h3>
              <p className="text-secondary-600">Questions Possible</p>
            </motion.div>
            
            <motion.div 
              className="text-center p-6"
              variants={itemVariants}
            >
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaStar className="text-white text-2xl" />
              </div>
              <h3 className="text-3xl font-bold text-secondary-800 mb-2">{stats.availableLevels}</h3>
              <p className="text-secondary-600">Difficulty Levels</p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section 
        className="py-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2 
            className="text-4xl font-bold text-center mb-4 text-secondary-800"
            variants={itemVariants}
          >
            Powerful Features
          </motion.h2>
          
          <motion.p 
            className="text-center text-secondary-600 mb-12 text-lg"
            variants={itemVariants}
          >
            Everything you need to create engaging learning experiences
          </motion.p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to={feature.link}
                    className="block bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-secondary-100 h-full"
                  >
                    <div className={`bg-gradient-to-r ${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className="text-white text-xl" />
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-3 text-secondary-800">
                      {feature.title}
                    </h3>
                    
                    <p className="text-secondary-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        className="py-20 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-6 text-secondary-800">
            Ready to Start Learning?
          </h2>
          
          <p className="text-xl text-secondary-600 mb-8">
            Join thousands of learners who are already using QuizApp to enhance their knowledge
          </p>
          
          <Link
            to="/quiz/create"
            className="btn-primary text-lg px-10 py-4 inline-flex items-center space-x-2 animate-pulse-glow"
          >
            <FaTrophy />
            <span>Get Started Now</span>
          </Link>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;