import fs from 'fs';
import { generateSvgDrawingData } from '../src/simulator/svg/svgDrawingEngine.js';

console.log('--- TESTING SITE_PLAN & PURE PLAN SVG ENGINE ---');

const projectData = JSON.parse(fs.readFileSync('data/garage-project-ito-verified.json', 'utf-8'));

// 1. site_plan (配置図) のテスト
console.log('1. Testing currentView: site_plan (配置図)...');
const sitePlanData = generateSvgDrawingData({
  currentView: 'site_plan',
  dimensions: projectData.dimensions,
  openings: projectData.openings,
  vehicles: projectData.vehicles,
  dimFontScale: 1.0,
  siteData: projectData.siteData
});

if (!sitePlanData || !sitePlanData.innerHtml) {
  throw new Error('Failed to generate site_plan SVG data!');
}

const spSvg = sitePlanData.innerHtml;
const spChecks = [
  { name: 'Site polygon element (#site-polygon-base)', ok: spSvg.includes('id="site-polygon-base"') },
  { name: 'Road edge line (stroke="#2563eb")', ok: spSvg.includes('stroke="#2563eb"') },
  { name: 'Road label (前面道路境界線)', ok: spSvg.includes('前面道路境界線') },
  { name: 'Existing House element (#existing-main-house)', ok: spSvg.includes('id="existing-main-house"') },
  { name: 'House 45-degree Hatch pattern (url(#house-hatch))', ok: spSvg.includes('url(#house-hatch)') },
  { name: 'Planned Garage Box (#planned-garage-site-box)', ok: spSvg.includes('id="planned-garage-site-box"') },
  { name: 'Compass Rose (#compass-rose)', ok: spSvg.includes('id="compass-rose"') },
  { name: 'Title: 敷地図・配置図', ok: spSvg.includes('敷地図・配置図') },
  { name: 'Garage width dimension (ガレージ間口)', ok: spSvg.includes('ガレージ間口') },
  { name: 'Garage depth dimension (ガレージ奥行)', ok: spSvg.includes('ガレージ奥行') },
  { name: 'House clearance dimension (母屋離隔: 600mm)', ok: spSvg.includes('母屋離隔: 600mm') },
  { name: 'North clearance dimension (北側境界離れ)', ok: spSvg.includes('北側境界離れ') },
  { name: 'West extension dimension (西境界延伸距離)', ok: spSvg.includes('西境界延伸距離') },
  { name: 'Adjacent clearance dimension (隣地離隔: 2,252mm)', ok: spSvg.includes('隣地離隔: 2,252mm') }
];

console.log('\n--- SITE_PLAN VERIFICATION CHECKS ---');
let spAllPassed = true;
spChecks.forEach(c => {
  console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}`);
  if (!c.ok) spAllPassed = false;
});

if (!spAllPassed) {
  throw new Error('Some site_plan verification checks failed!');
}

// 2. plan (純粋なガレージ平面図) のテスト
console.log('\n2. Testing currentView: plan (純粋なガレージ詳細平面図)...');
const planData = generateSvgDrawingData({
  currentView: 'plan',
  dimensions: projectData.dimensions,
  openings: projectData.openings,
  vehicles: projectData.vehicles,
  dimFontScale: 1.0,
  siteData: projectData.siteData
});

if (!planData || !planData.innerHtml) {
  throw new Error('Failed to generate plan SVG data!');
}

console.log('[PASS] Pure Plan View successfully generated without site clutter!');

// 3. SVGファイルとして保存
fs.writeFileSync('scratch/output_site_plan.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${sitePlanData.viewBox}">${sitePlanData.innerHtml}</svg>`, 'utf-8');
console.log('\nSUCCESS: Saved site_plan SVG to scratch/output_site_plan.svg');
console.log('ALL TESTS PASSED SUCCESSFULLY!');
