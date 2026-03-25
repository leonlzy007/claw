@echo off
set CLAUDE_CODE_GIT_BASH_PATH=D:\Git\usr\bin\bash.exe
set PATH=D:\Git\usr\bin;%PATH%
if not "%ANTHROPIC_API_KEY%"=="" set ANTHROPIC_API_KEY=%1
"C:\Program Files\nodejs\node.exe" "C:\Users\Administrator\AppData\Roaming\npm\node_modules\@anthropic-ai\claude-code\cli.js" %*
