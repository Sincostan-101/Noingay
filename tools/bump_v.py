"""Cập nhật mã ?v=<md5 8 ký tự> cho MỌI file .js/.css nạp trong index.html (codemap.py chỉ cập nhật file dữ liệu).
Chạy trước mỗi lần đẩy lên, nếu không trình duyệt có thể giữ bản cũ."""
import re, hashlib, os
os.chdir(os.path.join(os.path.dirname(__file__), ".."))
s = open("index.html", encoding="utf-8").read()
def fix(m):
    f = m.group(1)
    if not os.path.exists(f): return m.group(0)
    h = hashlib.md5(open(f, "rb").read()).hexdigest()[:8]
    if h != m.group(2): print("cập nhật", f, m.group(2), "->", h)
    return f"{f}?v={h}"
open("index.html", "w", encoding="utf-8").write(re.sub(r'([\w./-]+\.(?:js|css))\?v=([0-9a-z]+)', fix, s))
