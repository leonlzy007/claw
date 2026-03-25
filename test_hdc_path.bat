@echo off
chcp 65001 >nul

REM 请将下面的路径修改为你的 hdc.exe 实际路径
set HDC_PATH=C:\Users\Administrator\Huawei\Sdk\toolchains\hdc

echo 测试路径: %HDC_PATH%\hdc.exe
echo.

if exist "%HDC_PATH%\hdc.exe" (
    echo [找到] hdc.exe
    "%HDC_PATH%\hdc.exe" version
    echo.
    echo 添加到环境变量:
    setx PATH "%PATH%;%HDC_PATH%"
    echo.
    echo 配置完成！请关闭命令行窗口后重新打开
) else (
    echo [未找到] 请修改脚本中的 HDC_PATH 变量为正确的路径
    echo.
    echo 常见路径:
    echo   C:\Users\Administrator\Huawei\Sdk\toolchains\hdc
    echo   C:\Users\Administrator\AppData\Local\Huawei\Sdk\toolchains\hdc
    echo   D:\Huawei\Sdk\toolchains\hdc
)

pause
