@echo off
echo Starting Baba Paridhaan Local Development Environment...

start cmd /k "cd server && npm install && echo Starting Backend... && npm run dev"
start cmd /k "cd client && npm install && echo Starting Frontend... && npm run dev"

echo Servers are starting...
echo Backend will be at http://localhost:5000
echo Frontend will be at http://localhost:3000
echo.
echo Please wait for both windows to initialize.
pause
