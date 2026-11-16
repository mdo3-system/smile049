import { generateSvgDrawingData } from '../src/simulator/svg/svgDrawingEngine.js';
import { ITO_COORDS } from '../src/components/SitePlanAiModal.jsx';

console.log('--- STARTING SELF-TEST: SVG DRAWING ENGINE WITH POLYGON ---');

const testDimensions = {
  wFront: 3300,
  wBack: 3300,
  dLeft: 5300,
  dRight: 5300,
  eaveHeight: 2800,
  foundationHeight: 300,
  roofSlope: 1.5,
  slopeDirection: 'front-to-back',
  shapeType: 'regular',
  skewOffset: 0
};

const testSiteData = {
  siteParams: {
    roadWidth: 6.8,
    backWidth: 7.5,
    depthLeft: 10.5,
    depthRight: 11.2,
    skewAngle: 0.0,
    hasExistingBuilding: true,
    existingBuildingPos: 'right',
    mainHouseWidth: 9.7,
    mainHouseDepth: 10.745,
    polygonCoords: ITO_COORDS,
    siteArea: 401.95,
    effectiveArea: 353.47,
    placementReference: 'building',
    garageSiteX: -4.9,
    garageSiteY: 9.7
  },
  clearanceSettings: {
    roadClearance: 20,
    existingClearance: 60,
    boundaryMode: 'limit30',
    adjacentClearance: 40
  },
  fittedGarage: {
    widthFront: 3.3,
    widthBack: 3.3,
    depthLeft: 5.3,
    depthRight: 5.3,
    shapeType: 'regular',
    skewOffset: 0
  }
};

const result = generateSvgDrawingData({
  currentView: 'plan',
  dimensions: testDimensions,
  openings: [
    { id: 1, wall: 'front', type: 'shutter', width: 2700, height: 2400, topHeightGL: 2450, clearanceLeft: 300 }
  ],
  vehicles: [],
  dimFontScale: 1.0,
  siteData: testSiteData
});

console.log('ViewBox:', result.viewBox);

const checks = [
  { name: 'site-polygon-base exists', passed: result.innerHtml.includes('id="site-polygon-base"') },
  { name: 'Front road boundary exists', passed: result.innerHtml.includes('前面道路境界線') },
  { name: 'Stake No.1 exists', passed: result.innerHtml.includes('No.1') },
  { name: 'Stake No.6 (Road) exists', passed: result.innerHtml.includes('No.6') },
  { name: 'Stake No.20 exists', passed: result.innerHtml.includes('No.20') },
  { name: 'Existing main house exists', passed: result.innerHtml.includes('既存母屋 (2階建住宅)') },
  { name: 'House clearance dimension (600mm) exists', passed: result.innerHtml.includes('母屋離隔: 600mm') },
  { name: 'Adjacent clearance dimension (400mm) exists', passed: result.innerHtml.includes('隣地離隔: 400mm') }
];

let allPassed = true;
checks.forEach(c => {
  console.log(`[${c.passed ? 'PASS' : 'FAIL'}] ${c.name}`);
  if (!c.passed) allPassed = false;
});

if (allPassed) {
  console.log('--- ALL SELF-TEST CHECKS PASSED SUCCESSFULLY! ---');
} else {
  console.error('--- SOME CHECKS FAILED! ---');
  process.exit(1);
}
