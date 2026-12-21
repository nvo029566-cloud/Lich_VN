@echo off
title Lich Viet & Gia Le - Dung He Thong
echo ===================================================
echo   DANG DUNG LICH VIET & GIA LE (CONG 3000 & 4000)
echo ===================================================
echo.

powershell -NoProfile -Command "foreach ($p in @(3000, 4000)) { Get-NetTCPConnection -LocalPort $p -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -ErrorAction SilentlyContinue; Write-Host ('Da dung tien trinh tren cong ' + $p + ' (PID ' + $_.OwningProcess + ')') } }"

echo.
echo Da dung toan bo server!
pause
