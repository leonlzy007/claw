@echo off
chcp 65001 >nul
echo ========================================
echo     HDC 路径手动添加工具
echo ========================================
echo.

echo 请按照以下步骤找到 hdc.exe：
echo.
echo 1. 打开 DevEco Studio
echo 2. File → Settings → Appearance & Behavior
echo 3. System Settings → HarmonyOS SDK
echo 4. 查看 SDK Location 路径
echo 5. 在该路径下找到: toolchains\hdc\hdc.exe
echo.
echo ========================================
echo.

set /p HDC_DIR="请输入 hdc.exe 所在的目录（不含 hdc.exe）: "

if "%HDC_DIR%"=="" (
    echo [错误] 未输入路径
    pause
    exit /b 1
)

set "HDC_TEST=%HDC_DIR%\hdc.exe"

if not exist "%HDC_TEST%" (
    echo.
    echo [错误] 在该路径未找到 hdc.exe
    echo 请确认路径是否正确
    echo.
    pause
    exit /b 1
)

echo.
echo [成功] 找到 hdc.exe！
echo 路径: %HDC_DIR%\hdc.exe
echo.
echo 正在测试 hdc.exe...
"%HDC_TEST%" version
echo.

if errorlevel 1 (
    echo [警告] hdc.exe 运行失败
) else (
    echo [成功] hdc.exe 运行正常！
)

echo.
echo 正在添加到环境变量...
setx PATH "%PATH%;%HDC_DIR%"

echo.
echo ========================================
echo 配置完成！
echo.
echo 重要提示：
echo 1. 关闭当前命令行窗口
echo 2. 重新打开命令行窗口
echo 3. 运行: hdc version
echo 4. 运行: check_hdc_device.bat
echo 5. 运行: start_autoglm_harmonyos.bat
echo ========================================
echo.

pause
