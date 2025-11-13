@echo off
REM Start CHAP-APP (Frontend and Backend)

echo Starting CHAP-APP...
echo.

REM Check if node_modules exists in both directories
if not exist "server\node_modules" (
  echo Installing server dependencies...
  cd server
  call npm install
  cd ..
)

if not exist "client\node_modules" (
  echo Installing client dependencies...
  cd client
  call npm install
  cd ..
)

echo.
echo Dependencies installed
echo.

REM Start backend in background
echo Starting backend server...
start cmd /k "cd server && npm run dev"

REM Wait a bit for server to start
timeout /t 2 /nobreak

REM Start frontend
echo Starting frontend client...
start cmd /k "cd client && npm run dev"

echo.
echo Both services are starting!
echo.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:4000
echo.
