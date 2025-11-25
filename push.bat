@echo off
echo Setting remote repository...
git remote set-url origin https://github.com/SwordsoulOfLabrynth/Modular-Nuclearr.git

echo.
echo Staging all changes...
git add -A

echo.
echo Committing changes...
git commit -m "Add terser dependency and deployment configuration"

echo.
echo Pushing to remote repository...
git push -u origin main

echo.
echo Push complete!
pause
