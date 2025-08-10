#!/bin/bash

# QuizApp Backend Stop Script
# This script stops all backend services

echo "🛑 Stopping QuizApp Backend Services..."
echo "======================================"

# Function to stop a service
stop_service() {
    local pid_file=$1
    local service_name=$2
    
    if [ -f "$pid_file" ]; then
        local pid=$(cat "$pid_file")
        if ps -p $pid > /dev/null; then
            echo "🛑 Stopping $service_name (PID: $pid)..."
            kill $pid
            sleep 3
            
            # Force kill if still running
            if ps -p $pid > /dev/null; then
                echo "⚠️  Force stopping $service_name..."
                kill -9 $pid
            fi
            
            echo "✅ $service_name stopped"
        else
            echo "⚠️  $service_name was not running"
        fi
        rm -f "$pid_file"
    else
        echo "⚠️  No PID file found for $service_name"
    fi
}

# Create logs directory if it doesn't exist
mkdir -p logs

# Stop services in reverse order
stop_service "logs/api-gateway.pid" "API Gateway"
stop_service "logs/quiz-service.pid" "Quiz Service"
stop_service "logs/question-service.pid" "Question Service"
stop_service "logs/service-registry.pid" "Service Registry"

# Also kill any remaining Java processes related to the services
echo "🧹 Cleaning up any remaining processes..."
pkill -f "questionService" 2>/dev/null || true
pkill -f "quizService" 2>/dev/null || true
pkill -f "apiGateway" 2>/dev/null || true
pkill -f "serviceRegistry" 2>/dev/null || true

echo ""
echo "✅ All backend services have been stopped!"
echo "📁 Log files are preserved in the ./logs/ directory"
echo ""