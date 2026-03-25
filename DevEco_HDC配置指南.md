# DevEco Studio HDC 配置指南

由于你已经安装了 DevEco Studio，HDC 工具已经包含在 SDK 中，只需要找到并配置环境变量即可。

---

## 步骤 1：找到 HDC 工具

### 方法一：通过 DevEco Studio 查看（推荐）

1. 打开 DevEco Studio
2. 点击菜单：**File → Settings**（或 **Configure → Settings**）
3. 导航到：**Appearance & Behavior → System Settings → HarmonyOS SDK**
4. 查看 **SDK Location** 路径
5. 在该路径下应该能找到：`toolchains\hdc\hdc.exe`

例如：
```
SDK Location: C:\Users\Administrator\Huawei\Sdk
HDC 路径: C:\Users\Administrator\Huawei\Sdk\toolchains\hdc
```

### 方法二：通过 Windows 搜索

1. 按 `Win` 键，输入 `hdc.exe`
2. 右键点击搜索结果 → **打开文件位置**
3. 复制该文件所在目录的完整路径

### 方法三：直接浏览

常见的 DevEco Studio SDK 路径：

- `C:\Users\Administrator\Huawei\Sdk\toolchains\hdc`
- `C:\Users\你的用户名\AppData\Local\Huawei\Sdk\toolchains\hdc`
- `D:\Huawei\Sdk\toolchains\hdc`
- DevEco Studio 安装目录下的 `tools\hdc`

---

## 步骤 2：配置环境变量

1. 右键"此电脑" → **属性**
2. 点击 **高级系统设置**
3. 点击 **环境变量**
4. 在 **系统变量** 中找到 `Path` → 点击 **编辑**
5. 点击 **新建**
6. 粘贴 hdc.exe 所在目录的路径（不要包含 hdc.exe 文件名）
7. 点击 **确定** 保存所有设置

**示例：**
```
添加路径：C:\Users\Administrator\Huawei\Sdk\toolchains\hdc
```

---

## 步骤 3：验证安装

**重要：必须关闭所有命令行窗口，重新打开！**

在新的命令行窗口中运行：

```bash
hdc version
```

如果显示版本号（如 `HarmonyOS Connect SDK Version 4.0.x`），说明配置成功！

---

## 步骤 4：连接鸿蒙手机

### 4.1 手机设置

1. **开启开发者模式：**
   ```
   设置 → 关于手机 → 连续点击"HarmonyOS版本" 7 次
   ```

2. **启用 USB 调试：**
   ```
   设置 → 系统和更新 → 开发人员选项
   打开：USB 调试
   ```

### 4.2 连接电脑

1. 用 USB 数据线连接手机和电脑
2. 手机会弹出"允许 USB 调试吗？"，勾选"始终允许"
3. 点击"允许"

### 4.3 验证连接

```bash
hdc list targets
```

如果显示设备序列号，说明连接成功！

---

## 步骤 5：启动 Open-AutoGLM

### 5.1 获取 API Key

1. 访问：https://open.bigmodel.cn/
2. 注册/登录账号
3. 在控制台创建 API Key
4. 复制 API Key

### 5.2 启动服务

```bash
cd c:\Users\Administrator\CodeBuddy\Claw
start_autoglm_harmonyos.bat
```

首次运行时，输入 API Key，之后会自动保存。

---

## 快速测试命令

```bash
# 查看 HDC 版本
hdc version

# 列出连接的设备
hdc list targets

# 查看设备信息
hdc shell uname -a

# 截屏测试
hdc shell screencap -p /data/screenshot.png
hdc file recv /data/screenshot.png ./screenshot.png

# 查看已安装应用（鸿蒙）
cd c:\Users\Administrator\CodeBuddy\Claw\Open-AutoGLM
python main.py --device-type hdc --list-apps
```

---

## 常见问题

### 1. 运行 `hdc version` 提示命令不存在

**原因：** 环境变量未生效

**解决方法：**
- 关闭所有命令行窗口
- 重新打开命令行窗口
- 如果还不行，重启电脑

### 2. 找不到 hdc.exe

**原因：** SDK 路径不对或 SDK 未安装

**解决方法：**
1. 打开 DevEco Studio
2. **Tools → SDK Manager**
3. 确认已安装 **HarmonyOS SDK**
4. 在 SDK Location 中查看正确路径

### 3. hdc list targets 显示空

**原因：** 手机未正确连接或未开启 USB 调试

**解决方法：**
- 检查 USB 线是否支持数据传输
- 确认手机 USB 调试已开启
- 重新插拔 USB 线
- 在手机上重新授权电脑

---

## 已创建的辅助脚本

运行这些脚本可以简化操作：

- `guide_devstudio_hdc.bat` - DevEco Studio HDC 配置指南
- `check_hdc_device.bat` - 检查设备连接
- `start_autoglm_harmonyos.bat` - 启动 Open-AutoGLM

---

祝你配置顺利！如有问题，请查阅 DevEco Studio 官方文档。
