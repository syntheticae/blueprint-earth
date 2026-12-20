@echo off
setlocal
cd /d "%~dp0"
title Blueprint Earth — Sync ^& Remote Neon XHigh Launcher

:menu
cls
echo ================================================================
echo   BLUEPRINT EARTH  //  2-REPO VPS RELAY ^& REMOTE LAUNCHER
echo ================================================================
echo   [1] Sync VPS Parked Episodes -^> Final\ + Auto-Sync Sheets (--clean-vps)
echo   [2] Refresh Queue ^& Check Smart Queue Cap + VPS Disk Status
echo   [3] Generate ^& Copy Next-Episode Remote (Neon XHigh) Prompt
echo   [4] Run Public-Repo Zero-Leak Preflight Audit
echo   [5] Exit
echo ================================================================
set /p choice="Choose [1-5]: "

if "%choice%"=="1" goto sync_clean
if "%choice%"=="2" goto refresh_queue
if "%choice%"=="3" goto prompt_next
if "%choice%"=="4" goto preflight
if "%choice%"=="5" goto end
goto menu

:sync_clean
echo.
node scripts\sync-to-laptop.js --clean-vps
echo.
pause
goto menu

:refresh_queue
echo.
node scripts\sync-to-laptop.js --refresh-queue --dry-run
echo.
pause
goto menu

:prompt_next
echo.
node scripts\next-remote-prompt.js --copy
echo.
pause
goto menu

:preflight
echo.
node scripts\preflight-public-repo.js
echo.
pause
goto menu

:end
endlocal
