@echo off
chcp 65001 >nul
echo ========================================
echo     DevEco Studio HDC 查找工具
echo ========================================
echo.

echo 请告诉我 DevEco Studio 的安装路径。
echo.
echo 常见安装位置：
echo 1. C:\Program Files\Huawei\DevEco Studio
echo 2. D:\Program Files\Huawei\DevEco Studio
echo 3. D:\DevEco Studio
echo 4. E:\DevEco Studio
echo.

set /p DEV_PATH="请输入 DevEco Studio 安装路径（或按回车跳过）: "

if "%DEV_PATH%"=="" goto :manual

set "HDC_FULL_PATH=%DEV_PATH%\tools\hdc\hdc.exe"

if exist "%HDC_FULL_PATH%" (
    echo.
    echo [成功] 找到 HDC 工具！
    echo 路径: %DEV_PATH%\tools\hdc
    echo.
    echo 正在添加到环境变量...
    for /f "delims=" %%i in ('cd') do set "CURRENT_DIR=%%i"
    setx PATH "%PATH%;%DEV_PATH%\tools\hdc"
    echo.
    echo ========================================
    echo 配置成功！
    echo.
    echo 下一步：
    echo 1. 关闭当前命令行窗口
    echo 2. 重新打开命令行窗口
    echo 3. 运行: hdc version
    echo 4. 运行: check_hdc_device.bat
    echo 5. 运行: start_autoglm_harmonyos.bat
    echo ========================================
    goto :end
) else (
    echo.
    echo [错误] 在指定路径未找到 HDC 工具
    echo 请检查路径是否正确
    goto :manual
)

:manual
echo.
echo ========================================
echo 手动配置指南
echo ========================================
echo.
echo 1. 打开 DevEco Studio
echo 2. 点击 File → Settings（或 Configure → Settings）
echo 3. 搜索 "HDC" 或 "SDK Location"
echo 4. 查看 SDK 路径
echo 5. 在 SDK 路径下找到: toolchains\hdc\
echo.
echo 或者：
echo.
echo 1. 打开 DevEco Studio 安装目录
echo 2. 进入: tools\hdc\
echo 3. 应该能找到 hdc.exe
echo.
echo 找到后，添加到环境变量：
echo 右键"此电脑" → 属性 → 高级系统设置 → 环境变量
echo 系统变量 → Path → 编辑 → 新建 → 添加 hdc.exe 所在目录
echo.

:end
pause
