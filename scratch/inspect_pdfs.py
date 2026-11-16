import os
import glob
import fitz # PyMuPDF

pdf_dir = r"e:\Dropbox\■住ま居る\■住ま居る共有\スマイチ\Antigravity\data\配置図測量図"
pdf_files = glob.glob(os.path.join(pdf_dir, "*.pdf"))

print(f"Total PDFs found: {len(pdf_files)}")

for i, pdf_path in enumerate(pdf_files, 1):
    fname = os.path.basename(pdf_path)
    print(f"\n==========================================")
    print(f"[{i}/{len(pdf_files)}] File: {fname}")
    try:
        doc = fitz.open(pdf_path)
        print(f"  Pages count: {len(doc)}")
        for page_num in range(len(doc)):
            page = doc[page_num]
            text = page.get_text()
            # 抽出されたテキストのキーワード確認
            lines = [l.strip() for l in text.split("\n") if l.strip()]
            keywords = ["配置", "求積", "案内図", "平面", "立面", "矩計", "仕上", "敷地", "面積", "境界", "方位"]
            found = [k for k in keywords if any(k in l for l in lines)]
            print(f"  Page {page_num + 1}: Text len={len(text)}, Keywords found={found}")
            # もし図面タイトルと思われる行があれば表示
            for line in lines[:25]:
                if any(w in line for w in ["図", "邸", "計画", "新築", "配置", "求積"]):
                    print(f"    Line sample: {line}")
    except Exception as e:
        print(f"  Error reading {fname}: {e}")
