@echo off
REM Attendance Management System - Quick Start Script for Windows
REM Run from project root directory

echo.
echo ================================
echo    ATTENDANCE SYSTEM STARTUP
echo ================================
echo.
echo Starting Backend Server...
start cmd /k "cd backend && npm run dev"
echo.

timeout /t 2

echo Starting Frontend Server...
start cmd /k "cd frontend && npm run dev"
echo.

timeout /t 2

echo.
echo ================================
echo    SYSTEM RUNNING
echo ================================
echo.
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000
echo.
echo Database: backend/attendance_data.json
echo.
echo You can close this window.
echo Use Ctrl+C in the other windows to stop.
echo.

pause
