@echo off
echo Creating GitHub repository and pushing code...
echo.
echo Please follow these steps:
echo 1. Go to https://github.com/new
echo 2. Sign in with your GitHub account
echo 3. Name the repository "swapmyskill-project"
echo 4. Make it public
echo 5. Don't initialize with any files
echo 6. Click "Create repository"
echo.
echo After creating the repository, press any key to continue...
pause
echo.
echo Pushing code to GitHub...
"C:\Program Files\Git\bin\git.exe" push -u origin main
echo.
echo Done! Your repository has been uploaded to GitHub.
pause