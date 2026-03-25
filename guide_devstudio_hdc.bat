@echo off
chcp 65001 >nul
echo ========================================
echo     使用 DevEco Studio 配置 HDC
echo ========================================
echo.

echo DevEco Studio 安装后，HDC 工具已包含在 SDK 中。
echo.
echo 请按照以下步骤操作：
echo.

echo 【步骤 1】找到 HDC 工具路径
echo.
echo 方法一：通过 DevEco Studio 查看
echo   1. 打开 DevEco Studio
echo   2. 点击 File → Settings（或 Configure → Settings）
echo   3. 导航到: Appearance & Behavior → System Settings → HarmonyOS SDK
echo   4. 查看 SDK Location 路径
echo   5. SDK 路径下应该有: toolchains\hdc\hdc.exe
echo.
echo 方法二：直接搜索
echo   1. 按 Win 键，搜索 "hdc.exe"
echo   2. 右键 → 打开文件位置
echo   3. 复制该路径
echo.

echo 【步骤 2】配置环境变量
echo.
echo 1. 右键"此电脑" → 属性 → 高级系统设置 → 环境变量
echo 2. 在"系统变量"中找到 Path → 点击"编辑"
echo 3. 点击"新建"
echo 4. 粘贴 hdc.exe 所在目录的路径
echo    （例如：C:\Users\你的用户名\Huawei\Sdk\toolchains\hdc）
echo 5. 点击"确定"保存所有设置
echo.

echo 【步骤 3】验证安装
echo.
echo 重要：关闭所有命令行窗口，重新打开！
echo.
echo 在新的命令行窗口中运行：
echo   hdc version
echo.
echo 如果显示版本号，说明配置成功！
echo.

echo 【步骤 4】连接手机
echo.
echo 1. 手机开启开发者模式和 USB 调试
echo 2. 用 USB 线连接手机和电脑
echo 3. 运行: hdc list targets
echo 4. 如果看到设备序列号，说明连接成功
echo.

echo 【步骤 5】启动 Open-AutoGLM
echo.
echo 运行:
echo   cd c:\Users\Administrator\CodeBuddy\Claw
echo   start_autoglm_harmonyos.bat
echo.

echo ========================================
echo.
echo 按任意键打开 DevEco Studio Settings 页面提示...
pause >nul

echo.
echo 提示：如果已找到 hdc.exe 路径，请运行以下命令添加到环境变量：
echo.
echo   setx PATH "%%PATH%%;你的hdc路径"
echo.
echo 例如：
echo   setx PATH "%%PATH%%;C:\Users\Administrator\Huawei\Sdk\toolchains\hdc"
echo.
pause
