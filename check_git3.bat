@echo off
if exist "C:\Program Files\Git\bin\git.exe" (
    "C:\Program Files\Git\bin\git.exe" --version
) else (
    if exist "C:\Program Files (x86)\Git\bin\git.exe" (
        "C:\Program Files (x86)\Git\bin\git.exe" --version
    ) else (
        echo Git not found
    )
)
