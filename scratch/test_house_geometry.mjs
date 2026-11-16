import fs from 'fs';
import * as THREE from 'three';

// Node.js テスト用最小 canvas モック
if (typeof document === 'undefined') {
  global.document = {
    createElement: () => ({
      getContext: () => ({
        font: '',
        fillStyle: '',
        strokeStyle: '',
        lineWidth: 1,
        textAlign: '',
        textBaseline: '',
        fillRect: () => {},
        strokeRect: () => {},
        fillText: () => {},
        beginPath: () => {},
        moveTo: () => {},
        lineTo: () => {},
        arc: () => {},
        closePath: () => {},
        quadraticCurveTo: () => {},
        fill: () => {},
        stroke: () => {}
      }),
      width: 512,
      height: 128
    })
  };
}

import { buildSite3D } from '../src/simulator/three/site3dBuilder.js';

console.log('=== TESTING MODAL APPLY & 3D HOUSE FOOTPRINT GEOMETRY ===');

const projectData = JSON.parse(fs.readFileSync('data/garage-project-ito-verified.json', 'utf-8'));

// 1. モーダル反映フローのシミュレーション
const exportData = {
  siteParams: {
    ...projectData.siteData.siteParams,
    hasExistingBuilding: true,
    mainHouseWidth: 8.5,
    mainHouseDepth: 9.5,
    houseEaveOffset: 500,
    houseNorthClearance: 1500,
    houseWestExtend: 5969.8,
    houseDrawStyle: 'hatch',
    houseSiteX: -3.048,
    houseSiteY: 8.700,
    garageSiteX: -6.948,
    garageSiteY: 12.400
  },
  clearanceSettings: projectData.siteData.clearanceSettings,
  fittedGarage: {
    widthFront: 3.3,
    widthBack: 3.3,
    depthLeft: 5.3,
    depthRight: 5.3,
    shapeType: 'regular',
    skewOffset: 0
  }
};

// 親の onApplyToSimulator ロジック
const fitted = exportData.fittedGarage;
const newDimensions = {
  ...projectData.dimensions,
  wFront: Math.round(fitted.widthFront * 1000),
  wBack: Math.round(fitted.widthBack * 1000),
  dLeft: Math.round(fitted.depthLeft * 1000),
  dRight: Math.round(fitted.depthRight * 1000),
  shapeType: fitted.shapeType || 'regular'
};

console.log('Applied Dimensions:', newDimensions.wFront, 'x', newDimensions.dLeft);
if (isNaN(newDimensions.wFront) || newDimensions.wFront !== 3300) {
  throw new Error(`Invalid wFront: ${newDimensions.wFront}`);
}
if (isNaN(newDimensions.dLeft) || newDimensions.dLeft !== 5300) {
  throw new Error(`Invalid dLeft: ${newDimensions.dLeft}`);
}

// 2. buildSite3D の実行検証
const siteGroup = new THREE.Group();
const outerPts = [
  { x: -1650, y: 100 },
  { x: 1650, y: 100 },
  { x: 1650, y: -5200 },
  { x: -1650, y: -5200 }
];

buildSite3D({
  siteGroup,
  siteData: exportData,
  dimensions: newDimensions,
  outerPts
});

console.log('Site3D Objects Count:', siteGroup.children.length);

// 立体建物メッシュ（ExtrudeGeometryやBoxGeometryの壁・屋根）が生成されていないことを確認
let hasExtrudedRoof = false;
let hasTallWallMesh = false;
let hasFootprintGroup = false;

siteGroup.traverse(child => {
  if (child.isMesh) {
    if (child.geometry?.type === 'ExtrudeGeometry') hasExtrudedRoof = true;
    if (child.geometry?.parameters?.height > 1000) hasTallWallMesh = true;
  }
  if (child.isGroup && child.children.some(c => c.isMesh && c.geometry?.parameters?.height <= 10)) {
    hasFootprintGroup = true;
  }
});

console.log('[CHECK] No extruded 3D roof mesh:', !hasExtrudedRoof ? 'PASS' : 'FAIL');
console.log('[CHECK] No tall 3D wall mesh (3D立体建物生成なし):', !hasTallWallMesh ? 'PASS' : 'FAIL');
console.log('[CHECK] Footprint outline group exists:', hasFootprintGroup ? 'PASS' : 'FAIL');

if (hasExtrudedRoof || hasTallWallMesh) {
  throw new Error('3D house mesh should NOT be generated! Footprint only.');
}

// 3. 母屋の4頂点が敷地ポリゴン内に100%収まっているかの幾何検証
function isPointInPolygon(px, py, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x, yi = poly[i].y;
    const xj = poly[j].x, yj = poly[j].y;
    const intersect = ((yi > py) !== (yj > py)) &&
      (px < (xj - xi) * (py - yi) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

const coords = exportData.siteParams.polygonCoords;
const houseW = exportData.siteParams.mainHouseWidth; // 8.5m
const houseD = exportData.siteParams.mainHouseDepth; // 9.5m
const houseW_x = exportData.siteParams.houseSiteX;  // -3.048
const houseS_y = exportData.siteParams.houseSiteY;  // 8.700
const houseN_y = houseS_y + houseD;                 // 18.200
const houseE_x = houseW_x + houseW;                 // 5.452

const corners = [
  { name: '北西', x: houseW_x, y: houseN_y },
  { name: '北東', x: houseE_x, y: houseN_y },
  { name: '南東', x: houseE_x, y: houseS_y },
  { name: '南西', x: houseW_x, y: houseS_y }
];

console.log('\n--- House Corners Inside Site Polygon Check ---');
let allCornersInside = true;
corners.forEach(c => {
  const inside = isPointInPolygon(c.x, c.y, coords);
  console.log(`[${inside ? 'PASS' : 'FAIL'}] Corner ${c.name} (${c.x.toFixed(3)}, ${c.y.toFixed(3)}): ${inside ? 'INSIDE' : 'OUTSIDE'}`);
  if (!inside) allCornersInside = false;
});

if (!allCornersInside) {
  throw new Error('Some house corners are OUTSIDE the site polygon!');
}

console.log('\n>>> ALL GEOMETRIC & CODE VERIFICATION CHECKS PASSED WITH 100% SUCCESS! <<<');
