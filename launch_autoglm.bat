@echo off
chcp 65001 >nul
set PYTHONIOENCODING=utf-8
set PYTHONUTF8=1

echo ========================================
echo     Open-AutoGLM 启动中...
echo ========================================
echo.

set "HDC_PATH=D:\HarmonyOS SDK\11\toolchains\hdc.exe"
set "API_KEY=17717718cccf44cca9e6050d923635da.dk0CEyQ84Lrcg73N"

echo [信息] 检查设备连接...
"%HDC_PATH%" list targets >nul 2>&1
if errorlevel 1 (
    echo [警告] 未检测到鸿蒙设备
    echo 请确保手机已连接并开启 USB 调试
    echo.
)

cd /d "%~dp0Open-AutoGLM"

echo [信息] 启动 Open-AutoGLM...
echo.

python main.py --device-type hdc --base-url https://open.bigmodel.cn/api/paas/v4 --model "autoglm-phone" --apikey "%API_KEY%"

echo.
pause
