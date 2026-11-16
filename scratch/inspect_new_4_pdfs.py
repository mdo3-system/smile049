import os
import fitz

new_files = [
    r"data\配置図測量図\配置図求積図20220511.pdf",
    r"data\配置図測量図\配置図求積図20260115.pdf",
    r"data\配置図測量図\配置求積図20220224.pdf",
    r"data\配置図測量図\配置矩計図20170509.pdf"
]

for p in new_files:
    fname = os.path.basename(p)
    print(f"\n==============================================")
    print(f"File: {fname}")
    if not os.path.exists(p):
        print("  File not found!")
        continue
    doc = fitz.open(p)
    print(f"  Pages: {len(doc)}")
    for i in range(len(doc)):
        page = doc[i]
        text = page.get_text()
        print(f"  --- Page {i+1} (Text len: {len(text)}) ---")
        lines = [l.strip() for l in text.split("\n") if l.strip()]
        # 求積、敷地、面積、寸法、座標などに関するキーワードを探す
        for line in lines:
            if any(k in line for k in ["求積", "敷地", "面積", "m2", "㎡", "道路", "境界", "X", "Y", "底辺", "高さ", "倍面積", "三斜", "S="]):
                print(f"    [Hit] {line}")
        # 最初の20行も表示
        print("    --- Line preview (first 15 lines) ---")
        for line in lines[:15]:
            print(f"      {line}")
