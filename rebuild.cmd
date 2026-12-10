@echo off
REM Build ulang di Windows; membutuhkan Node.js 18 atau lebih baru.
cd /d "%~dp0"
call npm run rebuild
if errorlevel 1 exit /b %errorlevel%
echo Selesai. Lihat folder dist dan releases.
