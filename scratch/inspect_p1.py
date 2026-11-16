import os
import glob
import fitz

pdf_dir = r"e:\Dropbox\■住ま居る\■住ま居る共有\スマイチ\Antigravity\data\配置図測量図"
pdf_files = glob.glob(os.path.join(pdf_dir, "*.pdf"))

for idx, pdf_path in enumerate(pdf_files, 1):
    fname = os.path.basename(pdf_path)
    doc = fitz.open(pdf_path)
    print(f"\n==========================================")
    print(f"[{idx}] {fname} (Pages: {len(doc)})")
    
    # 1ページ目（配置図）のテキスト抽出
    p1 = doc[0]
    p1_text = p1.get_text()
    lines = [l.strip() for l in p1_text.split("\n") if l.strip()]
    
    # 図面情報
    print("--- Page 1 (配置図想定) の主要テキスト ---")
    relevant = []
    for line in lines:
        if any(w in line for w in ["敷地面積", "建築面積", "延床面積", "道路", "境界", "m2", "㎡", "北", "縮尺", "配置"]):
            relevant.append(line)
    for r in relevant[:15]:
        print(f"  {r}")
