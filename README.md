# QuizApp - Interactive Learning Platform

[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5.4-green.svg)](https://spring.io/projects/spring-boot)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue.svg)](https://www.postgresql.org/)
[![Microservices](https://img.shields.io/badge/Architecture-Microservices-orange.svg)](https://microservices.io/)

## 🎯 Overview

QuizApp is a modern, full-stack web application designed to make learning interactive and engaging. Built with cutting-edge technologies, it provides a seamless experience for creating, managing, and taking quizzes. The application features a microservices architecture with a React frontend and Spring Boot backend services.

## 🚀 Features

### 📝 Question Management
- **CRUD Operations**: Create, read, update, and delete questions
- **Category Organization**: Organize questions by categories
- **Difficulty Levels**: Set difficulty levels (Easy, Medium, Hard)
- **Search & Filter**: Advanced filtering by category and difficulty
- **Bulk Operations**: Manage multiple questions efficiently

### 🧩 Quiz Creation & Management
- **Dynamic Quiz Generation**: Create quizzes from question pools
- **Customizable Settings**: Choose number of questions and categories
- **Real-time Preview**: Preview quiz before publishing
- **Multiple Categories**: Support for various subject areas

### 🎮 Interactive Quiz Taking
- **Modern UI**: Sleek, responsive interface
- **Progress Tracking**: Real-time progress indicators
- **Timer Functionality**: Track time spent on quizzes
- **Question Navigation**: Easy navigation between questions
- **Auto-save**: Automatic saving of answers

### 📊 Results & Analytics
- **Detailed Scoring**: Comprehensive score breakdown
- **Performance Analysis**: Visual analytics and insights
- **Grade Calculation**: Automatic grade assignment
- **Progress Tracking**: Monitor learning progress over time
- **Export Options**: Download results in various formats

### 🎨 User Experience
- **Responsive Design**: Works on all devices
- **Modern Animations**: Smooth transitions and micro-interactions
- **Dark/Light Themes**: Multiple theme options
- **Accessibility**: WCAG compliant design
- **Intuitive Navigation**: User-friendly interface

## 🏗️ Architecture

### System Overview
```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   React Frontend │    │   API Gateway    │    │ Service Registry│
│                 │◄──►│   (Port 8765)    │◄──►│  (Port 8761)    │
│                 │    │                  │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                                │
                       ┌────────┴────────┐
                       │                 │
              ┌────────▼────────┐ ┌──────▼──────┐
              │ Question Service│ │ Quiz Service│
              │   (Port 8080)   │ │ (Port 8090) │
              │                 │ │             │
              └─────────────────┘ └─────────────┘
                       │                 │
                       ▼                 ▼
              ┌─────────────────────────────────┐
              │       PostgreSQL Database       │
              └─────────────────────────────────┘
```

### Backend Services

#### 🎯 Service Registry (Port 8761)
- **Technology**: Spring Cloud Netflix Eureka
- **Purpose**: Service discovery and registration
- **Features**: Health monitoring, load balancing

#### 🚪 API Gateway (Port 8765)
- **Technology**: Spring Cloud Gateway
- **Purpose**: Single entry point for all client requests
- **Features**: Routing, load balancing, security

#### ❓ Question Service (Port 8080)
- **Technology**: Spring Boot + JPA
- **Database**: PostgreSQL
- **Features**:
  - Question CRUD operations
  - Category management
  - Search and filtering
  - Question generation for quizzes

#### 🧩 Quiz Service (Port 8090)
- **Technology**: Spring Boot + JPA
- **Database**: PostgreSQL
- **Features**:
  - Quiz creation and management
  - Score calculation
  - Result tracking
  - Integration with Question Service

### Frontend Architecture

#### 📱 React Application
- **Technology**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: React Hooks
- **Routing**: React Router v6

## 🛠️ Technology Stack

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18.2.0 | UI Framework |
| TypeScript | ^4.9.5 | Type Safety |
| Tailwind CSS | ^3.3.0 | Styling |
| Framer Motion | ^10.12.4 | Animations |
| React Router | ^6.8.0 | Routing |
| Axios | ^1.6.0 | HTTP Client |
| React Icons | ^4.8.0 | Icon Library |
| React Toastify | ^9.1.2 | Notifications |

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| Spring Boot | 3.5.4 | Framework |
| Spring Cloud | 2025.0.0 | Microservices |
| Spring Data JPA | - | Data Access |
| Netflix Eureka | - | Service Discovery |
| PostgreSQL | - | Database |
| Lombok | - | Code Generation |

## 📦 Installation & Setup

### Prerequisites
- **Node.js** 18+ and npm
- **Java** 21+
- **Maven** 3.8+
- **PostgreSQL** 13+

### Backend Setup

#### 1. Database Setup
```sql
-- Create databases
CREATE DATABASE questionservice_db;
CREATE DATABASE quizservice_db;

-- Create users (optional)
CREATE USER quizapp_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE questionservice_db TO quizapp_user;
GRANT ALL PRIVILEGES ON DATABASE quizservice_db TO quizapp_user;
```

#### 2. Configure Application Properties
Update the database configurations in each service:

**Question Service** (`questionService/questionService/src/main/resources/application.properties`):
```properties
spring.application.name=questionService
server.port=8080

# Database Configuration
spring.datasource.url=jdbc:postgresql://localhost:5432/questionservice_db
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

# Eureka Configuration
eureka.client.service-url.defaultZone=http://localhost:8761/eureka
```

**Quiz Service** (`quizService/quizService/src/main/resources/application.properties`):
```properties
spring.application.name=quizService
server.port=8090

# Database Configuration
spring.datasource.url=jdbc:postgresql://localhost:5432/quizservice_db
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

# Eureka Configuration
eureka.client.service-url.defaultZone=http://localhost:8761/eureka

# Question Service URL
question.service.url=http://localhost:8080
```

#### 3. Start Backend Services

**Start in this order:**

1. **Service Registry**:
```bash
cd serviceRegistry/serviceRegistry
./mvnw spring-boot:run
```

2. **Question Service**:
```bash
cd questionService/questionService
./mvnw spring-boot:run
```

3. **Quiz Service**:
```bash
cd quizService/quizService
./mvnw spring-boot:run
```

4. **API Gateway**:
```bash
cd apiGateway/apiGateway
./mvnw spring-boot:run
```

### Frontend Setup

#### 1. Install Dependencies
```bash
cd frontend
npm install
```

#### 2. Environment Configuration
Create a `.env` file in the frontend directory:
```env
REACT_APP_API_URL=http://localhost:8765
```

#### 3. Start Frontend
```bash
npm start
```

The application will be available at `http://localhost:3000`

## 🔧 Development

### Adding New Questions
1. Navigate to the **Questions** page
2. Click **"Add Question"**
3. Fill in the form with:
   - Question title
   - Category
   - Four multiple-choice options
   - Correct answer
   - Difficulty level
4. Click **"Add Question"** to save

### Creating a Quiz
1. Navigate to **"Create Quiz"**
2. Enter a quiz title
3. Select a category
4. Choose the number of questions
5. Click **"Create Quiz"**

### Taking a Quiz
1. Navigate to a quiz (after creation, you'll get a quiz ID)
2. Go to `/quiz/take/{quiz-id}`
3. Answer questions using the interactive interface
4. Submit when complete to see results

## 📋 API Documentation

### Question Service Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/question/allQuestions` | Get all questions |
| GET | `/question/category/{category}` | Get questions by category |
| POST | `/question/add-question` | Add a new question |
| DELETE | `/question/remove/{id}` | Delete a question |
| GET | `/question/generate` | Generate question IDs for quiz |
| POST | `/question/getQuestions` | Get questions by IDs |
| POST | `/question/getScore` | Calculate score |

### Quiz Service Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/quiz/create` | Create a new quiz |
| GET | `/quiz/get/{id}` | Get quiz questions |
| POST | `/quiz/submit/{id}` | Submit quiz answers |

### API Gateway Routes

All requests are routed through the API Gateway at `http://localhost:8765`:

- `/questionservice/**` → Question Service
- `/quizservice/**` → Quiz Service

## 🧪 Testing

### Backend Testing
```bash
# Run tests for all services
cd questionService/questionService && ./mvnw test
cd quizService/quizService && ./mvnw test
cd apiGateway/apiGateway && ./mvnw test
cd serviceRegistry/serviceRegistry && ./mvnw test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🚀 Deployment

### Docker Deployment (Recommended)

1. **Create Docker Compose file** (`docker-compose.yml`):
```yaml
version: '3.8'
services:
  postgres:
    image: postgres:13
    environment:
      POSTGRES_DB: quizapp
      POSTGRES_USER: quizapp
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  service-registry:
    build: ./serviceRegistry/serviceRegistry
    ports:
      - "8761:8761"
    
  question-service:
    build: ./questionService/questionService
    ports:
      - "8080:8080"
    depends_on:
      - postgres
      - service-registry
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/quizapp
      SPRING_DATASOURCE_USERNAME: quizapp
      SPRING_DATASOURCE_PASSWORD: password
      EUREKA_CLIENT_SERVICE_URL_DEFAULTZONE: http://service-registry:8761/eureka

  quiz-service:
    build: ./quizService/quizService
    ports:
      - "8090:8090"
    depends_on:
      - postgres
      - service-registry
      - question-service
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/quizapp
      SPRING_DATASOURCE_USERNAME: quizapp
      SPRING_DATASOURCE_PASSWORD: password
      EUREKA_CLIENT_SERVICE_URL_DEFAULTZONE: http://service-registry:8761/eureka

  api-gateway:
    build: ./apiGateway/apiGateway
    ports:
      - "8765:8765"
    depends_on:
      - service-registry
      - question-service
      - quiz-service
    environment:
      EUREKA_CLIENT_SERVICE_URL_DEFAULTZONE: http://service-registry:8761/eureka

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - api-gateway
    environment:
      REACT_APP_API_URL: http://localhost:8765

volumes:
  postgres_data:
```

2. **Run with Docker Compose**:
```bash
docker-compose up -d
```

### Manual Deployment

1. **Build all services**:
```bash
# Backend services
cd questionService/questionService && ./mvnw clean package
cd quizService/quizService && ./mvnw clean package
cd apiGateway/apiGateway && ./mvnw clean package
cd serviceRegistry/serviceRegistry && ./mvnw clean package

# Frontend
cd frontend && npm run build
```

2. **Deploy JAR files** to your server
3. **Configure database** connections
4. **Start services** in the correct order

## 📁 Project Structure

```
QuizApp/
├── README.md
├── frontend/                   # React Frontend Application
│   ├── public/
│   ├── src/
│   │   ├── components/        # Reusable React components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API service functions
│   │   ├── App.js           # Main App component
│   │   └── index.js         # Entry point
│   ├── package.json
│   └── tailwind.config.js
├── apiGateway/                # API Gateway Service
│   └── apiGateway/
│       ├── src/main/java/
│       └── pom.xml
├── questionService/           # Question Management Service
│   └── questionService/
│       ├── src/main/java/
│       │   └── com/tony/questionService/
│       │       ├── controllers/
│       │       ├── entity/
│       │       └── service/
│       └── pom.xml
├── quizService/              # Quiz Management Service
│   └── quizService/
│       ├── src/main/java/
│       │   └── com/tony/quizService/
│       │       ├── controllers/
│       │       ├── entity/
│       │       ├── dto/
│       │       └── service/
│       └── pom.xml
└── serviceRegistry/          # Eureka Service Registry
    └── serviceRegistry/
        ├── src/main/java/
        └── pom.xml
```

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines

- Follow the existing code style
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting

## 🐛 Troubleshooting

### Common Issues

1. **Service Discovery Issues**:
   - Ensure Service Registry is running first
   - Check Eureka dashboard at `http://localhost:8761`

2. **Database Connection Issues**:
   - Verify PostgreSQL is running
   - Check database credentials
   - Ensure databases exist

3. **CORS Issues**:
   - Frontend proxy is configured in `package.json`
   - API Gateway handles CORS headers

4. **Port Conflicts**:
   - Check if ports 8761, 8765, 8080, 8090, 3000 are available
   - Modify port configurations if needed

### Logs & Debugging

- **Backend logs**: Check console output of each service
- **Frontend logs**: Check browser console
- **Service Registry**: Visit `http://localhost:8761` for service status

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Spring Boot** team for the excellent framework
- **React** team for the amazing frontend library
- **Tailwind CSS** for the utility-first CSS framework
- **Framer Motion** for smooth animations
- **PostgreSQL** for the robust database system

## 📞 Support

For support, please:
1. Check the troubleshooting section
2. Search existing issues
3. Create a new issue with detailed information

---

**Built with ❤️ using modern web technologies**

*Happy Learning! 🎓*
