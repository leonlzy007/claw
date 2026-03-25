@echo off
chcp 65001 >nul
echo ========================================
echo     检查鸿蒙设备连接
echo ========================================
echo.

set "HDC_PATH=D:\HarmonyOS SDK\11\toolchains\hdc.exe"

echo [信息] HDC 路径: %HDC_PATH%
echo.

echo [信息] HDC 版本:
"%HDC_PATH%" version
echo.

echo [信息] 正在检查鸿蒙设备连接...
echo.

REM 列出所有连接的设备
"%HDC_PATH%" list targets

echo.
if errorlevel 1 (
    echo [错误] 未检测到任何鸿蒙设备！
    echo.
    echo 请按以下步骤操作：
    echo   1. 在手机上：设置 → 关于手机 → 连续点击"HarmonyOS版本"7次
    echo   2. 设置 → 系统和更新 → 开发人员选项
    echo   3. 打开"USB 调试"开关
    echo   4. 用 USB 数据线连接手机和电脑
    echo   5. 在手机上弹出的对话框中点击"允许"和"始终允许"
    echo   6. 重新运行此脚本
) else (
    echo [成功] 检测到鸿蒙设备！
    echo.
    echo 现在可以运行: start_autoglm_harmonyos.bat
)

echo.
pause
