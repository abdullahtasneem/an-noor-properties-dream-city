@echo off
echo ============================================================
echo   AN NOOR PROPERTIES - DREAM CITY (স্বপ্নের আবাসন)
echo   Dedicated Single-Project Web Platform (HTML/CSS/JS/Tailwind)
echo ============================================================
echo.
echo Starting local web server on http://localhost:3000 ...
echo Opening website in your default browser...
start "" "http://localhost:3000"
node server.js
if %errorlevel% neq 0 (
  echo.
  echo Opening index.html directly in your default browser...
  start "" "index.html"
)
pause