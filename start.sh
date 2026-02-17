#!/bin/bash
# Quick start script for Attendance Management System
# Run this from the project root directory

echo "🚀 Starting Attendance Management System..."
echo ""
echo "Backend Server..."
cd backend
npm install 2>/dev/null
npm run dev &
BACKEND_PID=$!
echo "✅ Backend started (PID: $BACKEND_PID)"
cd ..

echo ""
echo "Frontend Server..."
cd frontend  
npm install 2>/dev/null
npm run dev &
FRONTEND_PID=$!
echo "✅ Frontend started (PID: $FRONTEND_PID)"
cd ..

echo ""
echo "================================"
echo "   ATTENDANCE SYSTEM RUNNING"
echo "================================"
echo ""
echo "🌐 Open in browser:"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:5000"
echo ""
echo "📚 API Documentation: http://localhost:5000/api"
echo ""
echo "💾 Database: backend/attendance_data.json"
echo ""
echo "🛑 To stop: Press Ctrl+C"
echo ""

wait
