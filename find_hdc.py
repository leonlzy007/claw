import os
import sys

print("正在搜索 hdc.exe...")
print("=" * 50)

# 搜索路径
search_paths = [
    r"C:\Users\Administrator\AppData\Local\Huawei\Sdk",
    r"D:\HarmonyOS SDK",
    r"C:\Program Files\Huawei",
    r"C:\Users\Administrator\Huawei\Sdk",
]

found_paths = []

for base_path in search_paths:
    if not os.path.exists(base_path):
        continue

    for root, dirs, files in os.walk(base_path):
        if 'hdc.exe' in files:
            found_paths.append(os.path.join(root, 'hdc.exe'))
            print(f"[找到] {os.path.join(root, 'hdc.exe')}")

print("=" * 50)

if found_paths:
    print(f"\n共找到 {len(found_paths)} 个 hdc.exe 文件\n")
    print("使用以下命令启动：")
    print(f'cd c:\\Users\\Administrator\\CodeBuddy\\Claw && set PATH={os.path.dirname(found_paths[0])};%PATH% && cd Open-AutoGLM && python main.py --device-type hdc --base-url https://open.bigmodel.cn/api/paas/v4 --model "autoglm-phone" --apikey 17717718cccf44cca9e6050d923635da.dk0CEyQ84Lrcg73N')
else:
    print("\n未找到 hdc.exe 文件")
    print("\n请在 DevEco Studio 中查看 SDK 位置：")
    print("Settings → Appearance & Behavior → System Settings → HarmonyOS SDK")
