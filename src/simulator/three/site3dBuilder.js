/**
 * 敷地・配置図・既存母屋 3Dビジュアライザ
 * (site3dBuilder.js)
 * 
 * 【機能】
 * 1. 敷地境界線（前面道路境界線: 青帯、隣地境界線: オレンジ帯、境界杭コンクリート標）の3D描画
 * 2. 敷地地盤ポリゴン（アスファルト/整地土間）の3D描画
 * 3. 既存母屋（2階建て木造住宅3D立体ボリューム: 外壁、切妻屋根、フットプリント、ラベル）
 * 4. 現場リアル離隔寸法（道路、母屋600mm、西側隣地離隔など）の3D寸法表示
 * 5. 前面道路アスファルト帯の可視化
 */

import * as THREE from 'three';
import { calculateMainHouseSiteBounds, calculateGarageSiteBounds } from '../geometry/siteGeometry.js';

// 境界線や寸法用のテキストスプライト生成
function createTextSprite(text, { bgColor = 'rgba(15, 23, 42, 0.88)', textColor = '#ffffff', borderColor = '#38bdf8', fontSize = 28 } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgColor;
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 6;
  const radius = 16;
  const x = 8, y = 8, w = canvas.width - 16, h = canvas.height - 16;
  
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.font = `bold ${fontSize}px sans-serif`;
  ctx.fillStyle = textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  const spriteMat = new THREE.SpriteMaterial({ map: texture, depthTest: false });
  const sprite = new THREE.Sprite(spriteMat);
  sprite.scale.set(1100, 275, 1);
  return sprite;
}

// 2点間に太さのある帯状メッシュを敷くヘルパー (地面 Y=3mm に配置)
function createStripeMesh(p1, p2, width, color, height = 6, opacity = 0.95) {
  const v1 = new THREE.Vector3(p1.x, p1.y || 3, p1.z);
  const v2 = new THREE.Vector3(p2.x, p2.y || 3, p2.z);
  const dir = new THREE.Vector3().subVectors(v2, v1);
  const len = dir.length();
  if (len < 1) return null;

  const geo = new THREE.BoxGeometry(width, height, len);
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.5,
    metalness: 0.1,
    transparent: opacity < 1.0,
    opacity
  });
  const mesh = new THREE.Mesh(geo, mat);

  const mid = new THREE.Vector3().addVectors(v1, v2).multiplyScalar(0.5);
  mesh.position.copy(mid);
  mesh.lookAt(v2);
  return mesh;
}

// 境界杭（コンクリート標・赤頭）の生成
function createBoundaryStake(x, z, no = '') {
  const group = new THREE.Group();
  
  // コンクリート柱体 (120mm角, 高さ160mm)
  const bodyGeo = new THREE.BoxGeometry(120, 160, 120);
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.9 });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.position.y = 80;
  group.add(bodyMesh);

  // 赤い天面標
  const topGeo = new THREE.BoxGeometry(110, 8, 110);
  const topMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4 });
  const topMesh = new THREE.Mesh(topGeo, topMat);
  topMesh.position.y = 162;
  group.add(topMesh);

  // 赤頭の十字線マーク
  const crossGeo1 = new THREE.BoxGeometry(80, 2, 16);
  const crossGeo2 = new THREE.BoxGeometry(16, 2, 80);
  const crossMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const c1 = new THREE.Mesh(crossGeo1, crossMat);
  const c2 = new THREE.Mesh(crossGeo2, crossMat);
  c1.position.y = 167;
  c2.position.y = 167;
  group.add(c1);
  group.add(c2);

  group.position.set(x, 0, z);
  return group;
}

/**
 * 3D空間に敷地境界線・母屋・建築限界ライン・離隔寸法を描画
 */
export function buildSite3D({
  siteGroup,
  siteData,
  dimensions,
  outerPts
}) {
  if (!siteGroup) return;

  // 既存の敷地オブジェクトをクリア
  while (siteGroup.children.length > 0) {
    const obj = siteGroup.children[0];
    siteGroup.remove(obj);
    if (obj.geometry) obj.geometry.dispose();
    if (obj.children) {
      obj.children.forEach(c => {
        if (c.geometry) c.geometry.dispose();
      });
    }
  }

  if (!siteData || !siteData.siteParams) return;

  const { siteParams, clearanceSettings } = siteData;

  // ガレージ外壁寸法と基準位置
  const minGarageX = Math.min(...outerPts.map(p => p.x));
  const maxGarageX = Math.max(...outerPts.map(p => p.x));
  const frontGarageZ = Math.max(...outerPts.map(p => p.y)); // 正面外壁Z (+100mm)
  const backGarageZ = Math.min(...outerPts.map(p => p.y));  // 背面外壁Z (-5360mm等)
  const garageW = maxGarageX - minGarageX;
  const garageD = frontGarageZ - backGarageZ;

  // 離隔設定 (mm)
  const roadClearance = (clearanceSettings?.roadClearance ?? 20) * 10;        // 例: 200mm
  const existingClearance = (clearanceSettings?.existingClearance ?? 60) * 10; // 例: 600mm
  const adjacentClearance = (clearanceSettings?.adjacentClearance ?? 40) * 10; // 例: 400mm or 300mm

  const housePos = siteParams.existingBuildingPos || 'right';
  const hasHouse = Boolean(siteParams.hasExistingBuilding);

  // 母屋の寸法 (mm)
  const houseWidth = (siteParams.mainHouseWidth || 8.5) * 1000;
  const houseDepth = (siteParams.mainHouseDepth || 9.5) * 1000;
  const houseH1 = 3000;     // 1階高 3m
  const houseH2 = 2800;     // 2階高 2.8m (軒高 5.8m)
  const roofRidgeH = 1800;  // 屋根棟高 1.8m (全高 7.6m)

  // 道路境界線のZ座標
  const roadBoundaryZ = frontGarageZ + roadClearance;

  // 多角形敷地の判定
  const hasPolygon = Boolean(siteParams.polygonCoords && siteParams.polygonCoords.length >= 3);

  // 母屋とガレージの敷地座標（メートル）を厳密算出
  const coords = siteParams.polygonCoords || [];
  const houseBounds = calculateMainHouseSiteBounds({ siteParams, coords });
  const garageBounds = calculateGarageSiteBounds({ siteParams, clearanceSettings, dimensions, coords });

  // 母屋の中心座標計算
  let houseCenterX, houseCenterZ;
  let house3dMinX, house3dMaxX, house3dNorthZ, house3dSouthZ;

  // 1. 多角形敷地の場合
  if (hasPolygon) {
    const garageSiteOriginX = garageBounds.westX;
    const garageSiteOriginY = garageBounds.southY;

    const to3dPt = (pt) => ({
      x: minGarageX + (pt.x - garageSiteOriginX) * 1000,
      z: frontGarageZ - (pt.y - garageSiteOriginY) * 1000,
      no: pt.no,
      isRoad: Boolean(pt.isRoad)
    });

    const pts3d = coords.map(to3dPt);

    // 母屋の3D位置を同一座標変換式で厳密に算出
    house3dMinX = minGarageX + (houseBounds.westX - garageSiteOriginX) * 1000;
    house3dMaxX = house3dMinX + houseWidth;
    house3dSouthZ = frontGarageZ - (houseBounds.southY - garageSiteOriginY) * 1000;
    house3dNorthZ = house3dSouthZ - houseDepth;

    houseCenterX = (house3dMinX + house3dMaxX) / 2;
    houseCenterZ = (house3dNorthZ + house3dSouthZ) / 2;

    // 敷地地盤ポリゴン (ShapeGeometry)
    const siteShape = new THREE.Shape();
    pts3d.forEach((pt, idx) => {
      if (idx === 0) siteShape.moveTo(pt.x, -pt.z);
      else siteShape.lineTo(pt.x, -pt.z);
    });
    siteShape.closePath();

    const siteFloorGeo = new THREE.ShapeGeometry(siteShape);
    siteFloorGeo.rotateX(-Math.PI / 2);
    const siteFloorMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.9,
      metalness: 0.05
    });
    const siteFloorMesh = new THREE.Mesh(siteFloorGeo, siteFloorMat);
    siteFloorMesh.position.y = 1;
    siteFloorMesh.receiveShadow = true;
    siteGroup.add(siteFloorMesh);

    // 境界線ストライプと杭標
    for (let i = 0; i < pts3d.length; i++) {
      const p1 = pts3d[i];
      const p2 = pts3d[(i + 1) % pts3d.length];
      const isRoad = Boolean(p1.isRoad && p2.isRoad);
      const color = isRoad ? 0x2563eb : 0xf59e0b;
      const width = isRoad ? 140 : 80;
      const stripe = createStripeMesh({ x: p1.x, y: 3, z: p1.z }, { x: p2.x, y: 3, z: p2.z }, width, color);
      if (stripe) siteGroup.add(stripe);

      // 境界杭
      siteGroup.add(createBoundaryStake(p1.x, p1.z, p1.no));
    }

    // 前面道路境界に道路アスファルト帯を追加
    const roadPt1 = pts3d.find(p => p.no === 6);
    const roadPt2 = pts3d.find(p => p.no === 7);
    if (roadPt1 && roadPt2) {
      const roadBand = createStripeMesh(
        { x: (roadPt1.x + roadPt2.x)/2 - 2000, y: 2, z: (roadPt1.z + roadPt2.z)/2 },
        { x: (roadPt1.x + roadPt2.x)/2 + 2000, y: 2, z: (roadPt1.z + roadPt2.z)/2 },
        5000, 0x1e293b
      );
      if (roadBand) siteGroup.add(roadBand);
    }

  } else {
    // 従来の4隅台形
    const siteMinX = minGarageX - adjacentClearance;
    const siteMaxX = maxGarageX + existingClearance + houseWidth + 1800;
    const siteBackZ = backGarageZ - 2000;

    house3dMinX = maxGarageX + existingClearance;
    house3dMaxX = house3dMinX + houseWidth;
    house3dSouthZ = frontGarageZ;
    house3dNorthZ = house3dSouthZ - houseDepth;
    houseCenterX = (house3dMinX + house3dMaxX) / 2;
    houseCenterZ = (house3dNorthZ + house3dSouthZ) / 2;

    const ptA = { x: siteMinX, z: roadBoundaryZ };
    const ptB = { x: siteMaxX, z: roadBoundaryZ };
    const ptC = { x: siteMaxX, z: siteBackZ };
    const ptD = { x: siteMinX, z: siteBackZ };

    const siteShape = new THREE.Shape();
    siteShape.moveTo(ptA.x, -ptA.z);
    siteShape.lineTo(ptB.x, -ptB.z);
    siteShape.lineTo(ptC.x, -ptC.z);
    siteShape.lineTo(ptD.x, -ptD.z);
    siteShape.closePath();

    const siteFloorGeo = new THREE.ShapeGeometry(siteShape);
    siteFloorGeo.rotateX(-Math.PI / 2);
    const siteFloorMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.9 });
    const siteFloorMesh = new THREE.Mesh(siteFloorGeo, siteFloorMat);
    siteFloorMesh.position.y = 1;
    siteFloorMesh.receiveShadow = true;
    siteGroup.add(siteFloorMesh);

    // 境界線
    siteGroup.add(createStripeMesh({ x: ptA.x, y: 3, z: ptA.z }, { x: ptB.x, y: 3, z: ptB.z }, 140, 0x2563eb));
    siteGroup.add(createStripeMesh({ x: ptB.x, y: 3, z: ptB.z }, { x: ptC.x, y: 3, z: ptC.z }, 80, 0xf59e0b));
    siteGroup.add(createStripeMesh({ x: ptC.x, y: 3, z: ptC.z }, { x: ptD.x, y: 3, z: ptD.z }, 80, 0xf59e0b));
    siteGroup.add(createStripeMesh({ x: ptD.x, y: 3, z: ptD.z }, { x: ptA.x, y: 3, z: ptA.z }, 80, 0xf59e0b));

    siteGroup.add(createBoundaryStake(ptA.x, ptA.z));
    siteGroup.add(createBoundaryStake(ptB.x, ptB.z));
    siteGroup.add(createBoundaryStake(ptC.x, ptC.z));
    siteGroup.add(createBoundaryStake(ptD.x, ptD.z));
  }

  // 2. 母屋の表示（3D立体建物生成なし、敷地上の外郭線・フットプリント枠線のみ）
  if (hasHouse) {
    const houseOutlineGroup = new THREE.Group();

    // (A) 地面フットプリント半透明プレート（淡いイエロー）
    const fpGeo = new THREE.BoxGeometry(houseWidth, 4, houseDepth);
    const fpMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      roughness: 0.6,
      transparent: true,
      opacity: 0.45
    });
    const fpMesh = new THREE.Mesh(fpGeo, fpMat);
    fpMesh.position.set(0, 2, 0);
    houseOutlineGroup.add(fpMesh);

    // (B) 母屋外壁外郭線（ゴールド・アンバーの明確な枠線）
    const edges = new THREE.EdgesGeometry(fpGeo);
    const lineMat = new THREE.LineBasicMaterial({ color: 0xd97706, linewidth: 3 });
    const line = new THREE.LineSegments(edges, lineMat);
    line.position.copy(fpMesh.position);
    houseOutlineGroup.add(line);

    // (C) 軒先ライン枠線（軒出500mmの点線・破線風枠）
    const eaveMm = (siteParams.houseEaveOffset ?? 500);
    const eaveGeo = new THREE.BoxGeometry(houseWidth + eaveMm * 2, 2, houseDepth + eaveMm * 2);
    const eaveEdges = new THREE.EdgesGeometry(eaveGeo);
    const eaveLineMat = new THREE.LineBasicMaterial({ color: 0x94a3b8, linewidth: 1 });
    const eaveLine = new THREE.LineSegments(eaveEdges, eaveLineMat);
    eaveLine.position.set(0, 3, 0);
    houseOutlineGroup.add(eaveLine);

    // (D) 母屋ラベルスプライト（地面上空500mm）
    const houseSprite = createTextSprite(`既存母屋外郭線（${(houseWidth/1000).toFixed(1)}m × ${(houseDepth/1000).toFixed(1)}m）`, {
      bgColor: 'rgba(15, 23, 42, 0.90)',
      textColor: '#ffffff',
      borderColor: '#fbbf24',
      fontSize: 24
    });
    houseSprite.position.set(0, 300, 0);
    houseSprite.scale.set(1800, 360, 1);
    houseOutlineGroup.add(houseSprite);

    houseOutlineGroup.position.set(houseCenterX, 0, houseCenterZ);
    siteGroup.add(houseOutlineGroup);

    // (E) ガレージと母屋の離隔寸法スプライト
    const actualClearance = Math.round(house3dMinX - maxGarageX);
    const houseClearanceSprite = createTextSprite(`母屋離隔: ${actualClearance}mm`, {
      bgColor: 'rgba(5, 150, 105, 0.95)',
      textColor: '#ffffff',
      borderColor: '#86efac',
      fontSize: 26
    });
    houseClearanceSprite.position.set(
      (maxGarageX + house3dMinX) / 2,
      500,
      (frontGarageZ + backGarageZ) / 2
    );
    siteGroup.add(houseClearanceSprite);

    // 3Dシリンダー矢印
    const distToHouse = house3dMinX - maxGarageX;
    if (distToHouse > 50) {
      const arrowGeo = new THREE.CylinderGeometry(14, 14, distToHouse, 8);
      arrowGeo.rotateZ(Math.PI / 2);
      const arrowMat = new THREE.MeshBasicMaterial({ color: 0x059669 });
      const arrowMesh = new THREE.Mesh(arrowGeo, arrowMat);
      arrowMesh.position.set((maxGarageX + house3dMinX) / 2, 20, (frontGarageZ + backGarageZ) / 2);
      siteGroup.add(arrowMesh);
    }
  }

  // 3. 道路離隔寸法スプライト
  const roadClearanceSprite = createTextSprite(`道路離隔: ${roadClearance}mm`, {
    bgColor: 'rgba(37, 99, 235, 0.95)',
    textColor: '#ffffff',
    borderColor: '#93c5fd',
    fontSize: 28
  });
  roadClearanceSprite.position.set(
    (minGarageX + maxGarageX) / 2,
    700,
    frontGarageZ + roadClearance / 2
  );
  siteGroup.add(roadClearanceSprite);
}
