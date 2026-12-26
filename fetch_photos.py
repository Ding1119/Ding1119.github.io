"""（選用）從原網站重新下載較高解析度的照片，覆蓋 media/photos/ 裡的檔案。
用法：在這個資料夾執行  python3 fetch_photos.py
"""
import pathlib, re, sys, urllib.request

here = pathlib.Path(__file__).resolve().parent
content = here / "content.js"
text = content.read_text(encoding="utf-8")
out = here / "media" / "photos"
out.mkdir(parents=True, exist_ok=True)
base = "https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_9000,w_1600,f_jpg,q_85/4427174/"
names = sorted(set(re.findall(r'"(\d+_\d+\.(?:jpe?g|png|gif))"', text)))
failed = []
for i, name in enumerate(names, 1):
    if name.endswith(".gif"):
        continue
    target = out / (pathlib.Path(name).stem + ".jpg")
    try:
        req = urllib.request.Request(base + name, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=60) as r:
            target.write_bytes(r.read())
        print(f"{i}/{len(names)} {name}")
    except Exception as e:
        failed.append(name)
        print(f"{i}/{len(names)} {name} 失敗：{e}")
if failed:
    sys.exit(f"{len(failed)} 張沒有下載成功，這幾張保留原本的檔案。")
print("完成。請把 media/photos 重新上傳到 GitHub。")
