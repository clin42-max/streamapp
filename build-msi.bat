@echo off
REM StreamStudio AI - Quick Build Script
REM Double-click this file to build the MSI installer

echo ============================================
echo   StreamStudio AI - MSI Installer Builder
echo ============================================
echo.

REM Check for PowerShell
where pwsh >nul 2>&1
if %ERRORLEVEL% equ 0 (
    pwsh -ExecutionPolicy Bypass -File "%~dp0electron\scripts\build-windows.ps1" %*
) else (
    powershell -ExecutionPolicy Bypass -File "%~dp0electron\scripts\build-windows.ps1" %*
)

echo.
echo Press any key to exit...
pause >nul
