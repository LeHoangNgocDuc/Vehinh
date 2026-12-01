@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Vui lòng cài Node.js 24.x, sau đó mở lại tệp này.
  pause
  exit /b 1
)
echo Smart Hình Học - mở http://localhost:5173 khi hiện thông báo sẵn sàng.
echo Để dừng, nhấn Ctrl+C trong cửa sổ này.
call npm run dev
pause
