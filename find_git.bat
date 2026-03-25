@echo off
echo Checking common Git paths...
if exist "C:\Git\bin\git.exe" echo Found at C:\Git\bin\git.exe & "C:\Git\bin\git.exe" --version & goto :end
if exist "C:\Program Files\Git\bin\git.exe" echo Found at C:\Program Files\Git\bin\git.exe & "C:\Program Files\Git\bin\git.exe" --version & goto :end
if exist "C:\Program Files (x86)\Git\bin\git.exe" echo Found at C:\Program Files (x86)\Git\bin\git.exe & "C:\Program Files (x86)\Git\bin\git.exe" --version & goto :end
echo Git not found in common paths
:end
