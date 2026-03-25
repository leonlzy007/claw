# HDC 工具安装指南

## 方案一：直接下载安装（推荐）

### 步骤 1：下载 HDC 工具
访问以下链接之一下载：

**华为云镜像站（推荐）：**
```
https://repo.huaweicloud.com/harmonyos/os/4.0.0.62/code_windows_hdc.zip
```

**或访问华为开发者官网：**
```
https://developer.huawei.com/consumer/cn/download/
搜索 "HDC Tool" 下载
```

### 步骤 2：解压
将下载的 `code_windows_hdc.zip` 解压到目录：
```
C:\Users\Administrator\hdc\
```

### 步骤 3：配置环境变量
1. 右键"此电脑" → 属性 → 高级系统设置 → 环境变量
2. 在"系统变量"中找到 `Path` → 点击"编辑"
3. 点击"新建"，添加以下路径（根据实际解压路径调整）：
   ```
   C:\Users\Administrator\hdc\toolchains\
   ```
4. 点击"确定"保存所有设置

### 步骤 4：验证安装
**重要：关闭所有命令行窗口，重新打开**

在新的命令行窗口中执行：
```bash
hdc version
```

如果显示版本号，说明安装成功！

---

## 方案二：使用 DevEco Studio（开发用户）

如果你计划进行鸿蒙应用开发，建议安装 DevEco Studio：

1. 下载 DevEco Studio：
   ```
   https://developer.huawei.com/consumer/cn/deveco-studio/
   ```

2. 安装 DevEco Studio（选择完整安装）

3. HDC 工具会自动安装到：
   ```
   C:\Program Files\Huawei\DevEco Studio\tools\hdc\
   ```

4. 将该目录添加到系统环境变量 PATH

---

## 方案三：从应用商店获取

1. 打开华为应用市场
2. 搜索"华为手机助手"
3. 安装后，HDC 工具会随应用安装到电脑

---

## 常见问题

### 1. 运行 `hdc version` 提示命令不存在
**原因：** 环境变量未生效

**解决方法：**
- 关闭所有命令行窗口
- 重新打开命令行窗口
- 如果还不行，重启电脑

### 2. 找不到 hdc.exe 文件
**原因：** 解压路径不对或目录结构错误

**解决方法：**
- 确认解压后的目录结构类似：
  ```
  hdc\
  └── toolchains\
      └── hdc\
          └── hdc.exe
  ```
- 环境变量应添加到 `toolchains\` 目录

### 3. 下载速度慢或失败
**原因：** 网络问题

**解决方法：**
- 使用下载工具（如迅雷）下载
- 换个时间段重试
- 使用 DevEco Studio 方式安装

---

## 安装完成后的下一步

HDC 工具安装完成后：

1. **配置鸿蒙手机：**
   ```
   设置 → 关于手机 → 连续点击"HarmonyOS版本"7次
   设置 → 系统和更新 → 开发人员选项 → 打开 USB 调试
   ```

2. **连接手机并验证：**
   ```bash
   cd c:\Users\Administrator\CodeBuddy\Claw
   check_hdc_device.bat
   ```

3. **启动 Open-AutoGLM：**
   ```bash
   start_autoglm_harmonyos.bat
   ```

---

## 快速测试命令

```bash
# 查看 HDC 版本
hdc version

# 列出连接的设备
hdc list targets

# 获取设备信息
hdc shell uname -a

# 截屏测试
hdc shell screencap -p /data/screenshot.png
hdc file recv /data/screenshot.png ./screenshot.png
```

---

祝你安装顺利！
