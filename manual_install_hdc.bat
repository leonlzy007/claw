@echo off
chcp 65001 >nul
echo ========================================
echo     HDC 工具手动安装指南
echo ========================================
echo.

echo [方案一] 自动下载安装
echo.
echo 1. 访问华为云镜像站下载：
echo    https://repo.huaweicloud.com/harmonyos/os/4.0.0.62/code_windows_hdc.zip
echo.
echo 2. 或者访问华为开发者官网：
echo    https://developer.huawei.com/consumer/cn/download/
echo    搜索 "HDC Tool" 下载
echo.
echo 3. 将下载的压缩包解压到目录：
echo    C:\Users\Administrator\hdc\
echo.
echo 4. 添加到环境变量：
echo    右键"此电脑" → 属性 → 高级系统设置 → 环境变量
echo    系统变量 → Path → 编辑 → 新建
echo    添加：C:\Users\Administrator\hdc\toolchains\hdc\
echo.
echo 5. 关闭所有命令行窗口，重新打开
echo.

echo [方案二] 使用 DevEco Studio（推荐开发用户）
echo.
echo 1. 下载 DevEco Studio：
echo    https://developer.huawei.com/consumer/cn/deveco-studio/
echo.
echo 2. 安装 DevEco Studio 后，HDC 工具会自动安装
echo.
echo 3. HDC 工具通常位于：
echo    C:\Program Files\Huawei\DevEco Studio\tools\hdc\
echo.
echo 4. 将该目录添加到系统环境变量 PATH
echo.

echo [方案三] 从手机获取（如果你已有鸿蒙手机）
echo.
echo 1. 打开华为应用市场
echo 2. 搜索"华为手机助手"
echo 3. 安装后，HDC 工具会随应用安装到电脑
echo.

echo ========================================
echo 安装完成后，运行以下命令验证：
echo   hdc version
echo ========================================
echo.

echo 按任意键打开华为云下载页面...
pause >nul

start https://repo.huaweicloud.com/harmonyos/os/4.0.0.62/code_windows_hdc.zip

echo.
echo 下载完成后，请按照上述步骤解压和配置环境变量。
pause
