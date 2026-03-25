@echo off
set CLAUDE_CODE_GIT_BASH_PATH=D:\Git\bin\bash.exe
set PATH=D:\Git\bin;%PATH%
"C:\Program Files\nodejs\node.exe" "C:\Users\Administrator\AppData\Roaming\npm\node_modules\@anthropic-ai\claude-code\cli.js" auth status
