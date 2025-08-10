import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaRocket, 
  FaUsers, 
  FaChartLine, 
  FaLightbulb,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaCog,
  FaDatabase,
  FaCloud,
  FaReact
} from 'react-icons/fa';

const About = () => {
  const features = [
    {
      icon: FaRocket,
      title: 'Fast & Responsive',
      description: 'Built with modern React and optimized for performance across all devices.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: FaUsers,
      title: 'User-Friendly',
      description: 'Intuitive interface designed for seamless learning and quiz management.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: FaChartLine,
      title: 'Analytics & Progress',
      description: 'Track your learning progress with detailed analytics and insights.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: FaLightbulb,
      title: 'Smart Learning',
      description: 'Adaptive quiz system that helps you focus on areas needing improvement.',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const techStack = [
    {
      category: 'Frontend',
      icon: FaReact,
      technologies: ['React 18', 'Tailwind CSS', 'Framer Motion', 'React Router'],
      color: 'bg-blue-100 text-blue-800'
    },
    {
      category: 'Backend',
      icon: FaCog,
      technologies: ['Spring Boot', 'Spring Cloud', 'Netflix Eureka'],
      color: 'bg-green-100 text-green-800'
    },
    {
      category: 'Database',
      icon: FaDatabase,
      technologies: ['PostgreSQL', 'Spring Data JPA', 'Hibernate'],
      color: 'bg-purple-100 text-purple-800'
    },
    {
      category: 'Architecture',
      icon: FaCloud,
      technologies: ['Microservices', 'API Gateway', 'Service Discovery'],
      color: 'bg-orange-100 text-orange-800'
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
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-16"
      >
        <div className="bg-gradient-to-r from-primary-600 to-purple-600 p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-8">
          <FaRocket className="text-white text-4xl" />
        </div>
        
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          About QuizApp
        </h1>
        
        <p className="text-xl text-secondary-600 mb-8 max-w-3xl mx-auto leading-relaxed">
          QuizApp is a modern, full-stack web application designed to make learning interactive and engaging. 
          Built with cutting-edge technologies, it provides a seamless experience for creating, managing, and taking quizzes.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 text-sm">
          <span className="bg-primary-100 text-primary-800 px-4 py-2 rounded-full">🎯 Interactive Learning</span>
          <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full">📊 Progress Tracking</span>
          <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full">🚀 Modern Technology</span>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="py-16"
      >
        <motion.h2 
          variants={itemVariants}
          className="text-3xl font-bold text-center mb-12 text-secondary-800"
        >
          Key Features
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className={`bg-gradient-to-r ${feature.color} w-16 h-16 rounded-lg flex items-center justify-center mb-6`}>
                  <Icon className="text-white text-2xl" />
                </div>
                
                <h3 className="text-xl font-semibold mb-4 text-secondary-800">
                  {feature.title}
                </h3>
                
                <p className="text-secondary-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* Technology Stack */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="py-16 bg-white bg-opacity-50 backdrop-blur-sm rounded-3xl mb-16"
      >
        <motion.h2 
          variants={itemVariants}
          className="text-3xl font-bold text-center mb-12 text-secondary-800"
        >
          Technology Stack
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techStack.map((stack, index) => {
            const Icon = stack.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <Icon className="text-2xl text-secondary-600" />
                  <h3 className="text-lg font-semibold text-secondary-800">
                    {stack.category}
                  </h3>
                </div>
                
                <div className="space-y-2">
                  {stack.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className={`inline-block px-3 py-1 rounded-full text-sm font-medium mr-2 mb-2 ${stack.color}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* Architecture Overview */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="py-16"
      >
        <h2 className="text-3xl font-bold text-center mb-12 text-secondary-800">
          System Architecture
        </h2>
        
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Frontend */}
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-lg mb-4">
                <FaReact className="text-blue-600 text-4xl mx-auto" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-secondary-800">Frontend</h3>
              <ul className="text-secondary-600 space-y-1">
                <li>React Single Page Application</li>
                <li>Responsive Design</li>
                <li>Modern UI/UX</li>
                <li>Real-time Updates</li>
              </ul>
            </div>

            {/* Backend Services */}
            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-lg mb-4">
                <FaCog className="text-green-600 text-4xl mx-auto" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-secondary-800">Backend Services</h3>
              <ul className="text-secondary-600 space-y-1">
                <li>Microservices Architecture</li>
                <li>Question Service</li>
                <li>Quiz Service</li>
                <li>API Gateway</li>
              </ul>
            </div>

            {/* Infrastructure */}
            <div className="text-center">
              <div className="bg-purple-100 p-4 rounded-lg mb-4">
                <FaDatabase className="text-purple-600 text-4xl mx-auto" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-secondary-800">Infrastructure</h3>
              <ul className="text-secondary-600 space-y-1">
                <li>PostgreSQL Database</li>
                <li>Service Discovery</li>
                <li>Load Balancing</li>
                <li>Scalable Design</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Project Info */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="py-16 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl"
      >
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6 text-secondary-800">
            Project Information
          </h2>
          
          <p className="text-lg text-secondary-600 mb-8 max-w-3xl mx-auto">
            This project demonstrates modern full-stack development practices, including microservices architecture, 
            responsive frontend design, and robust backend systems. It's built with scalability and maintainability in mind.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-semibold text-secondary-800 mb-2">Version</h3>
              <p className="text-secondary-600">1.0.0</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-semibold text-secondary-800 mb-2">License</h3>
              <p className="text-secondary-600">MIT License</p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="font-semibold text-secondary-800 mb-2">Last Updated</h3>
              <p className="text-secondary-600">{new Date().toLocaleDateString()}</p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-secondary-600 mb-4">
              Thank you for exploring QuizApp! We hope you enjoy using it as much as we enjoyed building it.
            </p>
            <p className="text-sm text-secondary-500">
              Built with ❤️ using modern web technologies
            </p>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default About;