@echo off
setlocal
cd /d "%~dp0"
chcp 65001 >nul
if exist "private\site.json" goto run
if exist "private\" goto run
mkdir private || exit /b 1
for /f "delims=" %%A in ('whoami.exe') do set "siteuser=%%A"
icacls.exe private /inheritance:r /grant:r "%siteuser%:(OI)(CI)F" "*S-1-5-32-544:(OI)(CI)F" "*S-1-5-18:(OI)(CI)F" || exit /b 1
:run
"runtime\node.exe" "dist\manage.mjs" setup %*
set "rc=%ERRORLEVEL%"
if "%~1"=="" pause
exit /b %rc%
