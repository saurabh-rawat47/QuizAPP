#!/bin/bash

# QuizApp Frontend Startup Script

echo "🎨 Starting QuizApp Frontend..."
echo "==============================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ and try again."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2)
REQUIRED_VERSION="18.0.0"

if ! node -e "process.exit(require('semver').gte('$NODE_VERSION', '$REQUIRED_VERSION'))" 2>/dev/null; then
    echo "⚠️  Node.js version $NODE_VERSION detected. Recommended version: 18+"
fi

# Navigate to frontend directory
cd frontend

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install dependencies"
        exit 1
    fi
fi

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo "⚙️  Creating .env file from template..."
    if [ -f ".env.example" ]; then
        cp .env.example .env
        echo "✅ Created .env file. You may need to modify it for your environment."
    else
        echo "REACT_APP_API_URL=http://localhost:8765" > .env
        echo "✅ Created basic .env file"
    fi
fi

# Check if backend is running
echo "🔍 Checking backend services..."
if curl -s "http://localhost:8765" > /dev/null 2>&1; then
    echo "✅ Backend services are running"
else
    echo "⚠️  Backend services don't seem to be running."
    echo "   Please run ./start-backend.sh first, or check if services are running on different ports."
    echo ""
    read -p "Do you want to continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

echo ""
echo "🚀 Starting React development server..."
echo "🌐 The application will open at: http://localhost:3000"
echo "🛑 Press Ctrl+C to stop the server"
echo ""

# Start the React development server
npm start