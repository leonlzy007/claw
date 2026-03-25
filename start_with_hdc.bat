@echo off
chcp 65001 >nul
set PYTHONIOENCODING=utf-8
set PYTHONUTF8=1

echo ========================================
echo     Open-AutoGLM 启动脚本
echo ========================================
echo.

REM 设置环境变量
set "HDC_DIR=D:\HarmonyOS SDK\20\toolchains"
set "PATH=%HDC_DIR%;%PATH%"

echo [信息] HDC 路径: %HDC_DIR%
echo [信息] API Key: 17717718cccf44cca9e6050d923635da.dk0CEyQ84Lrcg73N
echo.

cd /d "%~dp0Open-AutoGLM"

echo [信息] 检查设备连接...
hdc list targets
if errorlevel 1 (
    echo.
    echo [警告] 未找到鸿蒙设备
    echo 请确保手机已连接并开启 USB 调试
    echo.
    echo 是否继续? (Y/N)
    set /p CONTINUE=
    if /i not "%CONTINUE%"=="Y" exit /b 1
) else (
    echo.
    echo [成功] 已检测到鸿蒙设备
)

echo.
echo ========================================
echo [提示] 输入自然语言指令，例如：
echo   - 打开微信
echo   - 打开淘宝搜索无线耳机
echo   - 打开美团搜索附近的火锅店
echo ========================================
echo.

python main.py --device-type hdc --base-url https://open.bigmodel.cn/api/paas/v4 --model "autoglm-phone" --apikey 17717718cccf44cca9e6050d923635da.dk0CEyQ84Lrcg73N

pause
