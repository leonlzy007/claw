# 图片资源说明

本目录包含PC肌训练小程序所需的所有图标和图片资源。

## 已生成的图片

### 底部导航图标 (81x81)
- `home.png` - 首页图标(未选中)
- `home-active.png` - 首页图标(选中)
- `training.png` - 训练图标(未选中)
- `training-active.png` - 训练图标(选中)
- `record.png` - 记录图标(未选中)
- `record-active.png` - 记录图标(选中)
- `mine.png` - 我的图标(未选中)
- `mine-active.png` - 我的图标(选中)

### 训练项目图标 (100x100)
- `training-1.png` - 基础训练(初级,绿色,3个点)
- `training-2.png` - 进阶训练(中级,蓝色,4个点)
- `training-3.png` - 高级训练(高级,橙色,5个点)

### 其他图片
- `default-avatar.png` - 默认用户头像 (200x200)
- `share.jpg` - 分享图片 (400x400)

## SVG源文件

所有PNG图片都由对应的SVG文件生成:
- `home.svg`, `home-active.svg`
- `training.svg`, `training-active.svg`
- `record.svg`, `record-active.svg`
- `mine.svg`, `mine-active.svg`
- `training-1.svg`, `training-2.svg`, `training-3.svg`
- `default-avatar.svg`
- `share.svg`

## 生成工具

### create_icons.py
使用Python Pillow库直接生成PNG图片的主脚本。
运行方式:
```bash
python create_icons.py
```

### convert_svg_to_png.py
将SVG转换为PNG的脚本(需要安装cairosvg)。
运行方式:
```bash
python convert_svg_to_png.py
```

### BATCH_CONVERT.bat
Windows批处理脚本,自动安装依赖并转换图标。
运行方式:
```bash
BATCH_CONVERT.bat
```

## 重新生成图片

如果需要修改或重新生成图片:

1. **方式一(推荐)**: 运行create_icons.py
```bash
cd images
python create_icons.py
```

2. **方式二**: 运行批处理文件
```bash
cd images
BATCH_CONVERT.bat
```

3. **方式三**: 手动编辑SVG后转换
```bash
cd images
python convert_svg_to_png.py
```

## 自定义图标

### 修改颜色
编辑 `create_icons.py` 中的颜色值:
- 灰色: `(153, 153, 153, 255)`
- 绿色: `(76, 175, 80, 255)`
- 蓝色: `(33, 150, 243, 255)`
- 橙色: `(255, 152, 0, 255)`

### 修改尺寸
在 `create_icons.py` 的 `icons` 列表中修改每个图标的尺寸参数。

### 添加新图标
在 `create_icons.py` 中创建新的图标生成函数,然后添加到 `icons` 列表中。

## 注意事项

1. 所有图片均为PNG格式(除share.jpg为JPEG),支持透明背景
2. 图标已经过优化,可以直接在微信小程序中使用
3. 建议保留SVG源文件,方便后续修改
4. 如需更复杂的图标设计,可以使用专业的设计工具(如Figma、Illustrator)

## 图标设计说明

### 底部导航图标
- 未选中状态: 灰色描边风格
- 选中状态: 绿色填充风格
- 尺寸: 81x81(微信小程序推荐的tabBar图标尺寸)

### 训练图标
- 使用圆点数量表示难度级别
- 颜色区分难度(绿=初级,蓝=中级,橙=高级)
- 尺寸: 100x100

### 其他图标
- 头像使用简单的用户轮廓设计
- 分享图使用品牌绿色背景

## 依赖安装

```bash
pip install Pillow
# 如果需要SVG转PNG
pip install cairosvg
```

## 许可

所有图标资源均可自由使用和修改。
