# PC肌训练小程序

一款专业的PC肌训练助手小程序,帮助用户科学地进行PC肌训练。

## 功能特点

### 🏠 首页
- 今日训练数据展示(时长、次数)
- 快速开始训练(3种难度级别)
- 训练指南(基础知识)
- 训练统计总览

### 💪 训练功能
- 多种训练计划(初级/中级/高级)
- 精确的计时器(收缩/休息)
- 暂停/继续/跳过功能
- 实时训练提示
- 自动保存训练记录

### 📊 训练记录
- 训练日历可视化
- 详细的记录列表
- 支持按时间筛选(全部/本周/本月)
- 记录详情查看
- 数据删除功能

### 🏆 个人中心
- 用户信息展示
- 成就系统(4种成就)
- 功能导航
- 分享功能

### ⚙️ 设置功能
- 训练提醒设置
- 自定义训练参数
- 音效和震动设置
- 数据导出/清空
- 隐私政策和用户协议

## 项目结构

```
Claw/
├── app.js                    # 小程序主文件
├── app.json                  # 小程序配置
├── app.wxss                  # 全局样式
├── project.config.json       # 项目配置
├── sitemap.json              # 站点地图
├── pages/
│   ├── index/                # 首页
│   │   ├── index.wxml
│   │   ├── index.wxss
│   │   ├── index.js
│   │   └── index.json
│   ├── training/             # 训练页面
│   │   ├── training.wxml
│   │   ├── training.wxss
│   │   ├── training.js
│   │   └── training.json
│   ├── history/              # 训练记录
│   │   ├── history.wxml
│   │   ├── history.wxss
│   │   ├── history.js
│   │   └── history.json
│   ├── records/              # 全部记录
│   │   ├── records.wxml
│   │   ├── records.wxss
│   │   ├── records.js
│   │   └── records.json
│   ├── mine/                 # 个人中心
│   │   ├── mine.wxml
│   │   ├── mine.wxss
│   │   ├── mine.js
│   │   └── mine.json
│   └── settings/             # 设置
│       ├── settings.wxml
│       ├── settings.wxss
│       ├── settings.js
│       └── settings.json
└── images/                   # 图片资源(需自行准备)
```

## 使用说明

### 1. 前置准备
- 安装[微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
- 注册[微信小程序账号](https://mp.weixin.qq.com/)
- 准备小程序AppID

### 2. 项目配置
1. 打开微信开发者工具
2. 导入项目,选择 `Claw` 目录
3. 在 `project.config.json` 中填入你的AppID
4. 如需使用云开发,配置环境ID

### 3. 图片资源
需要在 `images/` 目录下准备以下图片:
- `home.png`, `home-active.png` - 首页图标
- `training.png`, `training-active.png` - 训练图标
- `record.png`, `record-active.png` - 记录图标
- `mine.png`, `mine-active.png` - 我的图标
- `default-avatar.png` - 默认头像
- `training-1.png`, `training-2.png`, `training-3.png` - 训练项目图标
- `share.jpg` - 分享图片

### 4. 训练计划说明

#### 基础训练(初级)
- 时长: 5分钟
- 组数: 5组
- 收缩时间: 5秒
- 休息时间: 10秒

#### 进阶训练(中级)
- 时长: 10分钟
- 组数: 10组
- 收缩时间: 5秒
- 休息时间: 10秒

#### 高级训练(高级)
- 时长: 15分钟
- 组数: 15组
- 收缩时间: 8秒
- 休息时间: 12秒

### 5. 成就系统
- 🌱 **初出茅庐**: 完成第一次训练
- 🔥 **坚持不懈**: 连续训练7天
- 💪 **训练达人**: 累计训练30天
- 🏆 **持之以恒**: 累计训练100次

## 开发说明

### 数据存储
使用微信小程序的本地存储 `wx.setStorageSync` 和 `wx.getStorageSync` 存储训练记录和设置:
- `trainingRecords` - 训练记录数组
- `appSettings` - 应用设置对象

### 云开发
项目已预留云开发配置,可在需要时启用:
- 云数据库 - 存储训练记录
- 云函数 - 后端逻辑处理
- 云存储 - 图片文件管理

### 自定义主题
全局主题色为 `#4CAF50`(绿色),可在以下文件中修改:
- `app.wxss` - 全局样式
- 各页面的 `.wxss` 文件

## 注意事项

1. **AppID配置**: 首次使用必须配置正确的AppID
2. **图片资源**: 图标图片需要自行准备或使用默认占位图
3. **云开发**: 云开发功能需要先在微信公众平台开通
4. **数据备份**: 本地存储可能被清除,建议定期导出数据
5. **隐私保护**: 所有数据仅存储在用户设备本地

## 技术栈

- 微信小程序原生框架
- WXML / WXSS / JavaScript
- 微信云开发(可选)
- 本地存储

## 版本历史

### v1.0.0
- 初始版本发布
- 实现基础训练功能
- 添加训练记录统计
- 支持成就系统
- 完善设置功能

## 联系方式

如有问题或建议,欢迎反馈!

---

**健康提醒**: 本应用旨在辅助训练,如有健康问题请咨询专业医师。坚持科学训练,收获健康生活!
