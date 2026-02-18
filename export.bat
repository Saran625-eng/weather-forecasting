@echo off
echo Running export script...
powershell -ExecutionPolicy Bypass -File "%~dp0export-project.ps1"
pause
