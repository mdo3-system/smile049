# -*- coding: utf-8 -*-
with open('src/simulator/three/site3dBuilder.js', 'r', encoding='utf-8') as f:
    content = f.read()

# buildSite3D の内部を多角形対応に拡張
start_marker = "  // ==========================================\n  // ② 敷地境界線 (道路境界: 青帯, 隣地境界: オレンジ帯, 境界杭)"
end_marker = "  // ==========================================\n  // ④ 既存建物（母屋）の配置"

s_idx = content.find(start_marker)
e_idx = content.find(end_marker)

if s_idx == -1 or e_idx == -1:
    print('Failed to find markers in site3dBuilder.js', s_idx, e_idx)
    exit(1)

new_code = """  // ==========================================
  // ② 敷地境界線 (多角形 polygonCoords または 四角形台形)
  // ==========================================
  const hasPolygon = Boolean(siteParams.polygonCoords && siteParams.polygonCoords.length >= 3);

  if (hasPolygon) {
    const coords = siteParams.polygonCoords;
    const garageSiteOriginX = siteParams.garageSiteX ?? (housePos === 'right' ? -1.6 - (garageW / 1000) : 0);
    const garageSiteOriginY = siteParams.garageSiteY ?? 9.7;

    const to3dPt = (pt) => ({
      x: minGarageX + (pt.x - garageSiteOriginX) * 1000,
      z: frontGarageZ - (pt.y - garageSiteOriginY) * 1000,
      no: pt.no,
      isRoad: Boolean(pt.isRoad)
    });

    const pts3d = coords.map(to3dPt);

    for (let i = 0; i < pts3d.length; i++) {
      const p1 = pts3d[i];
      const p2 = pts3d[(i + 1) % pts3d.length];
      const isRoad = Boolean(p1.isRoad && p2.isRoad);
      const color = isRoad ? 0x2563eb : 0xf59e0b;
      const width = isRoad ? 120 : 70;
      const stripe = createStripeMesh({ x: p1.x, y: 3, z: p1.z }, { x: p2.x, y: 3, z: p2.z }, width, color);
      if (stripe) siteGroup.add(stripe);

      // 境界杭
      siteGroup.add(createBoundaryStake(p1.x, p1.z));
    }
  } else {
    // 従来の4点台形
    const roadLine = createStripeMesh({ x: ptA.x, y: 3, z: ptA.z }, { x: ptB.x, y: 3, z: ptB.z }, 120, 0x2563eb);
    if (roadLine) siteGroup.add(roadLine);

    const rightLine = createStripeMesh({ x: ptB.x, y: 3, z: ptB.z }, { x: ptC.x, y: 3, z: ptC.z }, 80, 0xf59e0b);
    if (rightLine) siteGroup.add(rightLine);

    const backLine = createStripeMesh({ x: ptC.x, y: 3, z: ptC.z }, { x: ptD.x, y: 3, z: ptD.z }, 80, 0xf59e0b);
    if (backLine) siteGroup.add(backLine);

    const leftLine = createStripeMesh({ x: ptD.x, y: 3, z: ptD.z }, { x: ptA.x, y: 3, z: ptA.z }, 80, 0xf59e0b);
    if (leftLine) siteGroup.add(leftLine);

    siteGroup.add(createBoundaryStake(ptA.x, ptA.z));
    siteGroup.add(createBoundaryStake(ptB.x, ptB.z));
    siteGroup.add(createBoundaryStake(ptC.x, ptC.z));
    siteGroup.add(createBoundaryStake(ptD.x, ptD.z));
  }

"""

updated = content[:s_idx] + new_code + content[e_idx:]
with open('src/simulator/three/site3dBuilder.js', 'w', encoding='utf-8') as f:
    f.write(updated)
print('SUCCESSFULLY PATCHED site3dBuilder.js')
