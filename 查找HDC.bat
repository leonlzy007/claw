@echo off
chcp 65001 >nul
echo ========================================
echo     查找 HDC 工具
echo ========================================
echo.

echo [信息] 正在搜索 hdc.exe...
echo.

REM 搜索常见位置
set "FOUND=0"

echo 检查: C:\Users\Administrator\AppData\Local\Huawei\Sdk\hmscore\3.1.0
if exist "C:\Users\Administrator\AppData\Local\Huawei\Sdk\hmscore\3.1.0\hdc.exe" (
    set "HDC_PATH=C:\Users\Administrator\AppData\Local\Huawei\Sdk\hmscore\3.1.0"
    set "FOUND=1"
)

echo 检查: C:\Users\Administrator\AppData\Local\Huawei\Sdk\toolchains\hdc
if exist "C:\Users\Administrator\AppData\Local\Huawei\Sdk\toolchains\hdc\hdc.exe" (
    set "HDC_PATH=C:\Users\Administrator\AppData\Local\Huawei\Sdk\toolchains\hdc"
    set "FOUND=1"
)

echo 检查: C:\Users\Administrator\Huawei\Sdk\toolchains\hdc
if exist "C:\Users\Administrator\Huawei\Sdk\toolchains\hdc\hdc.exe" (
    set "HDC_PATH=C:\Users\Administrator\Huawei\Sdk\toolchains\hdc"
    set "FOUND=1"
)

echo 检查: D:\HarmonyOS SDK\20\toolchains
if exist "D:\HarmonyOS SDK\20\toolchains\hdc.exe" (
    set "HDC_PATH=D:\HarmonyOS SDK\20\toolchains"
    set "FOUND=1"
)

echo 检查: D:\HarmonyOS SDK\11\toolchains
if exist "D:\HarmonyOS SDK\11\toolchains\hdc.exe" (
    set "HDC_PATH=D:\HarmonyOS SDK\11\toolchains"
    set "FOUND=1"
)

echo.
if "%FOUND%"=="1" (
    echo [成功] 找到 HDC 工具！
    echo 路径: %HDC_PATH%
    echo.
    echo 启动 Open-AutoGLM:
    echo cd c:\Users\Administrator\CodeBuddy\Claw ^&^& set PATH=%HDC_PATH%^;%%PATH%% ^&^& cd Open-AutoGLM ^&^& python main.py --device-type hdc --base-url https://open.bigmodel.cn/api/paas/v4 --model "autoglm-phone" --apikey 17717718cccf44cca9e6050d923635da.dk0CEyQ84Lrcg73N
    echo.
) else (
    echo [错误] 未找到 hdc.exe
    echo.
    echo 请在 DevEco Studio 中查找 SDK 位置：
    echo Settings → Appearance & Behavior → System Settings → HarmonyOS SDK
    echo.
    echo 或者手动搜索 hdc.exe 文件
)

echo.
pause
