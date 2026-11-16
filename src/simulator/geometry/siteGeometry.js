/**
 * 敷地幾何計算・周り間寸法・配置計算ユーティリティ
 */

/**
 * 敷地ポリゴンの各境界辺の周り間（杭間ユークリッド距離 [m]）を計算
 * @param {Array<{no: number, x: number, y: number, isRoad?: boolean}>} coords 
 * @returns {Array<{fromNo: number, toNo: number, length: number, midX: number, midY: number, isRoad: boolean, angleDeg: number}>}
 */
export function calculateSitePerimeterEdges(coords = []) {
  if (!coords || coords.length < 2) return [];
  const edges = [];
  const n = coords.length;
  for (let i = 0; i < n; i++) {
    const p1 = coords[i];
    const p2 = coords[(i + 1) % n];
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy);
    const angleDeg = (Math.atan2(dy, dx) * 180 / Math.PI);
    edges.push({
      fromNo: p1.no ?? (i + 1),
      toNo: p2.no ?? ((i + 1) % n + 1),
      length: Number(len.toFixed(2)),
      midX: (p1.x + p2.x) / 2,
      midY: (p1.y + p2.y) / 2,
      isRoad: Boolean(p1.isRoad && p2.isRoad),
      angleDeg: Number(angleDeg.toFixed(1))
    });
  }
  return edges;
}

/**
 * 敷地境界線の主要角度（平行スナップ用）を取得
 */
export function getSiteSnapAngles(coords = []) {
  const edges = calculateSitePerimeterEdges(coords);
  
  // 1. 前面道路境界線の角度
  const roadEdge = edges.find(e => e.isRoad);
  let roadAngle = 0;
  if (roadEdge) {
    roadAngle = roadEdge.angleDeg;
    // -90〜90度に正規化
    while (roadAngle > 90) roadAngle -= 180;
    while (roadAngle < -90) roadAngle += 180;
  }

  // 2. 北側境界線（No.1-2 または No.2-3）の角度
  const northEdge = edges.find(e => (e.fromNo === 1 && e.toNo === 2) || (e.fromNo === 2 && e.toNo === 3));
  let northAngle = 0;
  if (northEdge) {
    northAngle = northEdge.angleDeg;
    while (northAngle > 90) northAngle -= 180;
    while (northAngle < -90) northAngle += 180;
  }

  // 3. 西側隣地境界線（No.3-4 または No.4-5）の角度
  const westEdge = edges.find(e => (e.fromNo === 3 && e.toNo === 4) || (e.fromNo === 4 && e.toNo === 5));
  let westAngle = 0;
  if (westEdge) {
    westAngle = westEdge.angleDeg;
    while (westAngle > 90) westAngle -= 180;
    while (westAngle < -90) westAngle += 180;
  }

  return {
    roadAngle: Number(roadAngle.toFixed(1)),
    northAngle: Number(northAngle.toFixed(1)),
    westAngle: Number(westAngle.toFixed(1)),
    houseAngle: 0.0 // 母屋平行（基準0度）
  };
}

/**
 * 母屋の敷地座標（メートル）を厳密算出
 * （四方の境界線離れ、四方の端点No距離、絶対座標ドラッグに対応）
 */
export function calculateMainHouseSiteBounds({
  siteParams,
  coords = []
}) {
  const houseW = siteParams?.mainHouseWidth || 8.5;
  const houseD = siteParams?.mainHouseDepth || 9.5;
  const poly = coords.length >= 3 ? coords : (siteParams?.polygonCoords || []);

  const xs = poly.map(c => c.x);
  const ys = poly.map(c => c.y);
  const minX = xs.length > 0 ? Math.min(...xs) : -15.0;
  const maxX = xs.length > 0 ? Math.max(...xs) : 15.0;
  const minY = ys.length > 0 ? Math.min(...ys) : -15.0;
  const maxY = ys.length > 0 ? Math.max(...ys) : 19.7;

  let westX, eastX, northY, southY;

  // 母屋の絶対座標が直接指定されている場合（キャンバスドラッグ等）
  if (siteParams?.houseSiteX !== undefined && siteParams?.houseSiteY !== undefined) {
    westX = siteParams.houseSiteX;
    southY = siteParams.houseSiteY;
    eastX = westX + houseW;
    northY = southY + houseD;
  } else {
    // 1. 南北方向の位置決め（北側境界離れ or 南側境界離れ）
    const northClearanceM = (siteParams?.houseNorthClearance ?? 1500) / 1000.0;
    const southClearanceM = (siteParams?.houseSouthClearance ?? 1500) / 1000.0;
    const yRef = siteParams?.houseYRef || 'north'; // 'north' | 'south'

    if (yRef === 'south') {
      southY = minY + southClearanceM;
      northY = southY + houseD;
    } else {
      northY = maxY - northClearanceM;
      southY = northY - houseD;
    }

    // 2. 東西方向の位置決め（西境界離れ or 東境界離れ or 端点No基準 or 西延伸）
    const xRef = siteParams?.houseXRef || 'west_clearance'; // 'west_clearance' | 'east_clearance' | 'corner_pt' | 'west_extend'
    const westClearanceM = (siteParams?.houseWestClearance ?? 1500) / 1000.0;
    const eastClearanceM = (siteParams?.houseEastClearance ?? 1500) / 1000.0;
    const westExtendM = (siteParams?.houseWestExtend ?? 5969.8) / 1000.0;

    if (xRef === 'west_clearance') {
      westX = minX + westClearanceM;
      eastX = westX + houseW;
    } else if (xRef === 'east_clearance') {
      eastX = maxX - eastClearanceM;
      westX = eastX - houseW;
    } else if (xRef === 'corner_pt' && siteParams?.houseCornerPtNo) {
      const cornerPt = poly.find(c => c.no === siteParams.houseCornerPtNo) || poly[0] || { x: minX, y: maxY };
      const offXM = (siteParams?.houseCornerOffsetX ?? 0) / 1000.0;
      const offYM = (siteParams?.houseCornerOffsetY ?? 0) / 1000.0;
      westX = cornerPt.x + offXM;
      eastX = westX + houseW;
      northY = cornerPt.y + offYM;
      southY = northY - houseD;
    } else {
      // 従来のNo.3延伸互換（旧データ対応）
      const westRef = poly.find(c => c.no === 3) || poly[0] || { x: minX, y: maxY };
      westX = westRef.x + westExtendM;
      eastX = westX + houseW;
    }
  }

  return {
    northY,
    southY,
    westX,
    eastX,
    houseW,
    houseD,
    corners: [
      { name: '北西', x: westX, y: northY },
      { name: '北東', x: eastX, y: northY },
      { name: '南東', x: eastX, y: southY },
      { name: '南西', x: westX, y: southY }
    ]
  };
}

/**
 * ガレージの敷地座標（メートル）および回転後の4頂点を厳密算出
 * （SitePlanAiModalでのドラッグ・配置基準・台形寸法を100%忠実に反映）
 */
export function calculateGarageSiteBounds({
  siteParams,
  clearanceSettings,
  dimensions,
  coords = []
}) {
  const houseBounds = calculateMainHouseSiteBounds({ siteParams, coords });
  const hasHouse = Boolean(siteParams?.hasExistingBuilding);

  const garageW = (dimensions?.wFront ?? 3300) / 1000.0;
  const garageWBack = (dimensions?.wBack ?? dimensions?.wFront ?? 3300) / 1000.0;
  const garageD = (dimensions?.dLeft ?? 5300) / 1000.0;
  const garageDRight = (dimensions?.dRight ?? dimensions?.dLeft ?? 5300) / 1000.0;
  const isTrapezoid = dimensions?.shapeType === 'trapezoid';

  const existingClearanceM = (clearanceSettings?.existingClearance ?? 60) / 100.0;
  const garageShiftYM = (siteParams?.garageShiftYMm ?? 0) / 1000.0;
  const garageShiftXM = (siteParams?.garageShiftXMm ?? 0) / 1000.0;
  const garageRotDeg = siteParams?.garageRotDeg ?? siteParams?.rotationDeg ?? 0;

  let garageEastX, garageWestX, garageNorthY, garageSouthY;
  let centerX, centerY;

  if (siteParams?.garageCenterX !== undefined && siteParams?.garageCenterY !== undefined) {
    // ★ SitePlanAiModal でドラッグ/配置決定された中心座標を直接使用！
    centerX = siteParams.garageCenterX;
    centerY = siteParams.garageCenterY;
    garageWestX = centerX - garageW / 2.0;
    garageEastX = centerX + garageW / 2.0;
    garageNorthY = centerY + garageD / 2.0;
    garageSouthY = centerY - garageD / 2.0;
  } else if (siteParams?.garageSiteX !== undefined && siteParams?.garageSiteY !== undefined) {
    // ★ 南西角座標が指定されている場合
    garageWestX = siteParams.garageSiteX;
    garageEastX = garageWestX + garageW;
    garageSouthY = siteParams.garageSiteY;
    garageNorthY = garageSouthY + garageD;
    centerX = (garageWestX + garageEastX) / 2.0;
    centerY = (garageNorthY + garageSouthY) / 2.0;
  } else if (hasHouse) {
    // デフォルト（母屋西壁配置）
    garageEastX = houseBounds.westX - existingClearanceM + garageShiftXM;
    garageWestX = garageEastX - garageW;
    garageNorthY = houseBounds.northY - 0.5 + garageShiftYM;
    garageSouthY = garageNorthY - garageD;
    centerX = (garageWestX + garageEastX) / 2.0;
    centerY = (garageNorthY + garageSouthY) / 2.0;
  } else {
    const poly = coords.length >= 3 ? coords : (siteParams?.polygonCoords || []);
    const xs = poly.map(c => c.x);
    const ys = poly.map(c => c.y);
    const maxX = xs.length > 0 ? Math.max(...xs) : 5.0;
    const maxY = ys.length > 0 ? Math.max(...ys) : 19.7;

    garageEastX = maxX - 2.0 + garageShiftXM;
    garageWestX = garageEastX - garageW;
    garageNorthY = maxY - 2.0 + garageShiftYM;
    garageSouthY = garageNorthY - garageD;
    centerX = (garageWestX + garageEastX) / 2.0;
    centerY = (garageNorthY + garageSouthY) / 2.0;
  }

  // 回転計算（中心点周り）
  const rad = (garageRotDeg * Math.PI) / 180.0;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  const rotateOffset = (rx, ry) => ({
    x: centerX + (rx * cos - ry * sin),
    y: centerY + (rx * sin + ry * cos)
  });

  let cNW, cNE, cSE, cSW;
  if (isTrapezoid) {
    // 台形・一部斜め壁: 正面幅、背面幅、左右奥行きを厳密反映
    cNW = rotateOffset(-garageWBack / 2.0, garageD / 2.0);
    cNE = rotateOffset(garageWBack / 2.0, garageDRight / 2.0);
    cSE = rotateOffset(garageW / 2.0, -garageDRight / 2.0);
    cSW = rotateOffset(-garageW / 2.0, -garageD / 2.0);
  } else {
    // 矩形
    const halfW = garageW / 2.0;
    const halfD = garageD / 2.0;
    cNW = rotateOffset(-halfW, halfD);
    cNE = rotateOffset(halfW, halfD);
    cSE = rotateOffset(halfW, -halfD);
    cSW = rotateOffset(-halfW, -halfD);
  }

  return {
    westX: garageWestX,
    eastX: garageEastX,
    northY: garageNorthY,
    southY: garageSouthY,
    centerX,
    centerY,
    garageW,
    garageD,
    garageRotDeg,
    corners: [
      { name: '北西', x: cNW.x, y: cNW.y },
      { name: '北東', x: cNE.x, y: cNE.y },
      { name: '南東', x: cSE.x, y: cSE.y },
      { name: '南西', x: cSW.x, y: cSW.y }
    ]
  };
}
