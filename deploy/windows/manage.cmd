@echo off
setlocal
cd /d "%~dp0"
chcp 65001 >nul
"runtime\node.exe" "dist\manage.mjs" %*
exit /b %ERRORLEVEL%
