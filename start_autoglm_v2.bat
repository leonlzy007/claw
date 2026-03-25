@echo off
chcp 65001 >nul
set PYTHONIOENCODING=utf-8
set PYTHONUTF8=1

echo ========================================
echo     Open-AutoGLM 鸿蒙系统启动脚本
echo ========================================
echo.

cd /d "%~dp0Open-AutoGLM"

echo [信息] HDC 路径: D:\HarmonyOS SDK\20\toolchains\hdc.exe
echo [信息] API Key: 17717718cccf44cca9e6050d923635da.dk0CEyQ84Lrcg73N
echo.

echo [信息] 检查设备连接...
powershell -Command "& 'D:\HarmonyOS SDK\20\toolchains\hdc.exe' list targets"
if errorlevel 1 (
    echo.
    echo [警告] 未找到鸿蒙设备
    echo.
    echo 请确保：
    echo   1. 手机已通过 USB 连接电脑
    echo   2. 手机已开启开发者模式和 USB 调试
    echo   3. 已在手机上授权电脑调试
    echo.
    echo 按任意键继续启动（可能会失败）...
    pause >nul
) else (
    echo.
    echo [成功] 已检测到鸿蒙设备
    pause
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
