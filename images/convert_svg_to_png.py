#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
SVG转PNG脚本
将SVG图标转换为PNG格式,适配微信小程序
"""

import os
import sys
from pathlib import Path

# 检查是否安装了cairosvg
try:
    import cairosvg
except ImportError:
    print("正在安装 cairosvg...")
    os.system("pip install cairosvg")
    import cairosvg

# 检查是否安装了Pillow
try:
    from PIL import Image
except ImportError:
    print("正在安装 Pillow...")
    os.system("pip install Pillow")
    from PIL import Image

def convert_svg_to_png(svg_path, png_path, output_size=None):
    """
    将SVG转换为PNG

    Args:
        svg_path: SVG文件路径
        png_path: 输出的PNG文件路径
        output_size: 输出尺寸,如 (81, 81)
    """
    try:
        # 读取SVG并转换为PNG
        with open(svg_path, 'r', encoding='utf-8') as f:
            svg_content = f.read()

        # 设置输出尺寸
        if output_size:
            png_data = cairosvg.svg2png(
                bytestring=svg_content.encode('utf-8'),
                output_width=output_size[0],
                output_height=output_size[1]
            )
        else:
            png_data = cairosvg.svg2png(bytestring=svg_content.encode('utf-8'))

        # 保存PNG文件
        with open(png_path, 'wb') as f:
            f.write(png_data)

        print(f"✓ {svg_path} → {png_path}")
        return True

    except Exception as e:
        print(f"✗ 转换失败: {svg_path}")
        print(f"  错误: {e}")
        return False

def main():
    # 获取当前目录
    current_dir = Path(__file__).parent

    # 定义转换配置
    conversions = [
        # 底部导航图标 (81x81)
        ('home.svg', 'home.png', (81, 81)),
        ('home-active.svg', 'home-active.png', (81, 81)),
        ('training.svg', 'training.png', (81, 81)),
        ('training-active.svg', 'training-active.png', (81, 81)),
        ('record.svg', 'record.png', (81, 81)),
        ('record-active.svg', 'record-active.png', (81, 81)),
        ('mine.svg', 'mine.png', (81, 81)),
        ('mine-active.svg', 'mine-active.png', (81, 81)),

        # 训练项目图标 (100x100)
        ('training-1.svg', 'training-1.png', (100, 100)),
        ('training-2.svg', 'training-2.png', (100, 100)),
        ('training-3.svg', 'training-3.png', (100, 100)),

        # 默认头像 (200x200)
        ('default-avatar.svg', 'default-avatar.png', (200, 200)),

        # 分享图 (400x400)
        ('share.svg', 'share.jpg', (400, 400)),
    ]

    print("=" * 60)
    print("开始转换SVG图标为PNG格式")
    print("=" * 60)
    print()

    success_count = 0
    total_count = len(conversions)

    for svg_name, png_name, size in conversions:
        svg_path = current_dir / svg_name
        png_path = current_dir / png_name

        if svg_path.exists():
            if convert_svg_to_png(svg_path, png_path, size):
                success_count += 1
        else:
            print(f"✗ 文件不存在: {svg_name}")

    print()
    print("=" * 60)
    print(f"转换完成! 成功: {success_count}/{total_count}")
    print("=" * 60)

    if success_count == total_count:
        print()
        print("🎉 所有图标已成功转换!")
        print("✓ 可以在微信开发者工具中使用这些PNG图标了")
    else:
        print()
        print("⚠️  部分图标转换失败,请检查错误信息")

if __name__ == '__main__':
    main()
