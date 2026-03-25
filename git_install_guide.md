# Git 安装指南

## 方法 1: 官方安装程序(推荐)
1. 访问: https://git-scm.com/download/win
2. 下载 "64-bit Git for Windows Setup"
3. 运行安装程序
4. 默认设置即可,一路点击 "Next" → "Install" → "Finish"

## 方法 2: 使用 GitHub Desktop
1. 访问: https://desktop.github.com/
2. 下载并安装 GitHub Desktop
3. 包含完整的 Git 工具

## 安装后配置
安装完成后,打开 PowerShell 或 CMD,运行以下命令配置 Git:

```bash
# 配置用户名和邮箱
git config --global user.name "你的用户名"
git config --global user.email "你的邮箱@example.com"

# 查看配置
git config --global user.name
git config --global user.email

# 查看版本
git --version
```

## 配置 GitHub SSH 密钥(用于免密推送)
```bash
# 生成 SSH 密钥
ssh-keygen -t rsa -b 4096 -C "你的邮箱@example.com"

# 启动 ssh-agent
eval "$(ssh-agent -s)"

# 添加密钥
ssh-add ~/.ssh/id_rsa

# 复制公钥内容
cat ~/.ssh/id_rsa.pub
```

然后将公钥添加到 GitHub:
1. 登录 https://github.com
2. 点击右上角头像 → Settings
3. 左侧菜单: SSH and GPG keys
4. 点击 "New SSH key"
5. 粘贴刚才复制的公钥内容
6. 点击 "Add SSH key"

## 测试连接
```bash
ssh -T git@github.com
```
如果看到 "Hi username! You've successfully authenticated..." 说明配置成功!

## Git Push 使用示例
```bash
# 初始化仓库(如果是新项目)
git init

# 添加文件到暂存区
git add .

# 提交更改
git commit -m "提交说明"

# 添加远程仓库(首次)
git remote add origin https://github.com/用户名/仓库名.git

# 推送到远程仓库
git push -u origin main
```
