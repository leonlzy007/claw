# HDC 配置快速指南

由于无法自动找到 hdc.exe，请手动完成以下步骤：

## 方法一：在 DevEco Studio 中查找（推荐）

1. 打开 **DevEco Studio**
2. 点击 **File → Settings**（或 Configure → Settings）
3. 导航到 **Appearance & Behavior → System Settings → HarmonyOS SDK**
4. 查看 **SDK Location** 显示的路径
5. 在该路径下找到：`toolchains\hdc\`

例如，如果 SDK Location 是 `C:\Users\Administrator\Huawei\Sdk`
那么 hdc.exe 在：`C:\Users\Administrator\Huawei\Sdk\toolchains\hdc\hdc.exe`

## 方法二：使用 Windows 搜索

1. 按 `Win` 键，搜索 `hdc.exe`
2. 右键点击搜索结果 → **打开文件位置**
3. 复制该文件所在目录的完整路径

## 配置环境变量

1. **右键"此电脑"** → **属性**
2. 点击 **高级系统设置**
3. 点击 **环境变量**
4. 在 **系统变量** 中找到 `Path` → 点击 **编辑**
5. 点击 **新建**
6. **粘贴** hdc.exe 所在目录的路径（不要包含 hdc.exe 文件名）
7. 点击 **确定** 保存所有设置

**示例：**
```
添加路径：C:\Users\Administrator\Huawei\Sdk\toolchains\hdc
```

## 验证安装

**重要：关闭所有命令行窗口，重新打开！**

运行：
```bash
hdc version
```

应该显示类似：`HarmonyOS Connect SDK Version 4.0.x`

## 连接手机

### 手机设置
1. 开启开发者模式：设置 → 关于手机 → 连续点击"HarmonyOS版本"7次
2. 启用 USB 调试：设置 → 系统和更新 → 开发人员选项 → 打开 USB 调试
3. 用 USB 线连接手机和电脑，在手机上授权

### 验证连接
```bash
hdc list targets
```

如果显示设备序列号，连接成功！

## 启动 Open-AutoGLM

```bash
cd c:\Users\Administrator\CodeBuddy\Claw
check_hdc_device.bat
start_autoglm_harmonyos.bat
```

---

## 快速命令

```bash
# 查看 HDC 版本
hdc version

# 列出设备
hdc list targets

# 设备检查脚本
cd c:\Users\Administrator\CodeBuddy\Claw
check_hdc_device.bat

# 启动 Open-AutoGLM
start_autoglm_harmonyos.bat
```

---

## 常见路径参考

如果你的 DevEco Studio 安装在：

- C 盘：`C:\Users\Administrator\Huawei\Sdk\toolchains\hdc`
- D 盘：`D:\Huawei\Sdk\toolchains\hdc`
- 自定义：查看 DevEco Studio Settings 中的 SDK Location
