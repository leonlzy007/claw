@echo off
chcp 65001 >nul
echo ========================================
echo     下载并配置 HDC 工具
echo ========================================
echo.

set HDC_URL=https://repo.huaweicloud.com/harmonyos/os/4.0.0.62/code_windows_hdc.zip
set HDC_DIR=%USERPROFILE%\hdc

echo [信息] 下载 HDC 工具...
powershell -Command "$ProgressPreference = 'SilentlyContinue'; Invoke-WebRequest -Uri '%HDC_URL%' -OutFile 'hdc.zip'"

if not exist hdc.zip (
    echo [错误] 下载失败！请检查网络连接
    pause
    exit /b 1
)

echo [成功] 下载完成
echo.
echo [信息] 解压到 %HDC_DIR%...
powershell -Command "Expand-Archive -Path 'hdc.zip' -DestinationPath '%HDC_DIR%' -Force"

echo [成功] 解压完成
echo.
echo [信息] 添加到系统环境变量...

REM 使用 setx 添加到用户环境变量
for /f "delims=" %%i in ('dir /B /A:D "%HDC_DIR%\*"') do (
    setx PATH "%PATH%;%HDC_DIR%\%%i"
    goto :found
)

:found
del hdc.zip

echo [成功] HDC 工具安装完成！
echo.
echo ========================================
echo 重要提示：
echo 1. 请关闭当前命令行窗口
echo 2. 重新打开命令行窗口以使环境变量生效
echo 3. 运行 check_hdc_device.bat 检查设备连接
echo ========================================
echo.
pause
