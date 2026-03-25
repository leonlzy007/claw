@echo off
set ANTHROPIC_API_KEY=%1
"C:\Program Files\nodejs\node.exe" "C:\Users\Administrator\AppData\Roaming\npm\node_modules\@anthropic-ai\claude-code\cli.js" auth status
