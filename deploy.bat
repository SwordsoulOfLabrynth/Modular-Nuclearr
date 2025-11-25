@echo off
echo Installing terser...
call npm install --save-dev terser

echo.
echo Building the project...
call npm run build

if %errorlevel% neq 0 (
    echo Build failed!
    pause
    exit /b 1
)

echo.
echo Build successful! 
echo.
echo Installing Netlify CLI globally...
call npm install -g netlify-cli

echo.
echo Deploying to Netlify...
call netlify deploy --prod --dir=build

echo.
echo Deployment complete! Your site is now live.
pause
