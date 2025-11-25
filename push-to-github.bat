@echo off
echo Pushing SwapMySkill project to GitHub...
echo.

REM Configure Git credential helper
git config --global credential.helper manager-core
echo Configured Git credential helper.

echo.
echo Please enter your GitHub Personal Access Token:
set /p token="Token: "

REM Set remote URL with token
git remote set-url origin https://x-access-token:%token%@github.com/codecenetic-commits/swapmyskill-project.git
echo Updated remote URL with token.

echo.
echo Pushing to GitHub...
git push origin main

if %errorlevel% == 0 (
    echo.
    echo SUCCESS: Project pushed to GitHub!
) else (
    echo.
    echo ERROR: Failed to push to GitHub.
    echo Please check your token and repository permissions.
)

echo.
pause