import re

# 读取文件
with open('main.py', 'r', encoding='utf-8') as f:
    content = f.read()

# 替换 emoji
content = re.sub(r'✅', '[OK]', content)
content = re.sub(r'❌', '[X]', content)
content = re.sub(r'🔍', '[?]', content)

# 写回文件
with open('main.py', 'w', encoding='utf-8') as f:
    f.write(content)

print('Emoji 已替换完成')
