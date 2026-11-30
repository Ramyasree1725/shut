@echo off
title CodeArena Launcher
cd /d "%~dp0"

echo ============================================
echo   CodeArena Full-Stack MERN Launcher
echo ============================================
echo.

where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed. Please install Node.js LTS from https://nodejs.org/
    pause
    exit /b 1
)

if not exist "backend\node_modules" (
    echo Installing backend dependencies...
    call npm --prefix backend install
    if errorlevel 1 (
        echo [ERROR] Failed to install backend dependencies.
        pause
        exit /b 1
    )
)

if not exist "judge-service\node_modules" (
    echo Installing judge-service dependencies...
    call npm --prefix judge-service install
    if errorlevel 1 (
        echo [ERROR] Failed to install judge-service dependencies.
        pause
        exit /b 1
    )
)

if not exist "frontend\node_modules" (
    echo Installing frontend dependencies...
    call npm --prefix frontend install
    if errorlevel 1 (
        echo [ERROR] Failed to install frontend dependencies.
        pause
        exit /b 1
    )
)

echo Starting CodeArena Judge Service (port 5001)...
start "CodeArena Judge Service" cmd /k "cd /d "%~dp0judge-service" && npm start"

echo Starting CodeArena Backend API (port 5000)...
echo NOTE: Make sure MongoDB is running on 127.0.0.1:27017 (or set MONGO_URI in backend\.env).
start "CodeArena Backend API" cmd /k "cd /d "%~dp0backend" && npm start"

echo Starting CodeArena Frontend (port 5173)...
start "CodeArena Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"

timeout /t 4 /nobreak >nul
start http://localhost:5173

echo.
echo CodeArena is launching at http://localhost:5173
pause
