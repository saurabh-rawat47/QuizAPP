#!/bin/bash

# QuizApp Backend Startup Script
# This script starts all backend services in the correct order

echo "🚀 Starting QuizApp Backend Services..."
echo "======================================="

# Function to check if a service is running
check_service() {
    local port=$1
    local service_name=$2
    echo "⏳ Checking if $service_name (port $port) is ready..."
    
    for i in {1..30}; do
        if curl -s "http://localhost:$port/actuator/health" > /dev/null 2>&1; then
            echo "✅ $service_name is ready!"
            return 0
        fi
        sleep 2
    done
    
    echo "❌ $service_name failed to start or is not responding"
    return 1
}

# Start Service Registry first
echo "1️⃣ Starting Service Registry (Eureka Server)..."
cd serviceRegistry/serviceRegistry
./mvnw spring-boot:run > ../../logs/service-registry.log 2>&1 &
SERVICE_REGISTRY_PID=$!
cd ../..

# Wait for Service Registry to be ready
sleep 10
if ! check_service 8761 "Service Registry"; then
    echo "❌ Failed to start Service Registry. Exiting..."
    exit 1
fi

# Start Question Service
echo "2️⃣ Starting Question Service..."
cd questionService/questionService
./mvnw spring-boot:run > ../../logs/question-service.log 2>&1 &
QUESTION_SERVICE_PID=$!
cd ../..

# Wait for Question Service to be ready
sleep 15
if ! check_service 8080 "Question Service"; then
    echo "❌ Failed to start Question Service. Exiting..."
    exit 1
fi

# Start Quiz Service
echo "3️⃣ Starting Quiz Service..."
cd quizService/quizService
./mvnw spring-boot:run > ../../logs/quiz-service.log 2>&1 &
QUIZ_SERVICE_PID=$!
cd ../..

# Wait for Quiz Service to be ready
sleep 15
if ! check_service 8090 "Quiz Service"; then
    echo "❌ Failed to start Quiz Service. Exiting..."
    exit 1
fi

# Start API Gateway
echo "4️⃣ Starting API Gateway..."
cd apiGateway/apiGateway
./mvnw spring-boot:run > ../../logs/api-gateway.log 2>&1 &
API_GATEWAY_PID=$!
cd ../..

# Wait for API Gateway to be ready
sleep 10
if ! check_service 8765 "API Gateway"; then
    echo "❌ Failed to start API Gateway. Exiting..."
    exit 1
fi

echo ""
echo "🎉 All backend services are running successfully!"
echo "======================================="
echo "📋 Service Status:"
echo "   🎯 Service Registry: http://localhost:8761"
echo "   ❓ Question Service: http://localhost:8080"
echo "   🧩 Quiz Service: http://localhost:8090"
echo "   🚪 API Gateway: http://localhost:8765"
echo ""
echo "📁 Logs are available in the ./logs/ directory"
echo ""
echo "💡 Next steps:"
echo "   1. Start the frontend: cd frontend && npm start"
echo "   2. Visit http://localhost:3000 to use the application"
echo ""
echo "🛑 To stop all services, run: ./stop-backend.sh"
echo ""

# Save PIDs to a file for easy cleanup
mkdir -p logs
echo "$SERVICE_REGISTRY_PID" > logs/service-registry.pid
echo "$QUESTION_SERVICE_PID" > logs/question-service.pid
echo "$QUIZ_SERVICE_PID" > logs/quiz-service.pid
echo "$API_GATEWAY_PID" > logs/api-gateway.pid

echo "🏃 Backend services are running in the background..."
echo "📋 Process IDs saved to logs/*.pid files"