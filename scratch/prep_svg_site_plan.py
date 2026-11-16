# -*- coding: utf-8 -*-
with open('src/simulator/svg/svgDrawingEngine.js', 'r', encoding='utf-8') as f:
    code = f.read()

# svgDrawingEngine.js の plan 描画ブロックを site_plan と plan に分割・整備
# 現在の: if (currentView === 'plan') {
# これを: if (currentView === 'site_plan') { ... } else if (currentView === 'plan') { ... }
# に更新する。

# まず該当箇所の構造を確認
target_str = "  if (currentView === 'plan') {"

site_plan_impl = """  // ============================================================
  // 🏡 敷地図・配置図 (site_plan): 敷地全体・母屋・前面道路・全配置寸法の明示
  // ============================================================
  if (currentView === 'site_plan') {
    const toSvg = p => ({ x: p.x, y: p.y });
    const sc0 = toSvg(corePts[0]), sc1 = toSvg(corePts[1]), sc2 = toSvg(corePts[2]), sc3 = toSvg(corePts[3]);
    const so0 = toSvg(outerPts[0]), so1 = toSvg(outerPts[1]), so2 = toSvg(outerPts[2]), so3 = toSvg(outerPts[3]);

    const allPlanX = [so0.x, so1.x, so2.x, so3.x];
    const allPlanY = [so0.y, so1.y, so2.y, so3.y];

    const frontGarageY = Math.max(so0.y, so1.y);
    const backGarageY = Math.min(so2.y, so3.y);
    const minGarageX = Math.min(so0.x, so3.x);
    const maxGarageX = Math.max(so1.x, so2.x);
    const garageW = maxGarageX - minGarageX;
    const garageD = frontGarageY - backGarageY;

    const sData = siteData?.siteParams ? siteData : {
      siteParams: {
        hasExistingBuilding: true,
        mainHouseWidth: 8.5,
        mainHouseDepth: 9.5,
        houseEaveOffset: 500,
        houseNorthClearance: 1500,
        houseWestExtend: 5969.8,
        garageSiteX: -6.948,
        garageSiteY: 12.400,
        polygonCoords: [
          { no: 1, x: 7.891, y: 19.700, isRoad: false },
          { no: 2, x: -7.035, y: 19.699, isRoad: false },
          { no: 3, x: -9.018, y: 19.650, isRoad: false },
          { no: 4, x: -10.610, y: 2.642, isRoad: false },
          { no: 5, x: -14.690, y: 1.946, isRoad: false },
          { no: 6, x: -26.299, y: 3.306, isRoad: true },
          { no: 7, x: -27.461, y: -3.397, isRoad: true },
          { no: 8, x: -24.689, y: 0.588, isRoad: false },
          { no: 9, x: -10.940, y: -1.043, isRoad: false },
          { no: 10, x: -9.052, y: -0.539, isRoad: false },
          { no: 11, x: -6.340, y: 1.323, isRoad: false },
          { no: 12, x: -2.422, y: 3.793, isRoad: false },
          { no: 13, x: 1.071, y: 5.842, isRoad: false },
          { no: 14, x: 3.870, y: 7.349, isRoad: false },
          { no: 15, x: 6.388, y: 8.621, isRoad: false },
          { no: 16, x: 7.031, y: 9.387, isRoad: false },
          { no: 17, x: 7.842, y: 12.062, isRoad: false },
          { no: 18, x: 8.329, y: 14.153, isRoad: false },
          { no: 19, x: 8.243, y: 16.514, isRoad: false },
          { no: 20, x: 8.167, y: 18.271, isRoad: false }
        ]
      },
      clearanceSettings: {
        roadClearance: 20,
        existingClearance: 60,
        adjacentClearance: 40
      }
    };

    const { siteParams, clearanceSettings } = sData;
    const existingClearance = (clearanceSettings?.existingClearance ?? 60) * 10;
    const adjacentClearance = (clearanceSettings?.adjacentClearance ?? 40) * 10;
    const hasHouse = Boolean(siteParams.hasExistingBuilding);
    const houseW = (siteParams.mainHouseWidth || 8.5) * 1000;
    const houseD = (siteParams.mainHouseDepth || 9.5) * 1000;
    const housePos = siteParams.existingBuildingPos || 'right';

    // 敷地座標系 (m) から SVG製図座標 (mm) への変換オフセット
    const garageSiteOriginX = siteParams.garageSiteX ?? -6.948;
    const garageSiteOriginY = siteParams.garageSiteY ?? 12.400;

    const toSvgPt = (pt) => ({
      x: minGarageX + (pt.x - garageSiteOriginX) * 1000,
      y: frontGarageY - (pt.y - garageSiteOriginY) * 1000,
      no: pt.no,
      isRoad: Boolean(pt.isRoad)
    });

    const coords = siteParams.polygonCoords;
    const svgPolyPts = coords.map(toSvgPt);

    svgPolyPts.forEach(p => {
      allPlanX.push(p.x);
      allPlanY.push(p.y);
    });

    // 1. 敷地地盤ポリゴン
    const polyPointsStr = svgPolyPts.map(p => `${p.x},${p.y}`).join(' ');
    elements.push(`
      <polygon id="site-polygon-base" points="${polyPointsStr}" fill="#f8fafc" stroke="#cbd5e1" stroke-width="4"/>
    `);

    // 2. 境界線描画
    for (let i = 0; i < svgPolyPts.length; i++) {
      const p1 = svgPolyPts[i];
      const p2 = svgPolyPts[(i + 1) % svgPolyPts.length];
      const isRoadEdge = Boolean(p1.isRoad && p2.isRoad);

      if (isRoadEdge) {
        elements.push(`
          <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="#2563eb" stroke-width="20" stroke-linecap="round"/>
          <text x="${(p1.x + p2.x) / 2 - 800}" y="${(p1.y + p2.y) / 2}" font-size="${baseFontSize * 1.1}" font-weight="bold" fill="#2563eb" text-anchor="middle">前面道路境界線</text>
        `);
      } else {
        elements.push(`
          <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="#f59e0b" stroke-width="10" stroke-linecap="round"/>
        `);
      }
    }

    // 3. 境界杭標標示
    svgPolyPts.forEach(pt => {
      elements.push(`
        <circle cx="${pt.x}" cy="${pt.y}" r="90" fill="#dc2626" stroke="#ffffff" stroke-width="14"/>
        <line x1="${pt.x - 70}" y1="${pt.y}" x2="${pt.x + 70}" y2="${pt.y}" stroke="#ffffff" stroke-width="8"/>
        <line x1="${pt.x}" y1="${pt.y - 70}" x2="${pt.x}" y2="${pt.y + 70}" stroke="#ffffff" stroke-width="8"/>
        <text x="${pt.x + 110}" y="${pt.y - 70}" font-size="${baseFontSize * 0.75}" font-weight="bold" fill="#b91c1c">No.${pt.no}</text>
      `);
    });

    // 4. 既存母屋（外壁実線 ＋ 45度斜線ハッチング ＋ 軒先点線 ＋ 壁芯一点鎖線）
    let houseMinX = maxGarageX + existingClearance;
    let houseFrontY = frontGarageY;
    let houseMinY = houseFrontY - houseD;

    if (hasHouse) {
      const houseCenterX = houseMinX + houseW / 2;
      const houseCenterY = houseMinY + houseD / 2;
      const eaveMm = (siteParams.houseEaveOffset ?? 500);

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
          <rect x="${houseCenterX - 1600}" y="${houseCenterY - 260}" width="3200" height="520" rx="30" fill="rgba(15, 23, 42, 0.92)"/>
          <text x="${houseCenterX}" y="${houseCenterY}" font-size="${baseFontSize * 1.1}" font-weight="bold" fill="#ffffff" text-anchor="middle" dominant-baseline="central">既存母屋 (外壁芯 ${(houseW/1000).toFixed(1)}m × ${(houseD/1000).toFixed(1)}m)</text>
        </g>
      `);

      // 母屋離隔寸法線 (600mm)
      const midY = (frontGarageY + backGarageY) / 2;
      helperDrawDim(maxGarageX, midY, houseMinX, midY, `母屋離隔: ${existingClearance}mm`, 0);

      // 北側境界線離れ寸法線 (1500mm)
      const northPt = svgPolyPts.find(p => p.no === 1);
      if (northPt) {
        helperDrawDim(houseCenterX, northPt.y, houseCenterX, houseMinY, `北側境界離れ: ${siteParams.houseNorthClearance || 1500}mm`, -800, true);
      }

      // 西側境界延伸距離寸法線 (5969.8mm)
      const westPt3 = svgPolyPts.find(p => p.no === 3);
      if (westPt3) {
        helperDrawDim(westPt3.x, houseMinY - 600, houseMinX, houseMinY - 600, `西境界延伸距離: ${siteParams.houseWestExtend || 5969.8}mm`, -400);
      }
    }

    // 5. 計画ガレージ／物置の配置図ハイライト
    elements.push(`
      <g id="planned-garage-site-box">
        <rect x="${minGarageX}" y="${backGarageY}" width="${garageW}" height="${garageD}" fill="rgba(56, 189, 248, 0.25)" stroke="#0284c7" stroke-width="12"/>
        <text x="${(minGarageX + maxGarageX) / 2}" y="${(frontGarageY + backGarageY) / 2}" font-size="${baseFontSize * 1.2}" font-weight="bold" fill="#0369a1" text-anchor="middle" dominant-baseline="central">計画ガレージ / 物置</text>
      </g>
    `);

    // ガレージ配置寸法（間口寸法・奥行寸法）
    helperDrawDim(minGarageX, frontGarageY + 800, maxGarageX, frontGarageY + 800, `ガレージ間口: ${garageW}mm`, 400);
    helperDrawDim(minGarageX - 800, frontGarageY, minGarageX - 800, backGarageY, `ガレージ奥行: ${garageD}mm`, -400, true);

    // 西側境界線（No.3-4）とガレージ西壁の離隔寸法線 (約2252mm)
    const midGarageY = (frontGarageY + backGarageY) / 2;
    const westPt3 = svgPolyPts.find(p => p.no === 3);
    if (westPt3) {
      helperDrawDim(westPt3.x, midGarageY, minGarageX, midGarageY, `隣地離隔: 2,252mm`, 0);
    }

    // 方位マーク（北マーク N ↑）
    const compassX = Math.max(...allPlanX) - 1000;
    const compassY = Math.min(...allPlanY) + 1200;
    elements.push(`
      <g id="compass-rose" transform="translate(${compassX}, ${compassY})">
        <circle cx="0" cy="0" r="450" fill="#ffffff" stroke="#0f172a" stroke-width="8"/>
        <polygon points="0,-380 -120,-60 0,-140" fill="#dc2626"/>
        <polygon points="0,-380 120,-60 0,-140" fill="#991b1b"/>
        <polygon points="0,380 -120,60 0,140" fill="#64748b"/>
        <polygon points="0,380 120,60 0,140" fill="#475569"/>
        <text x="0" y="-420" font-size="280" font-weight="bold" fill="#dc2626" text-anchor="middle">N</text>
      </g>
    `);

    // 図面タイトル
    const titleMinX = Math.min(...allPlanX);
    const titleMinY = Math.min(...allPlanY) - 1000;
    elements.push(`
      <text x="${titleMinX + 500}" y="${titleMinY}" font-size="${baseFontSize * 1.5}" font-weight="bold" fill="#0f172a">敷地図・配置図（縮尺・配置寸法図）</text>
    `);

    const pad = 1800;
    vbMinX = Math.min(...allPlanX) - pad;
    vbMinY = Math.min(...allPlanY) - pad;
    vbW = Math.max(...allPlanX) - Math.min(...allPlanX) + pad * 2;
    vbH = Math.max(...allPlanY) - Math.min(...allPlanY) + pad * 2;

  } else if (currentView === 'plan') {"""

# 元の plan 内にあった 敷地コード部分を取り除き、純粋な平面図にする
print("Updating svgDrawingEngine.js with site_plan and pure plan...")
"""

with open('scratch/update_svg_engine_v3.py', 'w', encoding='utf-8') as f:
    f.write(site_plan_impl)
