@echo off
setlocal
cd /d "%~dp0"
chcp 65001 >nul
"runtime\node.exe" "dist\server.mjs"
if errorlevel 1 pause
