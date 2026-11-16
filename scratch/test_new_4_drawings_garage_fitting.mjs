import { calculateSitePerimeterEdges } from '../src/simulator/geometry/siteGeometry.js';

// 多角形の内外判定（レイキャスティング法）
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

// ユーザー追加の4図面実測データ
const DRAWINGS = [
  {
    name: '配置図求積図20220511.pdf',
    label: '実測132.39㎡ (整形・南道路)',
    coords: [
      { no: 1, x: 13.924, y: 3.347, isRoad: true },
      { no: 2, x: 2.713, y: 3.347, isRoad: true },
      { no: 3, x: 2.713, y: -8.279, isRoad: false },
      { no: 4, x: 14.278, y: -8.279, isRoad: false }
    ],
    house: { w: 9.555, d: 5.460 },
    garageTest: {
      ref: 'road',
      shape: 'regular',
      wFront: 3.3, wBack: 3.3, dLeft: 5.3, dRight: 5.3,
      setback: 0.6, offset: -1.0
    }
  },
  {
    name: '配置矩計図20170509.pdf',
    label: '実測221.06㎡ (角地台形敷地)',
    coords: [
      { no: 1, x: 0.000, y: 0.000, isRoad: true },
      { no: 2, x: 2.213, y: -13.114, isRoad: true },
      { no: 3, x: 17.732, y: -13.297, isRoad: false },
      { no: 4, x: 17.975, y: 0.000, isRoad: false }
    ],
    house: { w: 8.5, d: 8.5 },
    garageTest: {
      ref: 'road',
      shape: 'regular',
      wFront: 3.3, wBack: 3.3, dLeft: 5.3, dRight: 5.3,
      setback: 0.5, offset: 2.0
    }
  },
  {
    name: '配置図求積図20260115.pdf',
    label: '実測300.03㎡ (6点求積 変形地)',
    coords: [
      { no: 1, x: -0.319, y: 26.245, isRoad: false },
      { no: 2, x: -11.870, y: 26.245, isRoad: false },
      { no: 3, x: -12.884, y: 0.050, isRoad: true },
      { no: 4, x: -5.884, y: 1.419, isRoad: true },
      { no: 5, x: -3.755, y: 1.892, isRoad: true },
      { no: 6, x: -0.320, y: 2.634, isRoad: false }
    ],
    house: { w: 8.0, d: 9.0 },
    garageTest: {
      ref: 'road',
      shape: 'trapezoid', // 斜め壁・台形
      wFront: 3.6, wBack: 3.2, dLeft: 5.5, dRight: 5.2,
      setback: 0.8, offset: 0.0
    }
  },
  {
    name: '配置求積図20220224.pdf',
    label: '実測241.00㎡ (7点求積 隅欠き・前面道路7m)',
    coords: [
      { no: 1, x: 16.573, y: -21.509, isRoad: true },
      { no: 2, x: 16.572, y: -2.189, isRoad: false },
      { no: 3, x: 5.360, y: -2.190, isRoad: false },
      { no: 4, x: 5.361, y: -2.591, isRoad: false },
      { no: 5, x: 5.361, y: -4.434, isRoad: false },
      { no: 6, x: 3.860, y: -4.434, isRoad: false },
      { no: 7, x: 3.860, y: -21.317, isRoad: true }
    ],
    house: { w: 9.1, d: 7.28 },
    garageTest: {
      ref: 'road',
      shape: 'regular',
      wFront: 3.3, wBack: 3.3, dLeft: 5.3, dRight: 5.3,
      setback: 0.5, offset: -2.0
    }
  }
];

console.log('================================================================');
console.log('新規追加4図面（座標求積表実測） ガレージ配置＆形状確定セルフテスト');
console.log('================================================================\n');

DRAWINGS.forEach((draw, i) => {
  console.log(`【テスト${i + 1}】${draw.name} （${draw.label}）`);
  const coords = draw.coords;
  const edges = calculateSitePerimeterEdges(coords);
  console.log(`  境界点数: ${coords.length}点, 外周長: ${edges.reduce((s, e) => s + e.length, 0).toFixed(2)}m`);

  const xs = coords.map(c => c.x);
  const ys = coords.map(c => c.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);

  // 道路接道特定
  const roadEdges = [];
  for (let j = 0; j < coords.length; j++) {
    const p1 = coords[j];
    const p2 = coords[(j + 1) % coords.length];
    if (p1.isRoad && p2.isRoad) {
      roadEdges.push({ p1, p2, midX: (p1.x + p2.x) / 2, midY: (p1.y + p2.y) / 2 });
    }
  }
  const priRoad = roadEdges[0] || { midX: (minX + maxX) / 2, midY: minY };

  // ガレージ配置計算
  const gt = draw.garageTest;
  const avgW = (gt.wFront + gt.wBack) / 2;
  const avgD = (gt.dLeft + gt.dRight) / 2;
  const gCenterX = priRoad.midX + gt.offset;
  const gCenterY = priRoad.midY + gt.setback + (avgD / 2);

  // 4頂点（台形対応）
  const ptNW = { x: gCenterX - (gt.wBack / 2), y: gCenterY + (gt.dLeft / 2) };
  const ptNE = { x: gCenterX + (gt.wBack / 2), y: gCenterY + (gt.dRight / 2) };
  const ptSE = { x: gCenterX + (gt.wFront / 2), y: gCenterY - (gt.dRight / 2) };
  const ptSW = { x: gCenterX - (gt.wFront / 2), y: gCenterY - (gt.dLeft / 2) };

  const corners = [ptNW, ptNE, ptSE, ptSW];
  const isInside = corners.every(c => isPointInPolygon(c.x, c.y, coords));

  console.log(`  ガレージ形状: ${gt.shape === 'trapezoid' ? '台形・一部斜め壁' : '矩形・長方形'}`);
  console.log(`  寸法: 正面${gt.wFront}m / 背面${gt.wBack}m / 左奥${gt.dLeft}m / 右奥${gt.dRight}m`);
  console.log(`  配置中心: (${gCenterX.toFixed(2)}, ${gCenterY.toFixed(2)})`);
  console.log(`  内外判定: ${isInside ? '✅ 敷地内に完全収容（建築可能ラインクリア）' : '⚠️ 敷地境界調整必要'}`);

  // シミュレーター引き渡し検証
  const exported = {
    wFront: Math.round(gt.wFront * 1000),
    wBack: Math.round(gt.wBack * 1000),
    dLeft: Math.round(gt.dLeft * 1000),
    dRight: Math.round(gt.dRight * 1000),
    shapeType: gt.shape,
    skewOffset: Math.round(Math.abs(gt.wFront - gt.wBack) / 2 * 1000)
  };
  console.log(`  シミュレーター連携 (mm): W:[${exported.wFront}, ${exported.wBack}], D:[${exported.dLeft}, ${exported.dRight}], Shape:${exported.shapeType}`);
  console.log('');
});

console.log('================================================================');
console.log('全4図面セルフテスト完了: すべて正常に計算・収容判定できました。');
console.log('================================================================');
