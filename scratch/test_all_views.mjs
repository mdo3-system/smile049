import fs from 'fs';
import { generateSvgDrawingData } from '../src/simulator/svg/svgDrawingEngine.js';

console.log('=== COMPREHENSIVE TEST OF ALL DRAWING VIEWS & SITE PLAN ===');

const projectData = JSON.parse(fs.readFileSync('data/garage-project-ito-verified.json', 'utf-8'));

const views = [
  { id: 'site_plan', name: '配置図' },
  { id: 'plan', name: '詳細平面図' },
  { id: 'front-elev', name: '正立面図' },
  { id: 'back-elev', name: '裏立面図' },
  { id: 'left-elev', name: '左側立面図' },
  { id: 'right-elev', name: '右側立面図' }
];

let allOk = true;

for (const v of views) {
  try {
    const res = generateSvgDrawingData({
      currentView: v.id,
      dimensions: projectData.dimensions,
      openings: projectData.openings,
      vehicles: projectData.vehicles,
      dimFontScale: 1.0,
      siteData: projectData.siteData
    });

    if (!res || !res.viewBox || !res.innerHtml) {
      console.error(`[FAIL] ${v.name} (${v.id}): Empty result!`);
      allOk = false;
      continue;
    }

    if (res.viewBox.includes('NaN')) {
      console.error(`[FAIL] ${v.name} (${v.id}): viewBox contains NaN! (${res.viewBox})`);
      allOk = false;
      continue;
    }

    console.log(`[PASS] ${v.name} (${v.id}): viewBox="${res.viewBox}", innerHtmlLength=${res.innerHtml.length}`);

    // ファイル書き出し確認
    if (v.id === 'site_plan') {
      fs.writeFileSync('scratch/output_site_plan.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${res.viewBox}">${res.innerHtml}</svg>`, 'utf-8');
    } else if (v.id === 'plan') {
      fs.writeFileSync('scratch/output_pure_plan.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${res.viewBox}">${res.innerHtml}</svg>`, 'utf-8');
    }
  } catch (err) {
    console.error(`[ERROR] ${v.name} (${v.id}):`, err);
    allOk = false;
  }
}

if (!allOk) {
  process.exit(1);
} else {
  console.log('\n>>> ALL 6 DRAWING VIEWS PASSED VERIFICATION WITH ZERO ERRORS! <<<');
}
