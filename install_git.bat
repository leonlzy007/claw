@echo off
echo 正在下载 Git 安装程序...
echo.
echo 请手动访问以下链接下载并安装 Git：
echo https://git-scm.com/download/win
echo.
echo 安装步骤：
echo 1. 点击 "Windows" 版本下载
echo 2. 运行下载的安装程序
echo 3. 按照默认选项点击 Next 完成安装
echo 4. 安装完成后重新打开此命令行窗口
echo.
echo 或使用以下 PowerShell 命令自动下载安装：
echo.
echo winget install --id Git.Git -e --source winget
echo.
pause
