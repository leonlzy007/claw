#!/usr/bin/env python
# -*- coding: utf-8 -*-
import os
import sys
import subprocess

# 设置环境变量
os.environ['PYTHONIOENCODING'] = 'utf-8'
os.environ['PYTHONUTF8'] = '1'

# 设置 HDC 路径（如果需要）
# os.environ['PATH'] += ';D:\\HarmonyOS SDK\\11\\toolchains'

# 切换到 Open-AutoGLM 目录
script_dir = os.path.dirname(os.path.abspath(__file__))
autoglm_dir = os.path.join(script_dir, 'Open-AutoGLM')
os.chdir(autoglm_dir)

# 运行 main.py
api_key = "17717718cccf44cca9e6050d923635da.dk0CEyQ84Lrcg73N"
base_url = "https://open.bigmodel.cn/api/paas/v4"
model = "autoglm-phone"
device_type = "hdc"

cmd = [
    sys.executable,
    "main.py",
    "--device-type", device_type,
    "--base-url", base_url,
    "--model", model,
    "--apikey", api_key
]

print("=" * 50)
print("启动 Open-AutoGLM...")
print("=" * 50)
print()

try:
    result = subprocess.run(cmd, check=False)
    sys.exit(result.returncode)
except KeyboardInterrupt:
    print("\n\n用户中断")
    sys.exit(0)
except Exception as e:
    print(f"\n\n错误: {e}")
    sys.exit(1)
