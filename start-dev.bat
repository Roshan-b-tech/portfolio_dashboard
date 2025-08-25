@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion

echo 🚀 Starting Portfolio Dashboard Development Environment...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

REM Get Node.js version
for /f "tokens=1,2 delims=." %%a in ('node --version') do set NODE_VERSION=%%a
set NODE_VERSION=!NODE_VERSION:~1!

if !NODE_VERSION! lss 18 (
    echo ❌ Node.js version 18+ is required. Current version: 
    node --version
    pause
    exit /b 1
)

echo ✅ Node.js detected
node --version
echo.

REM Start backend
echo 🔧 Starting Backend Server...
cd backend

REM Check if .env exists, if not create from example
if not exist .env (
    echo 📝 Creating .env file from example...
    copy env.example .env >nul
    echo ⚠️  Please edit backend\.env with your configuration
)

REM Install backend dependencies if needed
if not exist node_modules (
    echo 📦 Installing backend dependencies...
    npm install
)

REM Start backend in new window
echo 🚀 Starting backend on http://localhost:5000
start "Portfolio Backend" cmd /k "npm run dev"

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

REM Start frontend
echo.
echo 🎨 Starting Frontend Server...
cd ..

REM Install frontend dependencies if needed
if not exist node_modules (
    echo 📦 Installing frontend dependencies...
    npm install
)

REM Start frontend in new window
echo 🚀 Starting frontend on http://localhost:3000
start "Portfolio Frontend" cmd /k "npm run dev"

echo.
echo 🎉 Development environment started successfully!
echo.
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend:  http://localhost:5000
echo 📊 Health:   http://localhost:5000/health
echo.
echo Both servers are running in separate windows.
echo Close the windows to stop the servers.
echo.
pause 