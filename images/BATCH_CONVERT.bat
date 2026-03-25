@echo off
chcp 65001 > nul
echo ========================================
echo SVG转PNG图标转换脚本
echo ========================================
echo.

REM 检查Python是否安装
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未检测到Python,请先安装Python
    echo 下载地址: https://www.python.org/downloads/
    pause
    exit /b 1
)

echo 检测到Python环境
python --version
echo.

REM 检查pip是否可用
pip --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: pip不可用,请检查Python安装
    pause
    exit /b 1
)

echo 开始安装依赖包...
pip install cairosvg Pillow -i https://pypi.tuna.tsinghua.edu.cn/simple
echo.

echo 开始转换图标...
python convert_svg_to_png.py
echo.

pause
