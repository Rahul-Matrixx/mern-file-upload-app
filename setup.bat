@echo off
REM Quick Setup Script for FileVault - MERN Stack Application
REM This script installs dependencies for both backend and frontend

echo ==========================================
echo   FileVault - MERN Setup Script
echo ==========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js is installed
echo.

REM Backend Setup
echo Installing Backend Dependencies...
echo.
cd backend
echo BACKEND: %cd%

if exist .env (
    echo ✓ Backend .env found
) else (
    echo ! Creating .env from template...
    if exist .env.example (
        copy .env.example .env
        echo ✓ Created backend .env - Please edit with your credentials
    )
)

call npm install
if errorlevel 1 (
    echo ✗ Backend npm install failed!
    pause
    exit /b 1
)

echo ✓ Backend dependencies installed
echo.

REM Frontend Setup
cd ..\fullstack-project
echo FRONTEND: %cd%
echo.
echo Installing Frontend Dependencies...
echo.

if exist .env (
    echo ✓ Frontend .env found
) else (
    echo ! Creating .env from template...
    if exist .env.example (
        copy .env.example .env
        echo ✓ Created frontend .env
    )
)

call npm install
if errorlevel 1 (
    echo ✗ Frontend npm install failed!
    pause
    exit /b 1
)

echo ✓ Frontend dependencies installed
echo.

REM Final message
echo ==========================================
echo   Setup Complete!
echo ==========================================
echo.
echo Next Steps:
echo 1. Edit backend\.env with your credentials:
echo    - MONGODB_URI (MongoDB connection)
echo    - CLOUDINARY credentials
echo    - JWT_SECRET
echo.
echo 2. Start MongoDB (if using local)
echo.
echo 3. Start Backend:
echo    cd backend
echo    npm run dev
echo.
echo 4. In another terminal, Start Frontend:
echo    cd fullstack-project
echo    npm start
echo.
echo 5. Open browser at http://localhost:3000
echo.
echo For detailed setup instructions, see SETUP_GUIDE.md
echo.
pause
