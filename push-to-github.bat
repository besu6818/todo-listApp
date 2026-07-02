@echo off
echo.
echo ========================================
echo   Push React App to GitHub
echo ========================================
echo.

REM Check if git is initialized
if not exist .git (
    echo Initializing Git repository...
    git init
    echo.
)

REM Add all files
echo Adding all files...
git add .
echo.

REM Ask for commit message
set /p commit_msg="Enter commit message: "
echo.

REM Commit changes
echo Committing changes...
git commit -m "%commit_msg%"
echo.

REM Check if remote exists
git remote -v | find "origin" >nul
if errorlevel 1 (
    echo.
    echo ========================================
    echo   Setup GitHub Remote
    echo ========================================
    echo.
    echo Please enter your GitHub repository URL:
    echo Example: https://github.com/username/repo.git
    set /p repo_url="Repository URL: "
    git remote add origin %repo_url%
    git branch -M main
    echo.
)

REM Push to GitHub
echo Pushing to GitHub...
git push -u origin main
echo.

if errorlevel 0 (
    echo ========================================
    echo   SUCCESS! Code pushed to GitHub
    echo ========================================
) else (
    echo.
    echo ========================================
    echo   ERROR: Push failed!
    echo ========================================
    echo.
    echo Try these commands manually:
    echo 1. git pull origin main --allow-unrelated-histories
    echo 2. git push -u origin main
)

echo.
pause
