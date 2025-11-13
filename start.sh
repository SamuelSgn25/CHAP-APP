#!/bin/bash

# Start CHAP-APP (Frontend and Backend)

echo "🚀 Starting CHAP-APP..."
echo ""

# Check if node_modules exists in both directories
if [ ! -d "server/node_modules" ]; then
  echo "📦 Installing server dependencies..."
  cd server && npm install && cd ..
fi

if [ ! -d "client/node_modules" ]; then
  echo "📦 Installing client dependencies..."
  cd client && npm install && cd ..
fi

echo ""
echo "✅ Dependencies installed"
echo ""

# Start backend in background
echo "🔧 Starting backend server..."
cd server && npm run dev &
SERVER_PID=$!
cd ..

# Wait a bit for server to start
sleep 2

# Start frontend
echo "🎨 Starting frontend client..."
cd client && npm run dev &
CLIENT_PID=$!
cd ..

echo ""
echo "✨ Both services are running!"
echo ""
echo "Frontend: http://localhost:5173"
echo "Backend:  http://localhost:4000"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Handle Ctrl+C
trap "kill $SERVER_PID $CLIENT_PID 2>/dev/null" EXIT

# Wait for both processes
wait
