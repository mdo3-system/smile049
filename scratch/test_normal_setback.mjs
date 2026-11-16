function isPointInPolygon(x, y, poly) {
  if (!poly || poly.length < 3) return true;
  let inside = false;
  const n = poly.length;
  let p1 = poly[0];
  for (let i = 1; i <= n; i++) {
    const p2 = poly[i % n];
    if (y > Math.min(p1.y, p2.y)) {
      if (y <= Math.max(p1.y, p2.y)) {
        if (x <= Math.max(p1.x, p2.x)) {
          let xinters = x;
          if (p1.y !== p2.y) {
            xinters = (y - p1.y) * (p2.x - p1.x) / (p2.y - p1.y) + p1.x;
          }
          if (p1.x === p2.x || x <= xinters) {
            inside = !inside;
          }
        }
      }
    }
    p1 = p2;
  }
  return inside;
}

const DRAWINGS = [
  {
    name: '配置図求積図20220511.pdf',
    label: '実測132.39㎡ (整形・北道路接道)',
    coords: [
      { no: 1, x: 13.924, y: 3.347, isRoad: true },
      { no: 2, x: 2.713, y: 3.347, isRoad: true },
      { no: 3, x: 2.713, y: -8.279, isRoad: false },
      { no: 4, x: 14.278, y: -8.279, isRoad: false }
    ],
    garageTest: {
      ref: 'road',
      shape: 'regular',
      wFront: 3.3, wBack: 3.3, dLeft: 5.3, dRight: 5.3,
      setback: 0.6, offset: 0.0
    }
  },
  {
    name: '配置矩計図20170509.pdf',
    label: '実測221.06㎡ (角地台形敷地・西接道)',
    coords: [
      { no: 1, x: 0.000, y: 0.000, isRoad: true },
      { no: 2, x: 2.213, y: -13.114, isRoad: true },
      { no: 3, x: 17.732, y: -13.297, isRoad: false },
      { no: 4, x: 17.975, y: 0.000, isRoad: false }
    ],
    garageTest: {
      ref: 'road',
      shape: 'regular',
      wFront: 3.3, wBack: 3.3, dLeft: 5.3, dRight: 5.3,
      setback: 0.5, offset: 0.0
    }
  },
  {
    name: '配置図求積図20260115.pdf',
    label: '実測300.03㎡ (6点求積 変形地・南接道)',
    coords: [
      { no: 1, x: -0.319, y: 26.245, isRoad: false },
      { no: 2, x: -11.870, y: 26.245, isRoad: false },
      { no: 3, x: -12.884, y: 0.050, isRoad: true },
      { no: 4, x: -5.884, y: 1.419, isRoad: true },
      { no: 5, x: -3.755, y: 1.892, isRoad: true },
      { no: 6, x: -0.320, y: 2.634, isRoad: false }
    ],
    garageTest: {
      ref: 'road',
      shape: 'trapezoid',
      wFront: 3.6, wBack: 3.2, dLeft: 5.5, dRight: 5.2,
      setback: 0.8, offset: 0.0
    }
  },
  {
    name: '配置求積図20220224.pdf',
    label: '実測241.00㎡ (7点求積 隅欠き・南接道)',
    coords: [
      { no: 1, x: 16.573, y: -21.509, isRoad: true },
      { no: 2, x: 16.572, y: -2.189, isRoad: false },
      { no: 3, x: 5.360, y: -2.190, isRoad: false },
      { no: 4, x: 5.361, y: -2.591, isRoad: false },
      { no: 5, x: 5.361, y: -4.434, isRoad: false },
      { no: 6, x: 3.860, y: -4.434, isRoad: false },
      { no: 7, x: 3.860, y: -21.317, isRoad: true }
    ],
    garageTest: {
      ref: 'road',
      shape: 'regular',
      wFront: 3.3, wBack: 3.3, dLeft: 5.3, dRight: 5.3,
      setback: 0.5, offset: 0.0
    }
  }
];

console.log('=== 接道法線ベクトルによる道路基準配置テスト ===\n');

DRAWINGS.forEach((draw) => {
  const coords = draw.coords;
  const xs = coords.map(c => c.x);
  const ys = coords.map(c => c.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  
  // 敷地の幾何学的重心 (Polygon Centroid) またはバウンディング中心
  const centerSiteX = (minX + maxX) / 2.0;
  const centerSiteY = (minY + maxY) / 2.0;

  // 道路接道辺の抽出
  const roadEdges = [];
  for (let j = 0; j < coords.length; j++) {
    const p1 = coords[j];
    const p2 = coords[(j + 1) % coords.length];
    if (p1.isRoad && p2.isRoad) {
      roadEdges.push({ p1, p2, midX: (p1.x + p2.x) / 2, midY: (p1.y + p2.y) / 2 });
    }
  }
  const priRoad = roadEdges[0] || {
    p1: { x: minX, y: minY },
    p2: { x: maxX, y: minY },
    midX: centerSiteX,
    midY: minY
  };

  // 道路接道ベクトルの計算
  const edx = priRoad.p2.x - priRoad.p1.x;
  const edy = priRoad.p2.y - priRoad.p1.y;
  const edgeLen = Math.sqrt(edx * edx + edy * edy) || 1.0;
  // 接道に沿う単位ベクトル (uX, uY)
  const uX = edx / edgeLen;
  const uY = edy / edgeLen;

  // 接道に直角な法線候補 2通り
  const n1X = -uY;
  const n1Y = uX;
  const n2X = uY;
  const n2Y = -uX;

  // 敷地中心 (centerSiteX, centerSiteY) に向かう方向の内積を比較し、敷地内向き法線 (inX, inY) を選択
  const toCenterX = centerSiteX - priRoad.midX;
  const toCenterY = centerSiteY - priRoad.midY;
  const dot1 = n1X * toCenterX + n1Y * toCenterY;
  const inX = dot1 >= 0 ? n1X : n2X;
  const inY = dot1 >= 0 ? n1Y : n2Y;

  const gt = draw.garageTest;
  const avgW = (gt.wFront + gt.wBack) / 2.0;
  const avgD = (gt.dLeft + gt.dRight) / 2.0;

  // 配置中心：接道中間点 + 接道沿いオフセット + 敷地内向きセットバック
  const gCenterX = priRoad.midX + (uX * gt.offset) + (inX * (gt.setback + avgD / 2.0));
  const gCenterY = priRoad.midY + (uY * gt.offset) + (inY * (gt.setback + avgD / 2.0));

  // ガレージの向き（道路辺の角度に沿わせるか、あるいは水平か）
  // ここでは道路法線ベクトルに合わせてガレージの奥行き方向を inX, inY、幅方向を uX, uY に回転配置
  // ptFrontMid = gCenter - normal * (avgD / 2)
  // 頂点 NW, NE, SE, SW
  const halfWF = gt.wFront / 2.0;
  const halfWB = gt.wBack / 2.0;
  const halfDL = gt.dLeft / 2.0;
  const halfDR = gt.dRight / 2.0;

  // 法線方向をガレージの「前→後」軸、接道方向をガレージの「左→右」軸として配置
  const ptSW = { x: gCenterX - (uX * halfWF) - (inX * halfDL), y: gCenterY - (uY * halfWF) - (inY * halfDL) };
  const ptSE = { x: gCenterX + (uX * halfWF) - (inX * halfDR), y: gCenterY + (uY * halfWF) - (inY * halfDR) };
  const ptNE = { x: gCenterX + (uX * halfWB) + (inX * halfDR), y: gCenterY + (uY * halfWB) + (inY * halfDR) };
  const ptNW = { x: gCenterX - (uX * halfWB) + (inX * halfDL), y: gCenterY - (uY * halfWB) + (inY * halfDL) };

  const corners = [ptNW, ptNE, ptSE, ptSW];
  const isInside = corners.every(c => isPointInPolygon(c.x, c.y, coords));

  console.log(`【${draw.name}】`);
  console.log(`  接道ベクトル: (${edx.toFixed(2)}, ${edy.toFixed(2)}), 敷地内向き法線: (${inX.toFixed(2)}, ${inY.toFixed(2)})`);
  console.log(`  ガレージ配置中心: (${gCenterX.toFixed(2)}, ${gCenterY.toFixed(2)})`);
  console.log(`  4頂点判定結果: ${isInside ? '✅ 敷地内に完全収容！' : '❌ はみ出し'}`);
  if (!isInside) {
    corners.forEach((c, idx) => {
      console.log(`    頂点${idx}: (${c.x.toFixed(2)}, ${c.y.toFixed(2)}) inside=${isPointInPolygon(c.x, c.y, coords)}`);
    });
  }
  console.log('');
});
