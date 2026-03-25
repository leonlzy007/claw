@echo off
chcp 65001 >nul
echo ========================================
echo     DevEco Studio HDC 路径配置工具
echo ========================================
echo.

echo [信息] 正在搜索 DevEco Studio 安装目录...
echo.

REM 搜索 DevEco Studio 的常见安装位置
set "HDC_FOUND=0"

REM 检查常见安装路径
if exist "C:\Program Files\Huawei\DevEco Studio\tools\hdc\hdc.exe" (
    set "HDC_PATH=C:\Program Files\Huawei\DevEco Studio\tools\hdc"
    set "HDC_FOUND=1"
)

if exist "C:\Program Files (x86)\Huawei\DevEco Studio\tools\hdc\hdc.exe" (
    set "HDC_PATH=C:\Program Files (x86)\Huawei\DevEco Studio\tools\hdc"
    set "HDC_FOUND=1"
)

if exist "D:\Program Files\Huawei\DevEco Studio\tools\hdc\hdc.exe" (
    set "HDC_PATH=D:\Program Files\Huawei\DevEco Studio\tools\hdc"
    set "HDC_FOUND=1"
)

if exist "D:\DevEco Studio\tools\hdc\hdc.exe" (
    set "HDC_PATH=D:\DevEco Studio\tools\hdc"
    set "HDC_FOUND=1"
)

if "%HDC_FOUND%"=="1" (
    echo [成功] 找到 HDC 工具！
    echo 路径: %HDC_PATH%
    echo.
    echo [信息] 正在添加到系统环境变量...
    setx PATH "%PATH%;%HDC_PATH%"
    echo [成功] 环境变量已更新！
    echo.
    echo ========================================
    echo 重要提示：
    echo 1. 请关闭当前命令行窗口
    echo 2. 重新打开命令行窗口
    echo 3. 运行 hdc version 验证安装
    echo ========================================
    goto :end
)

echo [警告] 未自动找到 HDC 工具
echo.
echo 请手动找到 DevEco Studio 的安装目录：
echo.
echo DevEco Studio 通常安装在以下位置之一：
echo   - C:\Program Files\Huawei\DevEco Studio\
echo   - D:\DevEco Studio\
echo   - 或你选择的自定义安装路径
echo.
echo 请在该目录下找到：tools\hdc\hdc.exe
echo.
echo 找到后，手动添加到环境变量：
echo 1. 右键"此电脑" → 属性 → 高级系统设置 → 环境变量
echo 2. 系统变量 → Path → 编辑 → 新建
echo 3. 添加 hdc.exe 所在目录的路径
echo.

:end
pause
