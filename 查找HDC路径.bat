@echo off
chcp 65001 >nul
echo ========================================
echo     查找 HDC 路径
echo ========================================
echo.

echo [信息] 正在搜索 hdc.exe...
echo.

REM 检查之前知道的可能路径
if exist "D:\HarmonyOS SDK\11\toolchains\hdc.exe" (
    echo [找到] D:\HarmonyOS SDK\11\toolchains\hdc.exe
    "D:\HarmonyOS SDK\11\toolchains\hdc.exe" version
    goto :found
)

if exist "D:\HarmonyOS SDK\20\toolchains\hdc.exe" (
    echo [找到] D:\HarmonyOS SDK\20\toolchains\hdc.exe
    "D:\HarmonyOS SDK\20\toolchains\hdc.exe" version
    goto :found
)

if exist "C:\Program Files\Huawei\Sdk\toolchains\hdc\hdc.exe" (
    echo [找到] C:\Program Files\Huawei\Sdk\toolchains\hdc\hdc.exe
    "C:\Program Files\Huawei\Sdk\toolchains\hdc\hdc.exe" version
    goto :found
)

if exist "C:\Users\Administrator\Huawei\Sdk\toolchains\hdc\hdc.exe" (
    echo [找到] C:\Users\Administrator\Huawei\Sdk\toolchains\hdc\hdc.exe
    "C:\Users\Administrator\Huawei\Sdk\toolchains\hdc\hdc.exe" version
    goto :found
)

echo [未找到] 在常见路径中未找到 hdc.exe
echo.
echo 请手动查找：
echo 1. 打开 DevEco Studio
echo 2. Settings → Appearance & Behavior → System Settings → HarmonyOS SDK
echo 3. 查看 SDK Location 路径
echo 4. 在该路径下找到 toolchains\hdc\hdc.exe
echo.
goto :end

:found
echo.
echo [成功] HDC 工具正常！
echo.
echo 现在可以运行: start_autoglm_v2.bat

:end
pause
