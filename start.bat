@echo off
title Lich Viet & Gia Le - Khoi Dong (PC & Dien Thoai)
echo =========================================================
echo   LICH VIET & GIA LE - CHAY DOC LAP TREN PC & DIEN THOAI
echo =========================================================
echo.

echo Khoi dong ung dung doc lap (cong 3000, ho tro mo tren dien thoai qua Wi-Fi)...
start "LichViet & GiaLe App (3000)" /D "d:\Lich\frontend" cmd /k "node serve-app.js"

timeout /t 2 /nobreak >nul
start http://localhost:3000

echo.
echo [PC]        Mo tai: http://localhost:3000
echo [Dien thoai] Xem dia chi IP trong cua so vua mo (VD: http://192.168.1.104:3000)
echo             Mo bang Safari (iPhone) hoac Chrome (Android) va chon "Them vao Man hinh chinh"!
echo.
echo De tat he thong, chay file stop.bat
pause
