@echo off
chcp 65001 >nul
set PYTHONIOENCODING=utf-8
set PYTHONUTF8=1

cd /d "%~dp0Open-AutoGLM"

python main.py --device-type hdc --base-url https://open.bigmodel.cn/api/paas/v4 --model "autoglm-phone" --apikey "17717718cccf44cca9e6050d923635da.dk0CEyQ84Lrcg73N"

pause
