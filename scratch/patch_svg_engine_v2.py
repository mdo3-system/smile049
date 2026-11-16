# -*- coding: utf-8 -*-
with open('src/simulator/svg/svgDrawingEngine.js', 'r', encoding='utf-8') as f:
    code = f.read()

# 1. elements配列初期化直後に defs を追加
old_elements_init = "const elements = [];"
new_elements_init = """const elements = [];
  // 建築配置図用ハッチングパターンの定義
  elements.push(`
    <defs>
      <pattern id="house-hatch" width="60" height="60" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="60" stroke="#cbd5e1" stroke-width="6" />
      </pattern>
    </defs>
  `);"""

if old_elements_init in code and '<pattern id="house-hatch"' not in code:
    code = code.replace(old_elements_init, new_elements_init, 1)

# 2. 既存母屋の描画ブロックをプロ仕様の製図表現（実線・点線・一点鎖線・ハッチング）に更新
old_house_block = """          elements.push(`
            <g id="existing-main-house">
              <rect x="${houseMinX}" y="${houseMinY}" width="${houseW}" height="${houseD}" fill="#f1f5f9" stroke="#334155" stroke-width="8"/>
              <line x1="${houseMinX}" y1="${houseMinY}" x2="${houseCenterX}" y2="${houseCenterY}" stroke="#cbd5e1" stroke-width="4"/>
              <line x1="${houseMinX + houseW}" y1="${houseMinY}" x2="${houseCenterX}" y2="${houseCenterY}" stroke="#cbd5e1" stroke-width="4"/>
              <line x1="${houseMinX}" y1="${houseFrontY}" x2="${houseCenterX}" y2="${houseCenterY}" stroke="#cbd5e1" stroke-width="4"/>
              <line x1="${houseMinX + houseW}" y1="${houseFrontY}" x2="${houseCenterX}" y2="${houseCenterY}" stroke="#cbd5e1" stroke-width="4"/>
              <rect x="${houseCenterX - 1400}" y="${houseCenterY - 220}" width="2800" height="440" rx="30" fill="rgba(15, 23, 42, 0.88)"/>
              <text x="${houseCenterX}" y="${houseCenterY}" font-size="${baseFontSize * 1.1}" font-weight="bold" fill="#ffffff" text-anchor="middle" dominant-baseline="central">既存母屋 (2階建住宅)</text>
            </g>
          `);"""

new_house_block = """          const eaveMm = (siteParams.houseEaveOffset ?? 500);
          allPlanX.push(houseMinX - eaveMm, houseMinX + houseW + eaveMm);
          allPlanY.push(houseMinY - eaveMm, houseFrontY + eaveMm);

          elements.push(`
            <g id="existing-main-house">
              <!-- 軒先・屋根ライン（点線） -->
              <rect x="${houseMinX - eaveMm}" y="${houseMinY - eaveMm}" width="${houseW + eaveMm * 2}" height="${houseD + eaveMm * 2}" fill="none" stroke="#94a3b8" stroke-width="6" stroke-dasharray="30 20"/>
              <text x="${houseMinX - eaveMm + 100}" y="${houseMinY - eaveMm - 80}" font-size="${baseFontSize * 0.65}" font-weight="bold" fill="#64748b">軒先ライン (軒出 ${eaveMm}mm)</text>

              <!-- 外壁・45度斜線ハッチング（実線） -->
              <rect x="${houseMinX}" y="${houseMinY}" width="${houseW}" height="${houseD}" fill="url(#house-hatch)" stroke="#1e293b" stroke-width="12"/>

              <!-- 壁芯・通り芯（一点鎖線） -->
              <line x1="${houseMinX}" y1="${houseCenterY}" x2="${houseMinX + houseW}" y2="${houseCenterY}" stroke="#0284c7" stroke-width="5" stroke-dasharray="36 14 10 14"/>
              <line x1="${houseCenterX}" y1="${houseMinY}" x2="${houseCenterX}" y2="${houseFrontY}" stroke="#0284c7" stroke-width="5" stroke-dasharray="36 14 10 14"/>

              <!-- 母屋タイトルバッジ -->
              <rect x="${houseCenterX - 1500}" y="${houseCenterY - 240}" width="3000" height="480" rx="30" fill="rgba(15, 23, 42, 0.90)"/>
              <text x="${houseCenterX}" y="${houseCenterY}" font-size="${baseFontSize * 1.05}" font-weight="bold" fill="#ffffff" text-anchor="middle" dominant-baseline="central">既存母屋 (外壁芯 ${(houseW/1000).toFixed(1)}m × ${(houseD/1000).toFixed(1)}m)</text>
            </g>
          `);"""

if old_house_block in code:
    code = code.replace(old_house_block, new_house_block)
    with open('src/simulator/svg/svgDrawingEngine.js', 'w', encoding='utf-8') as f:
        f.write(code)
    print("Patched svgDrawingEngine.js v2 successfully!")
else:
    print("old_house_block not found in svgDrawingEngine.js")
