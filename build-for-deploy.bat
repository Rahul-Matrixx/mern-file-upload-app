@echo off
echo ========================================
echo   FileVault - Cloud Deployment Setup
echo ========================================

echo Building frontend...
cd fullstack-project
call npm run build
if %errorlevel% neq 0 (
    echo Frontend build failed!
    exit /b 1
)
cd ..

echo Copying built frontend to backend...
if exist backend\public rmdir /s /q backend\public
mkdir backend\public
xcopy fullstack-project\build\* backend\public\ /s /e /y

echo Deployment package ready!
echo You can now deploy the 'backend' folder to your cloud platform
echo.
echo Next steps:
echo 1. Set up MongoDB Atlas database
echo 2. Configure Cloudinary account
echo 3. Set environment variables in your cloud platform
echo 4. Deploy the backend folder
echo.
pause