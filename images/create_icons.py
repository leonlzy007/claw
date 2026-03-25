#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
使用Pillow直接生成PNG图标
不依赖cairosvg,兼容性更好
"""

from PIL import Image, ImageDraw
import os
import sys
from pathlib import Path

# 设置输出编码为UTF-8
if sys.platform == 'win32':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

def create_circle_icon(size, color, text=None, text_size=None):
    """创建圆形图标"""
    img = Image.new('RGBA', (size, size), (255, 255, 255, 0))
    draw = ImageDraw.Draw(img)

    # 绘制圆形
    radius = size // 2 - 4
    draw.ellipse(
        [(size - radius*2)//2, (size - radius*2)//2,
         (size + radius*2)//2, (size + radius*2)//2],
        fill=color
    )

    # 添加文字
    if text and text_size:
        try:
            from PIL import ImageFont
            font = ImageFont.truetype("msyh.ttc", text_size)
            bbox = draw.textbbox((0, 0), text, font=font)
            text_width = bbox[2] - bbox[0]
            text_height = bbox[3] - bbox[1]
            x = (size - text_width) // 2
            y = (size - text_height) // 2
            draw.text((x, y), text, fill=(255, 255, 255, 255), font=font)
        except:
            pass

    return img

def create_dots_icon(size, color, dot_count=3):
    """创建圆点图标"""
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    radius = size // 10
    spacing = size // (dot_count + 1)

    for i in range(dot_count):
        x = spacing * (i + 1)
        y = size // 2
        draw.ellipse(
            [x - radius, y - radius, x + radius, y + radius],
            fill=color
        )

    return img

def create_bar_icon(size, color):
    """创建柱状图标"""
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # 绘制外框
    padding = 8
    draw.rectangle(
        [padding, padding, size - padding, size - padding],
        outline=color, width=3
    )

    # 绘制柱状图
    bar_width = (size - 2 * padding) // 4 - 4
    bar1_height = size // 2
    bar2_height = size * 3 // 4

    draw.rectangle(
        [padding + 4, size - padding - bar1_height,
         padding + 4 + bar_width, size - padding],
        fill=color
    )
    draw.rectangle(
        [padding + 4 + bar_width + 8, size - padding - bar2_height,
         padding + 4 + bar_width * 2 + 8, size - padding],
        fill=color
    )

    return img

def create_user_icon(size, color):
    """创建用户图标"""
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # 绘制头部圆形
    head_radius = size // 7
    head_center = (size // 2, size // 3)
    draw.ellipse(
        [head_center[0] - head_radius, head_center[1] - head_radius,
         head_center[0] + head_radius, head_center[1] + head_radius],
        fill=color
    )

    # 绘制身体半圆
    body_radius = size // 2.5
    body_center = (size // 2, size * 1.3)
    draw.ellipse(
        [body_center[0] - body_radius, body_center[1] - body_radius,
         body_center[0] + body_radius, body_center[1] + body_radius],
        fill=color
    )

    return img

def create_home_icon(size, color):
    """创建首页图标"""
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # 绘制菱形
    center = size // 2
    points = [
        (center, 8),
        (size - 8, center),
        (center, size - 8),
        (8, center)
    ]
    draw.polygon(points, outline=color, width=3)

    # 绘制内部十字
    draw.line([(center, 20), (center, size - 20)], fill=color, width=3)
    draw.line([(20, center), (size - 20, center)], fill=color, width=3)

    return img

def create_training_icon(size, color):
    """创建训练图标"""
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # 绘制圆形外框
    radius = size // 2 - 6
    center = size // 2
    draw.ellipse(
        [center - radius, center - radius,
         center + radius, center + radius],
        outline=color, width=3
    )

    # 绘制加号
    draw.line([(center, 16), (center, size - 16)], fill=color, width=3)
    draw.line([(16, center), (size - 16, center)], fill=color, width=3)

    return img

def create_avatar(size):
    """创建默认头像"""
    img = Image.new('RGBA', (size, size), (224, 224, 224, 255))
    draw = ImageDraw.Draw(img)

    # 绘制头部
    head_radius = size // 5
    head_center = (size // 2, size // 3)
    draw.ellipse(
        [head_center[0] - head_radius, head_center[1] - head_radius,
         head_center[0] + head_radius, head_center[1] + head_radius],
        fill=(189, 189, 189, 255)
    )

    # 绘制身体
    body_points = [
        (size // 4, size),
        (size // 4, size * 0.65),
        (size // 2, size * 0.65),
        (size // 2, size),
        (size * 0.75, size),
        (size * 0.75, size * 0.65),
        (size // 2, size * 0.65)
    ]
    draw.polygon(body_points, fill=(189, 189, 189, 255))

    return img

def create_share_image(width, height):
    """创建分享图片"""
    img = Image.new('RGB', (width, height), '#4CAF50')
    draw = ImageDraw.Draw(img)

    # 绘制头像圆形
    center_x = width // 2
    head_radius = 60
    draw.ellipse(
        [center_x - head_radius, 80 - head_radius,
         center_x + head_radius, 80 + head_radius],
        fill=(255, 255, 255, 230)
    )

    # 绘制身体
    body_points = [
        (center_x - 100, height - 80),
        (center_x - 100, 180),
        (center_x + 100, 180),
        (center_x + 100, height - 80),
        (center_x, 180)
    ]
    draw.polygon(body_points, fill=(255, 255, 255, 230))

    # 添加文字
    try:
        from PIL import ImageFont
        title_font = ImageFont.truetype("msyh.ttc", 48)
        desc_font = ImageFont.truetype("msyh.ttc", 24)

        draw.text((center_x, 280), "PC肌训练", fill=(255, 255, 255), font=title_font, anchor="mm")
        draw.text((center_x, 340), "健康生活,从坚持开始", fill=(255, 255, 255, 200), font=desc_font, anchor="mm")
    except:
        pass

    return img

def main():
    """主函数"""
    current_dir = Path(__file__).parent

    print("=" * 60)
    print("开始生成PNG图标")
    print("=" * 60)
    print()

    # 灰色
    gray = (153, 153, 153, 255)

    # 绿色主题色
    green = (76, 175, 80, 255)

    # 生成图标
    icons = [
        # 底部导航图标
        ('home.png', lambda s: create_home_icon(s, gray), 81),
        ('home-active.png', lambda s: create_home_icon(s, green), 81),
        ('training.png', lambda s: create_training_icon(s, gray), 81),
        ('training-active.png', lambda s: create_training_icon(s, green), 81),
        ('record.png', lambda s: create_bar_icon(s, gray), 81),
        ('record-active.png', lambda s: create_bar_icon(s, green), 81),
        ('mine.png', lambda s: create_user_icon(s, gray), 81),
        ('mine-active.png', lambda s: create_user_icon(s, green), 81),

        # 训练图标
        ('training-1.png', lambda s: create_circle_icon(s, (76, 175, 80, 255), "新", 30), 100),
        ('training-2.png', lambda s: create_circle_icon(s, (33, 150, 243, 255), "初", 30), 100),
        ('training-3.png', lambda s: create_circle_icon(s, (255, 152, 0, 255), "中", 30), 100),
        ('training-4.png', lambda s: create_circle_icon(s, (233, 30, 99, 255), "高", 30), 100),
        ('training-5.png', lambda s: create_circle_icon(s, (156, 39, 176, 255), "专", 30), 100),

        # 默认头像
        ('default-avatar.png', create_avatar, 200),

        # 分享图
        ('share.jpg', lambda s: create_share_image(400, 400), 400),
    ]

    success_count = 0

    for filename, creator, size in icons:
        try:
            img = creator(size)
            output_path = current_dir / filename

            if filename.endswith('.jpg'):
                img.save(output_path, 'JPEG', quality=95)
            else:
                img.save(output_path, 'PNG')

            print(f"✓ {filename} ({size}x{size})")
            success_count += 1
        except Exception as e:
            print(f"✗ {filename} - 错误: {e}")

    print()
    print("=" * 60)
    print(f"完成! 成功生成 {success_count}/{len(icons)} 个图标")
    print("=" * 60)

if __name__ == '__main__':
    main()
