@echo off
echo Searching for git.exe...
where git.exe 2>nul
if exist "C:\Git\bin\git.exe" echo C:\Git\bin\git.exe
if exist "C:\TOOL\Git\bin\git.exe" echo C:\TOOL\Git\bin\git.exe
dir C:\git.exe /s /b 2>nul
