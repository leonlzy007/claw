import os
import sys
import subprocess

# 设置环境变量
hdc_path = r"C:\Users\Administrator\AppData\Local\Huawei\Sdk\hmscore\3.1.0\toolchains"
os.environ['PATH'] = hdc_path + ';' + os.environ.get('PATH', '')
os.environ['PYTHONIOENCODING'] = 'utf-8'

# 切换到 Open-AutoGLM 目录
script_dir = os.path.dirname(os.path.abspath(__file__))
autoglm_dir = os.path.join(script_dir, 'Open-AutoGLM')
os.chdir(autoglm_dir)

print("=" * 50)
print("启动 Open-AutoGLM...")
print("=" * 50)
print()

# 运行命令
cmd = [
    sys.executable,
    'main.py',
    '--device-type', 'hdc',
    '--base-url', 'https://open.bigmodel.cn/api/paas/v4',
    '--model', 'autoglm-phone',
    '--apikey', '17717718cccf44cca9e6050d923635da.dk0CEyQ84Lrcg73N'
]

print("命令:", ' '.join(cmd))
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
