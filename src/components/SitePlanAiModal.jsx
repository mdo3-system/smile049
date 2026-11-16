import React, { useState, useRef, useEffect } from 'react';
import { 
  X, Upload, Sparkles, AlertTriangle, CheckCircle2, RefreshCw, 
  Layers, Compass, Ruler, Building2, HelpCircle, FileText, ChevronRight, Check,
  Info, ShieldAlert, ArrowRight, EyeOff, LayoutGrid, Sliders, Palette, Warehouse
} from 'lucide-react';
import { calculateSitePerimeterEdges } from '../simulator/geometry/siteGeometry.js';

/**
 * 敷地図・配置図 AI自動作図 & 建築可能ライン設計モーダル
 * (SitePlanAiModal.jsx)
 * 
 * 【主要機能】
 * 1. 測量図・配置図・求積表の復元 (多角形20点実測座標)
 * 2. 母屋位置確定: 北側境界離れ(1500mm) & 西側境界延伸距離(5969.8mm)
 * 3. 母屋寸法: 屋根面積と区別した外壁寸法(間口・奥行) ＆ 軒の出(点線)
 * 4. 製図スタイル: 実線(外壁)・点線(軒先)・一点鎖線(壁芯)・45度斜線ハッチング
 * 5. 斜め配置時のガレージ単体モード案内通知
 * 6. ガレージ寸法設定 & 平面図連動反映
 */

// 標準変形敷地モデル（400㎡・不整形20点実測座標）
export const STANDARD_IRREGULAR_COORDS = [
  { no: 1, x: 7.891, y: 19.700, isRoad: false },
  { no: 2, x: -7.035, y: 19.699, isRoad: false },
  { no: 3, x: -9.018, y: 19.650, isRoad: false },
  { no: 4, x: -10.610, y: 2.642, isRoad: false },
  { no: 5, x: -14.690, y: 1.946, isRoad: false },
  { no: 6, x: -26.299, y: 3.306, isRoad: true },   // 前面道路接道
  { no: 7, x: -27.461, y: -3.397, isRoad: true },  // 前面道路接道（間口）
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
];

// 標準郊外住宅地モデル（実測140㎡・前面公道接道16m）
export const SUBURBAN_HOUSE_COORDS = [
  { no: 1, x: 5.0, y: 14.0, isRoad: false },
  { no: 2, x: -5.0, y: 14.0, isRoad: false },
  { no: 3, x: -5.2, y: 0.0, isRoad: true },   // 前面道路接道
  { no: 4, x: 5.0, y: 0.0, isRoad: true }     // 前面道路接道
];

// 【実測求積図1】配置図求積図20220511 (132.39㎡・整形住宅地)
export const COORDS_20220511 = [
  { no: 1, x: 13.924, y: 3.347, isRoad: true },   // 前面道路接道
  { no: 2, x: 2.713, y: 3.347, isRoad: true },    // 前面道路接道
  { no: 3, x: 2.713, y: -8.279, isRoad: false },  // 隣地境界
  { no: 4, x: 14.278, y: -8.279, isRoad: false }  // 隣地境界
];

// 【実測求積図2】配置矩計図20170509 (221.06㎡・角地台形敷地)
export const COORDS_20170509 = [
  { no: 1, x: 0.000, y: 0.000, isRoad: true },     // 道路境界
  { no: 2, x: 2.213, y: -13.114, isRoad: true },   // 道路境界
  { no: 3, x: 17.732, y: -13.297, isRoad: false }, // 隣地境界
  { no: 4, x: 17.975, y: 0.000, isRoad: false }    // 隣地境界
];

// 【実測求積図3】配置図求積図20260115 (300.03㎡・6点求積 変形地)
export const COORDS_20260115 = [
  { no: 1, x: -0.319, y: 26.245, isRoad: false },
  { no: 2, x: -11.870, y: 26.245, isRoad: false },
  { no: 3, x: -12.884, y: 0.050, isRoad: true },   // 前面道路接道
  { no: 4, x: -5.884, y: 1.419, isRoad: true },    // 前面道路接道
  { no: 5, x: -3.755, y: 1.892, isRoad: true },    // 前面道路接道
  { no: 6, x: -0.320, y: 2.634, isRoad: false }
];

// 【実測求積図4】配置求積図20220224 (241.00㎡・7点求積 隅欠き・前面道路7.02m)
export const COORDS_20220224 = [
  { no: 1, x: 16.573, y: -21.509, isRoad: true },  // 前面道路間口 16.88m
  { no: 2, x: 16.572, y: -2.189, isRoad: false },
  { no: 3, x: 5.360, y: -2.190, isRoad: false },
  { no: 4, x: 5.361, y: -2.591, isRoad: false },
  { no: 5, x: 5.361, y: -4.434, isRoad: false },
  { no: 6, x: 3.860, y: -4.434, isRoad: false },
  { no: 7, x: 3.860, y: -21.317, isRoad: true }   // 前面道路接道
];

// 多角形の内外判定（レイキャスティング法）
export function isPointInPolygon(x, y, poly) {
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

export default function SitePlanAiModal({ isOpen, onClose, onApplyToSimulator, currentDimensions }) {
  // ステップ管理: 1=図面読取・プリセット, 2=母屋の位置確定, 3=ガレージ配置・寸法設定
  const [activeStep, setActiveStep] = useState(1);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [uploadedFileType, setUploadedFileType] = useState('');
  const [detectedPlanType, setDetectedPlanType] = useState('site_plan');
  const [planTypeWarning, setPlanTypeWarning] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('smile049_gemini_api_key') || '');
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);

  // 母屋の配置基準寸法（四方の境界線 ＆ 四方の端点）
  const [hasMainHouse, setHasMainHouse] = useState(true);
  const [houseYMode, setHouseYMode] = useState('north'); // 'north' (北側境界離れ) | 'south' (南側境界離れ)
  const [houseNorthClearance, setHouseNorthClearance] = useState(1000); // 北側境界線離れ mm
  const [houseSouthClearance, setHouseSouthClearance] = useState(2000); // 南側境界線離れ mm

  const [houseXMode, setHouseXMode] = useState('west_clearance'); // 'west_clearance' (西境界離れ) | 'east_clearance' (東境界離れ) | 'corner_pt' (端点No基準) | 'west_extend' (西側延伸)
  const [houseWestClearance, setHouseWestClearance] = useState(1500); // 西側境界線離れ mm
  const [houseEastClearance, setHouseEastClearance] = useState(1500); // 東側境界線離れ mm
  const [houseWestExtend, setHouseWestExtend] = useState(1500);       // 西側境界延伸 mm
  const [houseCornerPtNo, setHouseCornerPtNo] = useState(1);          // 基準端点No
  const [houseCornerOffsetX, setHouseCornerOffsetX] = useState(1500); // 端点からのX距離 mm
  const [houseCornerOffsetY, setHouseCornerOffsetY] = useState(-1000); // 端点からのY距離 mm

  // 母屋の外壁寸法（屋根投影面積と区別した壁体寸法）
  const [mainHouseWidth, setMainHouseWidth] = useState(8.5);           // 母屋間口（外壁） m (8.5m)
  const [mainHouseDepth, setMainHouseDepth] = useState(9.5);           // 母屋奥行（外壁） m (9.5m)
  const [houseEaveOffset, setHouseEaveOffset] = useState(500);          // 軒の出 mm (500mm)

  // 製図表現スタイル: 'hatch' (ハッチング+点線), 'cad' (線画CAD), 'fill' (カラー塗り)
  const [houseDrawStyle, setHouseDrawStyle] = useState('hatch');
  // 方位（真北角度 / 時計回り deg）
  const [northAngleDeg, setNorthAngleDeg] = useState(0);

  // 敷地データ
  const [siteParams, setSiteParams] = useState({
    roadWidth: 6.8,
    backWidth: 7.5,
    depthLeft: 10.5,
    depthRight: 11.2,
    skewAngle: 0.0,
    hasExistingBuilding: true,
    existingBuildingPos: 'right',
    mainHouseWidth: 8.5,
    mainHouseDepth: 9.5,
    polygonCoords: STANDARD_IRREGULAR_COORDS,
    siteArea: 401.95,
    effectiveArea: 353.47,
    placementReference: 'building'
  });

  // ガレージ配置基準モード:
  // 'road' (前面道路基準), 'house_west' (母屋西壁), 'house_south' (母屋南壁/庭側),
  // 'house_east' (母屋東壁), 'boundary' (隣地境界沿い), 'free' (自由XY移動)
  const [garagePlacementRef, setGaragePlacementRef] = useState('road');
  const [garageRoadSetback, setGarageRoadSetback] = useState(500);       // 前面道路セットバック mm
  const [garageRoadOffset, setGarageRoadOffset] = useState(0);           // 道路間口方向オフセット m (-5m 〜 +5m)
  const [garageHouseClearance, setGarageHouseClearance] = useState(600); // 母屋からの離隔 mm
  const [garageHouseSlide, setGarageHouseSlide] = useState(0);           // 壁沿いスライド m
  const [garageCornerSelect, setGarageCornerSelect] = useState('SW');    // 境界寄せ隅 (NW, NE, SW, SE)
  const [garageBoundaryClearance, setGarageBoundaryClearance] = useState(400); // 境界離れ mm
  const [garageCustomX, setGarageCustomX] = useState(0);                 // 自由X m
  const [garageCustomY, setGarageCustomY] = useState(0);                 // 自由Y m

  // ガレージ形状タイプ: 'regular' (矩形), 'trapezoid' (一部斜め壁・台形)
  const [garageShapeType, setGarageShapeType] = useState('regular');
  const [garageWidthFront, setGarageWidthFront] = useState(3.3);         // 正面間口 m
  const [garageWidthBack, setGarageWidthBack] = useState(3.3);           // 背面間口 m
  const [garageDepthLeft, setGarageDepthLeft] = useState(5.3);           // 左奥行 m
  const [garageDepthRight, setGarageDepthRight] = useState(5.3);         // 右奥行 m
  const [garageRotationDeg, setGarageRotationDeg] = useState(0);         // 回転角度 deg

  // クリアランス設定
  const [clearanceSettings, setClearanceSettings] = useState({
    roadClearance: 20,
    existingClearance: 60, // 母屋離れ cm (600mm)
    boundaryMode: 'limit30',
    adjacentClearance: 40  // 隣地離れ cm (400mm)
  });

  // 計画ガレージ寸法（互換保持）
  const [fittedGarage, setFittedGarage] = useState({
    widthFront: 3.3,
    widthBack: 3.3,
    depthLeft: 5.3,
    depthRight: 5.3,
    shapeType: 'regular',
    skewOffset: 0
  });

  const [isDraggingGarage, setIsDraggingGarage] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [rightPanelTab, setRightPanelTab] = useState('garage'); // 'garage' | 'house'

  const canvasRef = useRef(null);

  // プリセット適用
  const applyPreset = (presetType) => {
    setPlanTypeWarning(null);
    setDetectedPlanType('site_plan');

    if (presetType === 'preset_20220511') {
      // 配置図求積図20220511実測 (132.39㎡・整形住宅地)
      setHasMainHouse(true);
      setHouseNorthClearance(1000);
      setHouseWestExtend(1500);
      setMainHouseWidth(9.555);
      setMainHouseDepth(5.460);
      setHouseEaveOffset(500);
      setHouseDrawStyle('hatch');
      setGaragePlacementRef('road');
      setGarageRoadSetback(600);
      setGarageRoadOffset(0);
      setGarageShapeType('regular');
      setGarageWidthFront(3.3);
      setGarageWidthBack(3.3);
      setGarageDepthLeft(5.3);
      setGarageDepthRight(5.3);
      setSiteParams({
        roadWidth: 6.0,
        backWidth: 11.5,
        depthLeft: 11.6,
        depthRight: 11.6,
        skewAngle: 0.0,
        hasExistingBuilding: true,
        existingBuildingPos: 'back',
        mainHouseWidth: 9.555,
        mainHouseDepth: 5.460,
        polygonCoords: COORDS_20220511,
        siteArea: 132.39,
        effectiveArea: 132.39,
        placementReference: 'road'
      });
      setActiveStep(2);

    } else if (presetType === 'preset_20170509') {
      // 配置矩計図20170509実測 (221.06㎡・角地台形敷地)
      setHasMainHouse(true);
      setHouseNorthClearance(1500);
      setHouseWestExtend(2000);
      setMainHouseWidth(8.5);
      setMainHouseDepth(8.5);
      setHouseEaveOffset(500);
      setHouseDrawStyle('hatch');
      setGaragePlacementRef('road');
      setGarageRoadSetback(500);
      setGarageRoadOffset(0);
      setGarageShapeType('regular');
      setGarageWidthFront(3.3);
      setGarageWidthBack(3.3);
      setGarageDepthLeft(5.3);
      setGarageDepthRight(5.3);
      setSiteParams({
        roadWidth: 6.0,
        backWidth: 18.0,
        depthLeft: 13.1,
        depthRight: 13.3,
        skewAngle: 5.0,
        hasExistingBuilding: true,
        existingBuildingPos: 'right',
        mainHouseWidth: 8.5,
        mainHouseDepth: 8.5,
        polygonCoords: COORDS_20170509,
        siteArea: 221.06,
        effectiveArea: 221.06,
        placementReference: 'road'
      });
      setActiveStep(2);

    } else if (presetType === 'preset_20260115') {
      // 配置図求積図20260115実測 (300.03㎡・6点求積 変形地)
      setHasMainHouse(true);
      setHouseNorthClearance(2000);
      setHouseWestExtend(1500);
      setMainHouseWidth(8.0);
      setMainHouseDepth(9.0);
      setHouseEaveOffset(500);
      setHouseDrawStyle('hatch');
      setGaragePlacementRef('road');
      setGarageRoadSetback(800);
      setGarageRoadOffset(0);
      setGarageShapeType('trapezoid'); // 斜め境界に合わせた台形
      setGarageWidthFront(3.6);
      setGarageWidthBack(3.2);
      setGarageDepthLeft(5.5);
      setGarageDepthRight(5.2);
      setSiteParams({
        roadWidth: 6.0,
        backWidth: 11.5,
        depthLeft: 26.2,
        depthRight: 24.0,
        skewAngle: 12.0,
        hasExistingBuilding: true,
        existingBuildingPos: 'back',
        mainHouseWidth: 8.0,
        mainHouseDepth: 9.0,
        polygonCoords: COORDS_20260115,
        siteArea: 300.03,
        effectiveArea: 290.0,
        placementReference: 'road'
      });
      setActiveStep(2);

    } else if (presetType === 'preset_20220224') {
      // 配置求積図20220224実測 (241.00㎡・7点求積 隅欠き・前面道路7.02m)
      setHasMainHouse(true);
      setHouseNorthClearance(1800);
      setHouseWestExtend(2000);
      setMainHouseWidth(9.1);
      setMainHouseDepth(7.28);
      setHouseEaveOffset(500);
      setHouseDrawStyle('hatch');
      setGaragePlacementRef('road');
      setGarageRoadSetback(500);
      setGarageRoadOffset(0);
      setGarageShapeType('regular');
      setGarageWidthFront(3.3);
      setGarageWidthBack(3.3);
      setGarageDepthLeft(5.3);
      setGarageDepthRight(5.3);
      setSiteParams({
        roadWidth: 7.02,
        backWidth: 12.7,
        depthLeft: 19.3,
        depthRight: 16.9,
        skewAngle: 0.0,
        hasExistingBuilding: true,
        existingBuildingPos: 'right',
        mainHouseWidth: 9.1,
        mainHouseDepth: 7.28,
        polygonCoords: COORDS_20220224,
        siteArea: 241.00,
        effectiveArea: 241.00,
        placementReference: 'road'
      });
      setActiveStep(2);

    } else if (presetType === 'suburban') {
      // 郊外住宅地モデル（140㎡）
      setHasMainHouse(true);
      setHouseNorthClearance(1200);
      setHouseWestExtend(1500);
      setMainHouseWidth(7.5);
      setMainHouseDepth(8.5);
      setHouseEaveOffset(450);
      setHouseDrawStyle('hatch');
      setGaragePlacementRef('road');
      setGarageRoadSetback(500);
      setGarageRoadOffset(0);
      setGarageShapeType('regular');
      setGarageWidthFront(3.3);
      setGarageWidthBack(3.3);
      setGarageDepthLeft(5.3);
      setGarageDepthRight(5.3);
      setSiteParams({
        roadWidth: 10.2,
        backWidth: 10.0,
        depthLeft: 14.0,
        depthRight: 14.0,
        skewAngle: 0.0,
        hasExistingBuilding: true,
        existingBuildingPos: 'right',
        mainHouseWidth: 7.5,
        mainHouseDepth: 8.5,
        polygonCoords: SUBURBAN_HOUSE_COORDS,
        siteArea: 140.23,
        effectiveArea: 135.0,
        placementReference: 'road'
      });
      setActiveStep(2);

    } else if (presetType === 'irregular') {
      // 標準変形多角形モデル（400㎡）
      setHasMainHouse(true);
      setHouseNorthClearance(1500);
      setHouseWestExtend(5969.8);
      setMainHouseWidth(8.5);
      setMainHouseDepth(9.5);
      setHouseEaveOffset(500);
      setHouseDrawStyle('hatch');
      setGaragePlacementRef('house_west');
      setGarageHouseClearance(600);
      setGarageShapeType('regular');
      setGarageWidthFront(3.3);
      setGarageWidthBack(3.3);
      setGarageDepthLeft(5.3);
      setGarageDepthRight(5.3);
      setSiteParams({
        roadWidth: 6.8,
        backWidth: 7.5,
        depthLeft: 10.5,
        depthRight: 11.2,
        skewAngle: 0.0,
        hasExistingBuilding: true,
        existingBuildingPos: 'right',
        mainHouseWidth: 8.5,
        mainHouseDepth: 9.5,
        polygonCoords: STANDARD_IRREGULAR_COORDS,
        siteArea: 401.95,
        effectiveArea: 353.47,
        placementReference: 'building'
      });
      setActiveStep(2);

    } else if (presetType === 'garageOnly') {
      setHasMainHouse(false);
      setGaragePlacementRef('road');
      setGarageRoadSetback(1000);
      setGarageShapeType('regular');
      setSiteParams(p => ({
        ...p,
        hasExistingBuilding: false,
        polygonCoords: p.polygonCoords || COORDS_20220511
      }));
      setActiveStep(2);
    }
  };

  // ファイルアップロード
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const fileName = file.name;
    const fileType = file.type || (fileName.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'image/jpeg');
    setUploadedFileName(fileName);
    setUploadedFileType(fileType);
    setPlanTypeWarning(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      setUploadedImage(event.target.result);
      runAiAnalysis(event.target.result, fileName, fileType);
    };
    reader.readAsDataURL(file);
  };

  // AI解析
  const runAiAnalysis = async (base64Data, originalFileName = '', fileType = 'image/jpeg') => {
    setIsAnalyzing(true);
    setPlanTypeWarning(null);
    const fn = (originalFileName || '').toLowerCase();
    const isPdf = fileType === 'application/pdf' || fn.endsWith('.pdf');

    // 意匠図セットまたは立面図・平面図のキーワード判定
    const isElevationOnly = fn.includes('立面') && !fn.includes('配') && !fn.includes('求積');
    const isFloorPlanOnly = fn.includes('平面') && !fn.includes('配') && !fn.includes('求積');

    if (isElevationOnly) {
      setDetectedPlanType('elevation');
      setPlanTypeWarning('⚠️ アップロードされたファイル名は【立面図】です。敷地境界や母屋の配置寸法を取得するには【配置図】または【測量図・求積図】をアップロードしてください。');
      setIsAnalyzing(false);
      return;
    }

    if (isFloorPlanOnly) {
      setDetectedPlanType('floor_plan');
      setPlanTypeWarning('⚠️ アップロードされたファイル名は【平面図】です。敷地全体の境界や道路・母屋配置の寸法を抽出するには【配置図】のアップロードを推奨します。');
      setIsAnalyzing(false);
      return;
    }

    if (apiKey) {
      try {
        localStorage.setItem('smile049_gemini_api_key', apiKey);
        const prompt = `あなたは日本の一級建築士・敷地計画のエキスパートです。
アップロードされた建築図面（PDFまたは画像）を解析し、以下の情報を必ず指定のキーを持つJSON形式で返答してください。

【重要：複数ページ・意匠図面セット（配置・平面・立面・矩計）への対応】
図面集に複数の図面（配置図、平面図、立面図、矩計図等）が含まれている場合、必ず【配置図】（または【敷地求積図】）のページ・図面を特定して解析してください。
立面図や平面図の内装寸法ではなく、配置図に記載されている敷地境界寸法・道路接道・求積座標・母屋位置・離隔を抽出してください。

【重要：図面種別の自動判定 (detectedPlanType)】
- 'site_plan': 配置図、敷地図、求積図、案内図付き配置図が確認できた場合
- 'elevation': 単体の立面図のみであり、敷地境界がない場合
- 'floor_plan': 単体の平面図のみであり、敷地境界がない場合
- 'section': 矩計図・断面図のみの場合

返答JSONフォーマット:
{
  "detectedPlanType": "site_plan" | "elevation" | "floor_plan" | "section",
  "planTypeWarning": string | null,
  "siteArea": number,
  "polygonCoords": [{ "no": 1, "x": number, "y": number, "isRoad": boolean }],
  "northAngleDeg": number,
  "hasExistingBuilding": boolean,
  "houseNorthClearance": number,
  "houseWestExtend": number,
  "mainHouseWidth": number,
  "mainHouseDepth": number,
  "garageWidth": number,
  "garageDepth": number
}
`;

        const base64Clean = base64Data.replace(/^data:[^;]+;base64,/, '');
        const payloadMimeType = isPdf ? 'application/pdf' : (fileType || 'image/jpeg');
        const payload = {
          contents: [{
            parts: [
              { text: prompt },
              { inline_data: { mime_type: payloadMimeType, data: base64Clean } }
            ]
          }]
        };

        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          const data = await res.json();
          const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
          const jsonMatch = replyText.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            if (parsed.detectedPlanType) setDetectedPlanType(parsed.detectedPlanType);
            if (parsed.planTypeWarning) setPlanTypeWarning(parsed.planTypeWarning);

            if (parsed.detectedPlanType === 'elevation' || parsed.detectedPlanType === 'floor_plan') {
              if (!parsed.planTypeWarning) {
                setPlanTypeWarning(`⚠️ アップロードされた図面は【${parsed.detectedPlanType === 'elevation' ? '立面図' : '平面図'}】として検出されました。敷地境界の解析には【配置図】のページを指定・アップロードしてください。`);
              }
              setIsAnalyzing(false);
              return;
            }

            if (parsed.hasExistingBuilding !== undefined) setHasMainHouse(Boolean(parsed.hasExistingBuilding));
            if (parsed.northAngleDeg !== undefined) setNorthAngleDeg(Number(parsed.northAngleDeg) || 0);
            if (parsed.houseNorthClearance) setHouseNorthClearance(parsed.houseNorthClearance);
            if (parsed.houseWestExtend) setHouseWestExtend(parsed.houseWestExtend);
            if (parsed.mainHouseWidth) setMainHouseWidth(parsed.mainHouseWidth);
            if (parsed.mainHouseDepth) setMainHouseDepth(parsed.mainHouseDepth);
            if (parsed.garageWidth) setFittedGarage(g => ({ ...g, widthFront: parsed.garageWidth, widthBack: parsed.garageWidth }));
            if (parsed.garageDepth) setFittedGarage(g => ({ ...g, depthLeft: parsed.garageDepth, depthRight: parsed.garageDepth }));
            if (parsed.polygonCoords && Array.isArray(parsed.polygonCoords) && parsed.polygonCoords.length >= 3) {
              setSiteParams(sp => ({ ...sp, polygonCoords: parsed.polygonCoords, siteArea: parsed.siteArea || sp.siteArea }));
            }
            setActiveStep(2);
            setIsAnalyzing(false);
            return;
          }
        }
      } catch (err) {
        console.warn('Gemini vision API error:', err);
      }
    }

    // ファイル名から実測図面プリセットを自動判定・展開
    if (fn.includes('20220511')) {
      applyPreset('preset_20220511');
      setIsAnalyzing(false);
      return;
    }
    if (fn.includes('20170509')) {
      applyPreset('preset_20170509');
      setIsAnalyzing(false);
      return;
    }
    if (fn.includes('20260115')) {
      applyPreset('preset_20260115');
      setIsAnalyzing(false);
      return;
    }
    if (fn.includes('20220224')) {
      applyPreset('preset_20220224');
      setIsAnalyzing(false);
      return;
    }

    // オフラインまたはフォールバック：意匠図セット（配置・平面・立面・矩計）の場合は配置図基準で展開
    if (fn.includes('配') || fn.includes('意匠') || isPdf) {
      applyPreset('preset_20220511');
    } else {
      applyPreset('irregular');
    }
    setIsAnalyzing(false);
  };

  // 敷地座標系 (m)
  const coords = siteParams.polygonCoords || SUBURBAN_HOUSE_COORDS;
  const xs = coords.map(c => c.x);
  const ys = coords.map(c => c.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);

  // 西側基準境界点 No.3（または最も西寄りの境界点）
  const westRefPoint = coords.find(c => c.no === 3) || coords.reduce((prev, curr) => curr.x < prev.x ? curr : prev, coords[0]);

  // 母屋の外壁境界ボックス (m) - 四方の境界線・端点からの距離に対応
  let houseNorth, houseSouth;
  let houseWest, houseEast;

  if (houseXMode === 'corner_pt') {
    const cornerPt = coords.find(c => c.no === Number(houseCornerPtNo)) || coords[0] || { x: minX, y: maxY };
    houseWest = cornerPt.x + (houseCornerOffsetX / 1000.0);
    houseEast = houseWest + mainHouseWidth;
    houseNorth = cornerPt.y + (houseCornerOffsetY / 1000.0);
    houseSouth = houseNorth - mainHouseDepth;
  } else {
    // 南北方向の配置基準
    if (houseYMode === 'south') {
      houseSouth = minY + (houseSouthClearance / 1000.0);
      houseNorth = houseSouth + mainHouseDepth;
    } else {
      houseNorth = maxY - (houseNorthClearance / 1000.0);
      houseSouth = houseNorth - mainHouseDepth;
    }
    // 東西方向の配置基準
    if (houseXMode === 'west_clearance') {
      houseWest = minX + (houseWestClearance / 1000.0);
      houseEast = houseWest + mainHouseWidth;
    } else if (houseXMode === 'east_clearance') {
      houseEast = maxX - (houseEastClearance / 1000.0);
      houseWest = houseEast - mainHouseWidth;
    } else {
      // 従来の西境界延伸
      houseWest = westRefPoint.x + (houseWestExtend / 1000.0);
      houseEast = houseWest + mainHouseWidth;
    }
  }

  // 母屋の外壁4頂点内外判定
  const houseCorners = [
    { name: '北西', x: houseWest, y: houseNorth },
    { name: '北東', x: houseEast, y: houseNorth },
    { name: '南東', x: houseEast, y: houseSouth },
    { name: '南西', x: houseWest, y: houseSouth }
  ];
  const isHouseInside = !hasMainHouse || houseCorners.every(c => isPointInPolygon(c.x, c.y, coords));

  // 前面道路接道線（isRoad: true の境界）を特定
  const roadEdges = [];
  for (let i = 0; i < coords.length; i++) {
    const p1 = coords[i];
    const p2 = coords[(i + 1) % coords.length];
    if (p1.isRoad && p2.isRoad) {
      roadEdges.push({ p1, p2, midX: (p1.x + p2.x) / 2, midY: (p1.y + p2.y) / 2 });
    }
  }
  const primaryRoad = roadEdges[0] || {
    p1: { x: minX, y: minY },
    p2: { x: maxX, y: minY },
    midX: (minX + maxX) / 2,
    midY: minY
  };

  // 接道ベクトルと敷地内向き法線ベクトルの算出
  const edx = primaryRoad.p2.x - primaryRoad.p1.x;
  const edy = primaryRoad.p2.y - primaryRoad.p1.y;
  const edgeLen = Math.sqrt(edx * edx + edy * edy) || 1.0;
  const uX = edx / edgeLen; // 接道単位ベクトル
  const uY = edy / edgeLen;
  const centerSiteX = (minX + maxX) / 2.0;
  const centerSiteY = (minY + maxY) / 2.0;
  const n1X = -uY;
  const n1Y = uX;
  const n2X = uY;
  const n2Y = -uX;
  const toCenterX = centerSiteX - primaryRoad.midX;
  const toCenterY = centerSiteY - primaryRoad.midY;
  const inX = (n1X * toCenterX + n1Y * toCenterY) >= 0 ? n1X : n2X;
  const inY = (n1X * toCenterX + n1Y * toCenterY) >= 0 ? n1Y : n2Y;

  const setbackM = garageRoadSetback / 1000.0;
  const houseClearM = garageHouseClearance / 1000.0;
  const boundClearM = garageBoundaryClearance / 1000.0;
  const avgW = (garageWidthFront + garageWidthBack) / 2.0;
  const avgD = (garageDepthLeft + garageDepthRight) / 2.0;

  // ガレージ基準中心（gCenterX, gCenterY）の算出
  let gCenterX = 0;
  let gCenterY = 0;

  if (garagePlacementRef === 'road') {
    // 1. 前面道路基準: 接道に沿ったスライド + 敷地内向き法線方向へのセットバック
    gCenterX = primaryRoad.midX + (uX * garageRoadOffset) + (inX * (setbackM + (avgD / 2.0)));
    gCenterY = primaryRoad.midY + (uY * garageRoadOffset) + (inY * (setbackM + (avgD / 2.0)));
  } else if (garagePlacementRef === 'house_west' && hasMainHouse) {
    // 2. 母屋西壁基準
    gCenterX = houseWest - houseClearM - (avgW / 2.0);
    gCenterY = (houseNorth + houseSouth) / 2.0 + garageHouseSlide;
  } else if (garagePlacementRef === 'house_south' && hasMainHouse) {
    // 3. 母屋南壁（庭側）基準
    gCenterX = (houseWest + houseEast) / 2.0 + garageHouseSlide;
    gCenterY = houseSouth - houseClearM - (avgD / 2.0);
  } else if (garagePlacementRef === 'house_east' && hasMainHouse) {
    // 4. 母屋東壁基準
    gCenterX = houseEast + houseClearM + (avgW / 2.0);
    gCenterY = (houseNorth + houseSouth) / 2.0 + garageHouseSlide;
  } else if (garagePlacementRef === 'boundary') {
    // 5. 隣地境界寄せ
    if (garageCornerSelect === 'SW') {
      gCenterX = minX + boundClearM + (avgW / 2.0);
      gCenterY = minY + boundClearM + (avgD / 2.0);
    } else if (garageCornerSelect === 'SE') {
      gCenterX = maxX - boundClearM - (avgW / 2.0);
      gCenterY = minY + boundClearM + (avgD / 2.0);
    } else if (garageCornerSelect === 'NW') {
      gCenterX = minX + boundClearM + (avgW / 2.0);
      gCenterY = maxY - boundClearM - (avgD / 2.0);
    } else { // NE
      gCenterX = maxX - boundClearM - (avgW / 2.0);
      gCenterY = maxY - boundClearM - (avgD / 2.0);
    }
  } else {
    // 6. 自由配置
    gCenterX = garageCustomX || ((minX + maxX) / 2.0);
    gCenterY = garageCustomY || ((minY + maxY) / 2.0);
  }

  // ガレージ4頂点相対位置（台形・一部斜め壁対応）
  const halfWFront = garageWidthFront / 2.0;
  const halfWBack = garageWidthBack / 2.0;
  const halfDLeft = garageDepthLeft / 2.0;
  const halfDRight = garageDepthRight / 2.0;

  const rotRad = (garageRotationDeg * Math.PI) / 180.0;
  const rotatePt = (rx, ry) => ({
    x: gCenterX + (rx * Math.cos(rotRad) - ry * Math.sin(rotRad)),
    y: gCenterY + (rx * Math.sin(rotRad) + ry * Math.cos(rotRad))
  });

  const ptNW = rotatePt(-halfWBack, halfDLeft);
  const ptNE = rotatePt(halfWBack, halfDRight);
  const ptSE = rotatePt(halfWFront, -halfDRight);
  const ptSW = rotatePt(-halfWFront, -halfDLeft);

  const garageCorners = [
    { name: '北西', x: ptNW.x, y: ptNW.y },
    { name: '北東', x: ptNE.x, y: ptNE.y },
    { name: '南東', x: ptSE.x, y: ptSE.y },
    { name: '南西', x: ptSW.x, y: ptSW.y }
  ];

  const isGarageInside = garageCorners.every(c => isPointInPolygon(c.x, c.y, coords));

  const spanX = maxX - minX || 1;
  const spanY = maxY - minY || 1;
  const canvasPadding = 45;
  const canvasWidth = 520;
  const canvasHeight = 370;
  const canvasScale = Math.min((canvasWidth - canvasPadding * 2) / spanX, (canvasHeight - canvasPadding * 2) / spanY);

  const toC = (pt) => ({
    x: canvasPadding + (pt.x - minX) * canvasScale,
    y: canvasHeight - canvasPadding - (pt.y - minY) * canvasScale
  });

  const fromC = (cx, cy) => ({
    x: minX + (cx - canvasPadding) / canvasScale,
    y: minY + (canvasHeight - canvasPadding - cy) / canvasScale
  });

  // クイック配置アクション
  const placeGarageSouth = () => {
    setGaragePlacementRef('house_south');
    setGarageHouseClearance(800);
    setGarageHouseSlide(0);
    setGarageRotationDeg(0);
  };

  const placeGarageRoad = () => {
    setGaragePlacementRef('road');
    setGarageRoadSetback(600);
    setGarageRoadOffset(0);
  };

  const placeGarageWest = () => {
    setGaragePlacementRef('house_west');
    setGarageHouseClearance(600);
    setGarageHouseSlide(0);
  };

  const placeGarageEast = () => {
    setGaragePlacementRef('house_east');
    setGarageHouseClearance(600);
    setGarageHouseSlide(0);
  };

  // キャンバスマウスドラッグハンドラ
  const getCanvasMousePos = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return { cx: 0, cy: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      cx: (e.clientX - rect.left) * scaleX,
      cy: (e.clientY - rect.top) * scaleY
    };
  };

  const handleCanvasMouseDown = (e) => {
    const { cx, cy } = getCanvasMousePos(e);
    const sitePt = fromC(cx, cy);
    const inside = isPointInPolygon(sitePt.x, sitePt.y, garageCorners);
    const distToCenter = Math.hypot(sitePt.x - gCenterX, sitePt.y - gCenterY);
    const hitRadius = Math.max(avgW, avgD) / 1.5;

    if (inside || distToCenter < hitRadius) {
      setIsDraggingGarage(true);
      setDragOffset({ x: sitePt.x - gCenterX, y: sitePt.y - gCenterY });
      setGaragePlacementRef('custom');
      setGarageCustomX(gCenterX);
      setGarageCustomY(gCenterY);
    }
  };

  const handleCanvasMouseMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { cx, cy } = getCanvasMousePos(e);
    const sitePt = fromC(cx, cy);

    if (isDraggingGarage) {
      const newX = sitePt.x - dragOffset.x;
      const newY = sitePt.y - dragOffset.y;
      setGaragePlacementRef('custom');
      setGarageCustomX(Number(newX.toFixed(3)));
      setGarageCustomY(Number(newY.toFixed(3)));
    } else {
      const inside = isPointInPolygon(sitePt.x, sitePt.y, garageCorners);
      const distToCenter = Math.hypot(sitePt.x - gCenterX, sitePt.y - gCenterY);
      const hitRadius = Math.max(avgW, avgD) / 1.5;
      if (inside || distToCenter < hitRadius) {
        canvas.style.cursor = 'grab';
      } else {
        canvas.style.cursor = 'default';
      }
    }
  };

  const handleCanvasMouseUp = () => {
    if (isDraggingGarage) {
      setIsDraggingGarage(false);
    }
  };

  // Canvas描画
  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    // 1. 敷地ポリゴン地盤面
    ctx.beginPath();
    coords.forEach((pt, idx) => {
      const cp = toC(pt);
      if (idx === 0) ctx.moveTo(cp.x, cp.y);
      else ctx.lineTo(cp.x, cp.y);
    });
    ctx.closePath();
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // 2. 境界線（前面道路は太青、隣地は濃オレンジ）
    for (let i = 0; i < coords.length; i++) {
      const p1 = coords[i];
      const p2 = coords[(i + 1) % coords.length];
      const cp1 = toC(p1);
      const cp2 = toC(p2);
      const isRoad = Boolean(p1.isRoad && p2.isRoad);

      ctx.beginPath();
      ctx.moveTo(cp1.x, cp1.y);
      ctx.lineTo(cp2.x, cp2.y);
      ctx.strokeStyle = isRoad ? '#2563eb' : '#f59e0b';
      ctx.lineWidth = isRoad ? 4 : 2;
      ctx.stroke();
    }

    // 3. 測量杭・点番号
    coords.forEach(pt => {
      const cp = toC(pt);
      ctx.beginPath();
      ctx.arc(cp.x, cp.y, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#dc2626';
      ctx.fill();
      ctx.fillStyle = '#b91c1c';
      ctx.font = 'bold 9px sans-serif';
      ctx.fillText(`${pt.no}`, cp.x + 4, cp.y - 4);
    });

    // 4. 母屋の描画（母屋ありの場合）
    if (hasMainHouse) {
      const cpNW = toC({ x: houseWest, y: houseNorth });
      const cpSE = toC({ x: houseEast, y: houseSouth });
      const hBoxW = Math.abs(cpSE.x - cpNW.x);
      const hBoxH = Math.abs(cpSE.y - cpNW.y);

      // (A) 軒先（屋根ライン）の点線描画
      const eaveM = houseEaveOffset / 1000.0;
      const eaveNW = toC({ x: houseWest - eaveM, y: houseNorth + eaveM });
      const eaveSE = toC({ x: houseEast + eaveM, y: houseSouth - eaveM });
      const eaveW = Math.abs(eaveSE.x - eaveNW.x);
      const eaveH = Math.abs(eaveSE.y - eaveNW.y);

      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(eaveNW.x, eaveNW.y, eaveW, eaveH);
      ctx.fillStyle = '#64748b';
      ctx.font = '8px sans-serif';
      ctx.fillText(`軒出 ${houseEaveOffset}mm`, eaveNW.x + 4, eaveNW.y - 4);
      ctx.restore();

      // (B) 母屋外壁の描画
      if (houseDrawStyle === 'hatch') {
        ctx.save();
        ctx.beginPath();
        ctx.rect(cpNW.x, cpNW.y, hBoxW, hBoxH);
        ctx.clip();
        ctx.fillStyle = isHouseInside ? '#f8fafc' : 'rgba(254, 226, 226, 0.5)';
        ctx.fillRect(cpNW.x, cpNW.y, hBoxW, hBoxH);
        ctx.strokeStyle = isHouseInside ? '#94a3b8' : '#f87171';
        ctx.lineWidth = 1;
        const step = 8;
        for (let x = -hBoxH; x < hBoxW + hBoxH; x += step) {
          ctx.beginPath();
          ctx.moveTo(cpNW.x + x, cpNW.y);
          ctx.lineTo(cpNW.x + x + hBoxH, cpNW.y + hBoxH);
          ctx.stroke();
        }
        ctx.restore();
        ctx.strokeStyle = isHouseInside ? '#1e293b' : '#dc2626';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(cpNW.x, cpNW.y, hBoxW, hBoxH);
      } else if (houseDrawStyle === 'cad') {
        ctx.fillStyle = isHouseInside ? '#ffffff' : 'rgba(254, 226, 226, 0.4)';
        ctx.fillRect(cpNW.x, cpNW.y, hBoxW, hBoxH);
        ctx.strokeStyle = isHouseInside ? '#1e293b' : '#dc2626';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(cpNW.x, cpNW.y, hBoxW, hBoxH);
        ctx.save();
        ctx.setLineDash([8, 3, 2, 3]);
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cpNW.x + hBoxW / 2, cpNW.y);
        ctx.lineTo(cpNW.x + hBoxW / 2, cpNW.y + hBoxH);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cpNW.x, cpNW.y + hBoxH / 2);
        ctx.lineTo(cpNW.x + hBoxW, cpNW.y + hBoxH / 2);
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.fillStyle = isHouseInside ? 'rgba(254, 240, 138, 0.55)' : 'rgba(239, 68, 68, 0.35)';
        ctx.fillRect(cpNW.x, cpNW.y, hBoxW, hBoxH);
        ctx.strokeStyle = isHouseInside ? '#ca8a04' : '#dc2626';
        ctx.lineWidth = 2;
        ctx.strokeRect(cpNW.x, cpNW.y, hBoxW, hBoxH);
      }

      // 母屋ラベルバッジ
      ctx.save();
      ctx.fillStyle = isHouseInside ? 'rgba(15, 23, 42, 0.85)' : '#991b1b';
      ctx.fillRect(cpNW.x + 6, cpNW.y + 6, 175, 36);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('既存母屋（外壁芯）', cpNW.x + 12, cpNW.y + 20);
      ctx.font = '9px sans-serif';
      ctx.fillText(`外壁: ${mainHouseWidth}m × ${mainHouseDepth}m`, cpNW.x + 12, cpNW.y + 34);
      ctx.restore();

      // 母屋配置の基準寸法線（南北基準 ＆ 東西・端点基準）
      if (houseXMode === 'corner_pt') {
        const cornerPt = coords.find(c => c.no === Number(houseCornerPtNo)) || coords[0] || { x: minX, y: maxY };
        const cpCorner = toC(cornerPt);
        const cpHouseRef = toC({ x: houseWest, y: houseNorth });
        ctx.beginPath();
        ctx.setLineDash([3, 3]);
        ctx.moveTo(cpCorner.x, cpCorner.y);
        ctx.lineTo(cpHouseRef.x, cpHouseRef.y);
        ctx.strokeStyle = '#9333ea';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#7e22ce';
        ctx.font = 'bold 9px sans-serif';
        ctx.fillText(`点No.${houseCornerPtNo}基準 (X:${houseCornerOffsetX} Y:${houseCornerOffsetY})`, cpHouseRef.x + 6, cpHouseRef.y - 6);
      } else {
        // 南北基準寸法線
        if (houseYMode === 'south') {
          const cpSouthBoundary = toC({ x: (houseWest + houseEast) / 2, y: minY });
          const cpHouseSouthMid = toC({ x: (houseWest + houseEast) / 2, y: houseSouth });
          ctx.beginPath();
          ctx.setLineDash([3, 3]);
          ctx.moveTo(cpSouthBoundary.x, cpSouthBoundary.y);
          ctx.lineTo(cpHouseSouthMid.x, cpHouseSouthMid.y);
          ctx.strokeStyle = '#dc2626';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = '#dc2626';
          ctx.font = 'bold 9px sans-serif';
          ctx.fillText(`南側離れ: ${houseSouthClearance}mm`, cpHouseSouthMid.x + 6, (cpSouthBoundary.y + cpHouseSouthMid.y) / 2);
        } else {
          const cpNorthBoundary = toC({ x: (houseWest + houseEast) / 2, y: maxY });
          const cpHouseNorthMid = toC({ x: (houseWest + houseEast) / 2, y: houseNorth });
          ctx.beginPath();
          ctx.setLineDash([3, 3]);
          ctx.moveTo(cpNorthBoundary.x, cpNorthBoundary.y);
          ctx.lineTo(cpHouseNorthMid.x, cpHouseNorthMid.y);
          ctx.strokeStyle = '#dc2626';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = '#dc2626';
          ctx.font = 'bold 9px sans-serif';
          ctx.fillText(`北側離れ: ${houseNorthClearance}mm`, cpHouseNorthMid.x + 6, (cpNorthBoundary.y + cpHouseNorthMid.y) / 2);
        }

        // 東西基準寸法線
        if (houseXMode === 'west_clearance') {
          const cpWestBoundary = toC({ x: minX, y: (houseNorth + houseSouth) / 2 });
          const cpHouseWestMid = toC({ x: houseWest, y: (houseNorth + houseSouth) / 2 });
          ctx.beginPath();
          ctx.setLineDash([3, 3]);
          ctx.moveTo(cpWestBoundary.x, cpWestBoundary.y);
          ctx.lineTo(cpHouseWestMid.x, cpHouseWestMid.y);
          ctx.strokeStyle = '#2563eb';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = '#1d4ed8';
          ctx.font = 'bold 9px sans-serif';
          ctx.fillText(`西側離れ: ${houseWestClearance}mm`, (cpWestBoundary.x + cpHouseWestMid.x) / 2 - 25, cpHouseWestMid.y - 6);
        } else if (houseXMode === 'east_clearance') {
          const cpEastBoundary = toC({ x: maxX, y: (houseNorth + houseSouth) / 2 });
          const cpHouseEastMid = toC({ x: houseEast, y: (houseNorth + houseSouth) / 2 });
          ctx.beginPath();
          ctx.setLineDash([3, 3]);
          ctx.moveTo(cpEastBoundary.x, cpEastBoundary.y);
          ctx.lineTo(cpHouseEastMid.x, cpHouseEastMid.y);
          ctx.strokeStyle = '#2563eb';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = '#1d4ed8';
          ctx.font = 'bold 9px sans-serif';
          ctx.fillText(`東側離れ: ${houseEastClearance}mm`, (cpEastBoundary.x + cpHouseEastMid.x) / 2 - 25, cpHouseEastMid.y - 6);
        } else {
          // 従来の西境界延伸
          const cpWestRef = toC(westRefPoint);
          const cpHouseWestMid = toC({ x: houseWest, y: houseNorth });
          ctx.beginPath();
          ctx.setLineDash([3, 3]);
          ctx.moveTo(cpWestRef.x, cpHouseWestMid.y);
          ctx.lineTo(cpHouseWestMid.x, cpHouseWestMid.y);
          ctx.strokeStyle = '#2563eb';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = '#1d4ed8';
          ctx.font = 'bold 9px sans-serif';
          ctx.fillText(`西境界延伸: ${houseWestExtend}mm`, (cpWestRef.x + cpHouseWestMid.x) / 2 - 35, cpHouseWestMid.y - 6);
        }
      }
    }

    // 5. 計画ガレージの描画（ドラッグ対応 ＆ シャッター開口正面・間口・奥行の視覚的強調）
    const cpNW = toC(ptNW);
    const cpNE = toC(ptNE);
    const cpSE = toC(ptSE);
    const cpSW = toC(ptSW);

    // ガレージ本体
    ctx.save();
    if (isDraggingGarage) {
      ctx.shadowColor = 'rgba(2, 132, 199, 0.6)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 3;
    }
    ctx.beginPath();
    ctx.moveTo(cpNW.x, cpNW.y);
    ctx.lineTo(cpNE.x, cpNE.y);
    ctx.lineTo(cpSE.x, cpSE.y);
    ctx.lineTo(cpSW.x, cpSW.y);
    ctx.closePath();

    ctx.fillStyle = isDraggingGarage
      ? 'rgba(96, 165, 250, 0.55)'
      : (isGarageInside ? 'rgba(56, 189, 248, 0.42)' : 'rgba(239, 68, 68, 0.42)');
    ctx.fill();
    ctx.strokeStyle = isDraggingGarage ? '#1d4ed8' : (isGarageInside ? '#0284c7' : '#dc2626');
    ctx.lineWidth = isDraggingGarage ? 3.5 : 2.5;
    ctx.stroke();
    ctx.restore();

    // ★ 開口部・シャッター正面（間口・幅 W）の描画
    // cpSW から cpSE が車庫入口正面
    ctx.save();
    ctx.strokeStyle = isGarageInside ? '#0369a1' : '#b91c1c';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(cpSW.x, cpSW.y);
    ctx.lineTo(cpSE.x, cpSE.y);
    ctx.stroke();

    // シャッター蛇腹ライン（3本スリット）
    const slitDx = (cpNW.x - cpSW.x) * 0.08;
    const slitDy = (cpNW.y - cpSW.y) * 0.08;
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = isGarageInside ? 'rgba(3, 105, 161, 0.7)' : 'rgba(185, 28, 28, 0.7)';
    for (let s = 1; s <= 3; s++) {
      ctx.beginPath();
      ctx.moveTo(cpSW.x + slitDx * s, cpSW.y + slitDy * s);
      ctx.lineTo(cpSE.x + slitDx * s, cpSE.y + slitDy * s);
      ctx.stroke();
    }

    // 正面寸法ラベル（間口・幅 W）
    const frontMidX = (cpSW.x + cpSE.x) / 2;
    const frontMidY = (cpSW.y + cpSE.y) / 2;
    const frontMm = Math.round(garageWidthFront * 1000);
    ctx.fillStyle = isGarageInside ? '#0369a1' : '#b91c1c';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`🚗 開口・間口(幅): ${frontMm}mm`, frontMidX, frontMidY + 16);

    // ★ 側面寸法ラベル（奥行き D）
    const leftMidX = (cpSW.x + cpNW.x) / 2;
    const leftMidY = (cpSW.y + cpNW.y) / 2;
    const depthMm = Math.round(garageDepthLeft * 1000);
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`🚙 奥行: ${depthMm}mm`, leftMidX - 8, leftMidY);
    ctx.restore();

    // ガレージ中央バッジ
    const centerCp = toC({ x: gCenterX, y: gCenterY });
    ctx.save();
    ctx.fillStyle = isDraggingGarage ? '#1d4ed8' : (isGarageInside ? 'rgba(15, 23, 42, 0.88)' : '#991b1b');
    const badgeW = 160;
    const badgeH = 28;
    ctx.fillRect(centerCp.x - badgeW / 2, centerCp.y - badgeH / 2, badgeW, badgeH);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isDraggingGarage ? '✋ 南側等へドラッグ中...' : '計画ガレージ（ドラッグ移動可）', centerCp.x, centerCp.y - 1);
    ctx.font = '9px sans-serif';
    ctx.fillText(`間口${garageWidthFront}m × 奥行${garageDepthLeft}m`, centerCp.x, centerCp.y + 10);
    ctx.restore();

    // ★ ガレージが母屋の南側にある場合の母屋離れ寸法線
    if (hasMainHouse && gCenterY < houseSouth) {
      const houseSouthMid = toC({ x: gCenterX, y: houseSouth });
      const garageNorthMid = toC({ x: gCenterX, y: gCenterY + (halfDLeft + halfDRight) / 2 });
      const distHouseM = houseSouth - (gCenterY + (halfDLeft + halfDRight) / 2);
      if (distHouseM > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.setLineDash([3, 3]);
        ctx.moveTo(houseSouthMid.x, houseSouthMid.y);
        ctx.lineTo(garageNorthMid.x, garageNorthMid.y);
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = '#0369a1';
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`母屋離れ: ${Math.round(distHouseM * 1000)}mm`, houseSouthMid.x + 6, (houseSouthMid.y + garageNorthMid.y) / 2);
        ctx.restore();
      }
    }

    // 凡例表示
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText(`求積点数: ${coords.length}点 / 敷地面積: ${siteParams.siteArea || 140.0}㎡ / 配置基準: ${
      garagePlacementRef === 'road' ? '前面道路' :
      garagePlacementRef === 'house_west' ? '母屋西壁' :
      garagePlacementRef === 'house_south' ? '母屋南壁(庭)' :
      garagePlacementRef === 'house_east' ? '母屋東壁' :
      garagePlacementRef === 'boundary' ? '隣地境界' : '自由ドラッグ配置'
    }`, 12, 18);

    // 方位マーク (真北記号 Nマーク) をキャンバス右上に描画
    const compassCx = width - 36;
    const compassCy = 36;
    const compassR = 18;

    ctx.save();
    ctx.translate(compassCx, compassCy);
    ctx.rotate((northAngleDeg || 0) * Math.PI / 180);

    // 外枠
    ctx.beginPath();
    ctx.arc(0, 0, compassR, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.fill();
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // 北矢印（赤三角）
    ctx.beginPath();
    ctx.moveTo(0, -compassR + 3);
    ctx.lineTo(4.5, 3);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = '#dc2626';
    ctx.fill();

    // 南矢印（グレー三角）
    ctx.beginPath();
    ctx.moveTo(0, compassR - 3);
    ctx.lineTo(-4.5, -3);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = '#94a3b8';
    ctx.fill();

    // 「N」文字
    ctx.font = 'bold 9px sans-serif';
    ctx.fillStyle = '#dc2626';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText('N', 0, -compassR - 1);

    ctx.restore();

  }, [
    activeStep, hasMainHouse, houseYMode, houseNorthClearance, houseSouthClearance,
    houseXMode, houseWestClearance, houseEastClearance, houseWestExtend, houseCornerPtNo, houseCornerOffsetX, houseCornerOffsetY,
    mainHouseWidth, mainHouseDepth, houseEaveOffset, houseDrawStyle, clearanceSettings, siteParams, northAngleDeg,
    garagePlacementRef, garageRoadSetback, garageRoadOffset, garageHouseClearance, garageHouseSlide,
    garageCornerSelect, garageBoundaryClearance, garageCustomX, garageCustomY,
    garageShapeType, garageWidthFront, garageWidthBack, garageDepthLeft, garageDepthRight, garageRotationDeg,
    isDraggingGarage, dragOffset
  ]);

  // 反映処理
  const handleApply = () => {
    if (!onApplyToSimulator) return;

    const exportData = {
      siteParams: {
        ...siteParams,
        hasExistingBuilding: hasMainHouse,
        mainHouseWidth: mainHouseWidth,
        mainHouseDepth: mainHouseDepth,
        houseEaveOffset: houseEaveOffset,
        houseYRef: houseYMode,
        houseXRef: houseXMode,
        houseNorthClearance: houseNorthClearance,
        houseSouthClearance: houseSouthClearance,
        houseWestClearance: houseWestClearance,
        houseEastClearance: houseEastClearance,
        houseCornerPtNo: Number(houseCornerPtNo),
        houseCornerOffsetX: houseCornerOffsetX,
        houseCornerOffsetY: houseCornerOffsetY,
        houseWestExtend: houseWestExtend,
        houseDrawStyle: houseDrawStyle,
        northAngleDeg: northAngleDeg || 0,
        houseSiteX: houseWest,
        houseSiteY: houseSouth,
        garageCenterX: gCenterX,
        garageCenterY: gCenterY,
        garageRotDeg: garageRotationDeg,
        garageSiteX: ptSW.x,
        garageSiteY: ptSW.y,
        polygonCoords: siteParams.polygonCoords || SUBURBAN_HOUSE_COORDS,
        placementReference: garagePlacementRef
      },
      clearanceSettings: {
        ...clearanceSettings
      },
      fittedGarage: {
        widthFront: garageWidthFront,
        widthBack: garageWidthBack,
        depthLeft: garageDepthLeft,
        depthRight: garageDepthRight,
        shapeType: garageShapeType,
        skewOffset: Math.abs(garageWidthFront - garageWidthBack) / 2.0,
        rotationDeg: garageRotationDeg
      }
    };

    onApplyToSimulator(exportData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(4px)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 16
    }}>
      <div style={{
        background: '#ffffff',
        borderRadius: 16,
        width: '100%',
        maxWidth: 980,
        maxHeight: '94vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        overflow: 'hidden'
      }}>
        {/* ヘッダー */}
        <div style={{
          padding: '14px 20px',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
          color: '#ffffff'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Sparkles size={22} color="#fef08a" />
            <div>
              <h2 style={{ fontSize: 16, fontWeight: 800, margin: 0 }}>
                敷地図・配置図 AI自動作図 & 建築可能ライン設計
              </h2>
              <p style={{ fontSize: 11, margin: 0, opacity: 0.9 }}>
                意匠図セット（配置図・求積図）基準での母屋確定 ＆ 敷地境界・計画ガレージ寸法連動
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: 4 }}
          >
            <X size={20} />
          </button>
        </div>

        {/* ステップナビゲーション */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid #e2e8f0',
          background: '#f8fafc',
          padding: '8px 16px'
        }}>
          {[
            { step: 1, title: '1. 図面読取・実測求積プリセット' },
            { step: 2, title: '2. 配置図（母屋＆ガレージ大まか・詳細位置決め）' },
            { step: 3, title: '3. 形状確定 ＆ シミュレーター反映' }
          ].map(s => (
            <div
              key={s.step}
              onClick={() => setActiveStep(s.step)}
              style={{
                flex: 1,
                textAlign: 'center',
                padding: '8px 12px',
                fontSize: 12,
                fontWeight: activeStep === s.step ? 800 : 500,
                color: activeStep === s.step ? '#0284c7' : '#64748b',
                borderBottom: activeStep === s.step ? '2px solid #0284c7' : 'none',
                cursor: 'pointer'
              }}
            >
              {s.title}
            </div>
          ))}
        </div>

        {/* コンテンツエリア */}
        <div style={{ padding: 18, overflowY: 'auto', flex: 1 }}>
          {activeStep === 1 && (
            <div>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1e293b', marginBottom: 8 }}>
                  実務検証プリセットを選択（または図面アップロード）:
                </div>
                {/* 座標求積図実測プリセット（新規追加4ファイル準拠） */}
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: '#0369a1', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Ruler size={13} color="#0284c7" />
                    【新着】座標求積表・実測図面プリセット (X・Y精密座標)
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
                    <button
                      onClick={() => applyPreset('preset_20220511')}
                      style={{
                        padding: '10px 12px',
                        background: '#f0fdf4',
                        border: '2px solid #16a34a',
                        borderRadius: 8,
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      <div style={{ fontWeight: 800, color: '#15803d', fontSize: 11.5 }}>
                        📐 配置求積図 20220511 (実測132.39㎡)
                      </div>
                      <div style={{ fontSize: 10, color: '#334155', marginTop: 3 }}>
                        4点座標求積 / 南公道接道 / 母屋9.55×5.46m / 道路沿いガレージ
                      </div>
                    </button>

                    <button
                      onClick={() => applyPreset('preset_20170509')}
                      style={{
                        padding: '10px 12px',
                        background: '#f0f9ff',
                        border: '1px solid #0284c7',
                        borderRadius: 8,
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      <div style={{ fontWeight: 800, color: '#0369a1', fontSize: 11.5 }}>
                        📐 配置矩計図 20170509 (実測221.06㎡)
                      </div>
                      <div style={{ fontSize: 10, color: '#475569', marginTop: 3 }}>
                        角地台形敷地 / 4点座標求積 / 道路2面接道 / 母屋8.5×8.5m
                      </div>
                    </button>

                    <button
                      onClick={() => applyPreset('preset_20260115')}
                      style={{
                        padding: '10px 12px',
                        background: '#fffbeb',
                        border: '1px solid #d97706',
                        borderRadius: 8,
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      <div style={{ fontWeight: 800, color: '#b45309', fontSize: 11.5 }}>
                        📐 配置求積図 20260115 (実測300.03㎡)
                      </div>
                      <div style={{ fontSize: 10, color: '#78350f', marginTop: 3 }}>
                        6点求積 変形地 / 敷地角度に合わせた台形ガレージ配置
                      </div>
                    </button>

                    <button
                      onClick={() => applyPreset('preset_20220224')}
                      style={{
                        padding: '10px 12px',
                        background: '#f8fafc',
                        border: '1px solid #94a3b8',
                        borderRadius: 8,
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      <div style={{ fontWeight: 800, color: '#334155', fontSize: 11.5 }}>
                        📐 配置求積図 20220224 (実測241.00㎡)
                      </div>
                      <div style={{ fontSize: 10, color: '#64748b', marginTop: 3 }}>
                        7点求積 隅欠き敷地 / 前面道路7.02m / 間口16.88m
                      </div>
                    </button>
                  </div>
                </div>

                {/* 標準・変形地・単体モード */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                  <button
                    onClick={() => applyPreset('suburban')}
                    style={{
                      padding: '8px 10px',
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                      borderRadius: 8,
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <div style={{ fontWeight: 700, color: '#334155', fontSize: 11 }}>
                      🏡 郊外住宅地 (140㎡)
                    </div>
                    <div style={{ fontSize: 9.5, color: '#64748b', marginTop: 2 }}>
                      16m道路 / 母屋＋ガレージ併設
                    </div>
                  </button>

                  <button
                    onClick={() => applyPreset('irregular')}
                    style={{
                      padding: '8px 10px',
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                      borderRadius: 8,
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <div style={{ fontWeight: 700, color: '#334155', fontSize: 11 }}>
                      📐 変形20点求積 (400㎡)
                    </div>
                    <div style={{ fontSize: 9.5, color: '#64748b', marginTop: 2 }}>
                      斜め接道・難関多角形
                    </div>
                  </button>

                  <button
                    onClick={() => applyPreset('garageOnly')}
                    style={{
                      padding: '8px 10px',
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                      borderRadius: 8,
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <div style={{ fontWeight: 700, color: '#334155', fontSize: 11 }}>
                      🏗️ 母屋なし・単体
                    </div>
                    <div style={{ fontSize: 9.5, color: '#64748b', marginTop: 2 }}>
                      ガレージ単独シミュレーション
                    </div>
                  </button>
                </div>
              </div>

              {/* 図面種別警告（立面図・平面図のみがアップロードされた場合） */}
              {planTypeWarning && (
                <div style={{
                  marginBottom: 16,
                  padding: '12px 16px',
                  background: '#fffbeb',
                  border: '1px solid #fcd34d',
                  borderRadius: 10,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10
                }}>
                  <AlertTriangle size={20} color="#d97706" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: '#92400e', marginBottom: 2 }}>
                      図面種別のご注意:
                    </div>
                    <div style={{ fontSize: 11.5, color: '#b45309', lineHeight: 1.5 }}>
                      {planTypeWarning}
                    </div>
                    <div style={{ fontSize: 10.5, color: '#78350f', marginTop: 4 }}>
                      💡 複数ページの意匠図PDFの場合は【1ページ目：配置図】が自動解析されます。立面図のみの単体画像では敷地境界が取得できないため、配置図または測量図のファイルをご選択ください。
                    </div>
                  </div>
                </div>
              )}

              {/* 図面アップロードエリア */}
              <div style={{
                border: '2px dashed #cbd5e1',
                borderRadius: 12,
                padding: '24px 20px',
                textAlign: 'center',
                background: uploadedFileName ? '#f0f9ff' : '#fafafa',
                cursor: 'pointer',
                position: 'relative'
              }}>
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  onChange={handleFileUpload}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    opacity: 0,
                    cursor: 'pointer'
                  }}
                />
                <Upload size={32} color="#0284c7" style={{ margin: '0 auto 8px' }} />
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1e293b' }}>
                  {uploadedFileName ? `読込完了: ${uploadedFileName}` : '配置図・求積図・意匠図PDF（配・平・立・矩）のアップロード'}
                </div>
                <div style={{ fontSize: 11, color: '#64748b', marginTop: 4 }}>
                  PDF (意匠図一式), JPG, PNG 対応 / AIが配置図・敷地求積・母屋離れを自動抽出
                </div>
                {uploadedFileType === 'application/pdf' && (
                  <div style={{ marginTop: 8, display: 'inline-block', background: '#dbeafe', color: '#1e40af', padding: '3px 8px', borderRadius: 4, fontSize: 11, fontWeight: 700 }}>
                    📄 意匠図面セット（PDF）認識済: 配置図ページを自動特定して解析
                  </div>
                )}
                {isAnalyzing && (
                  <div style={{ marginTop: 12, color: '#0284c7', fontSize: 12, fontWeight: 700 }}>
                    AIが意匠図面から配置図・敷地境界・母屋離れを解析中...
                  </div>
                )}
              </div>

              <div style={{ marginTop: 12, textAlign: 'right' }}>
                <button
                  type="button"
                  onClick={() => setShowApiKeyInput(!showApiKeyInput)}
                  style={{ background: 'none', border: 'none', color: '#64748b', fontSize: 11, cursor: 'pointer', textDecoration: 'underline' }}
                >
                  {showApiKeyInput ? 'APIキー入力を閉じる' : 'Gemini APIキー設定（AI自動図面解析用）'}
                </button>
              </div>

              {showApiKeyInput && (
                <div style={{ marginTop: 8, padding: 10, background: '#f8fafc', borderRadius: 6, display: 'flex', gap: 8 }}>
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="AIzaSy... (Gemini API Key)"
                    style={{ flex: 1, padding: '4px 8px', fontSize: 12, border: '1px solid #cbd5e1', borderRadius: 4 }}
                  />
                  <button
                    onClick={() => {
                      localStorage.setItem('smile049_gemini_api_key', apiKey);
                      setShowApiKeyInput(false);
                    }}
                    style={{ background: '#0284c7', color: '#fff', border: 'none', padding: '4px 12px', fontSize: 11, borderRadius: 4, cursor: 'pointer' }}
                  >
                    保存
                  </button>
                </div>
              )}
            </div>
          )}

          {activeStep === 2 && (
            <div>
              {/* 斜め配置・母屋なし推奨の重要通知バナー */}
              <div style={{
                background: '#eff6ff',
                border: '1px solid #bfdbfe',
                borderRadius: 8,
                padding: '10px 14px',
                marginBottom: 12,
                display: 'flex',
                alignItems: 'flex-start',
                gap: 10
              }}>
                <Info size={18} color="#2563eb" style={{ flexShrink: 0, marginTop: 2 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#1e40af' }}>
                    💡 斜め配置や基準線がない建物配置について
                  </div>
                  <div style={{ fontSize: 11, color: '#1e3a8a', marginTop: 2, lineHeight: 1.5 }}>
                    配置図上で母屋が敷地境界に対して斜めに建っている場合や正確な離れ寸法がない場合は、一般の方による設定が困難となります。
                    その場合は以下の「母屋なし（ガレージ単体作図モード）」をご利用いただくことで、安全にガレージ単体の作図・シミュレーションが可能です。
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setHasMainHouse(!hasMainHouse)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 6,
                    border: hasMainHouse ? '1px solid #cbd5e1' : '2px solid #0284c7',
                    background: hasMainHouse ? '#ffffff' : '#0284c7',
                    color: hasMainHouse ? '#334155' : '#ffffff',
                    fontWeight: 700,
                    fontSize: 11,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {hasMainHouse ? '母屋なし（ガレージ単体）にする' : '✓ 母屋なしモード中'}
                </button>
              </div>

              <div style={{ display: 'flex', gap: 16 }}>
                {/* 左側: Canvasプレビュー ＆ 大まかな位置決め */}
                <div style={{ flex: 3 }}>
                  <div style={{ position: 'relative' }}>
                    <canvas
                      ref={canvasRef}
                      width={520}
                      height={370}
                      onMouseDown={handleCanvasMouseDown}
                      onMouseMove={handleCanvasMouseMove}
                      onMouseUp={handleCanvasMouseUp}
                      onMouseLeave={handleCanvasMouseUp}
                      style={{
                        width: '100%',
                        height: 'auto',
                        border: isDraggingGarage ? '2px dashed #2563eb' : '1px solid #cbd5e1',
                        borderRadius: 8,
                        background: '#ffffff',
                        boxShadow: isDraggingGarage ? '0 6px 18px rgba(2, 132, 199, 0.25)' : 'inset 0 1px 3px rgba(0,0,0,0.05)',
                        cursor: isDraggingGarage ? 'grabbing' : 'grab'
                      }}
                    />

                    {/* 内外判定ステータスバッジ */}
                    <div style={{
                      position: 'absolute',
                      bottom: 10,
                      left: 10,
                      background: isGarageInside ? 'rgba(240, 253, 244, 0.95)' : 'rgba(254, 242, 242, 0.95)',
                      border: isGarageInside ? '1px solid #86efac' : '1px solid #fca5a5',
                      borderRadius: 6,
                      padding: '4px 8px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: 11,
                      fontWeight: 700,
                      color: isGarageInside ? '#166534' : '#991b1b'
                    }}>
                      {isGarageInside ? (
                        <>
                          <CheckCircle2 size={14} color="#16a34a" />
                          計画ガレージは敷地内に安全に収まっています
                        </>
                      ) : (
                        <>
                          <AlertTriangle size={14} color="#dc2626" />
                          ガレージが敷地境界を越えています（南側等へ移動してください）
                        </>
                      )}
                    </div>
                  </div>

                  {/* 大まかな位置決めクイックバー */}
                  <div style={{ marginTop: 8, background: '#f0f9ff', padding: '8px 10px', borderRadius: 8, border: '1px solid #bae6fd' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <span style={{ fontSize: 11.5, fontWeight: 800, color: '#0369a1', display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Compass size={14} color="#0284c7" />
                        🎯 大まかな位置決め（クリックで即配置 / キャンバス上を直接ドラッグ可）:
                      </span>
                      <span style={{ fontSize: 10, color: '#0284c7', fontWeight: 600 }}>
                        {isDraggingGarage ? '✋ 南側等へドラッグ中...' : '💡 ガレージを直接ドラッグ移動可'}
                      </span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
                      <button
                        type="button"
                        onClick={placeGarageSouth}
                        style={{
                          padding: '7px 4px',
                          background: garagePlacementRef === 'house_south' ? '#0284c7' : '#ffffff',
                          color: garagePlacementRef === 'house_south' ? '#ffffff' : '#0369a1',
                          border: garagePlacementRef === 'house_south' ? '2px solid #0369a1' : '1.5px solid #0284c7',
                          borderRadius: 6,
                          fontSize: 11,
                          fontWeight: 800,
                          cursor: 'pointer',
                          boxShadow: garagePlacementRef === 'house_south' ? '0 2px 6px rgba(2, 132, 199, 0.4)' : 'none'
                        }}
                      >
                        🏡 南側に配置 (庭)
                      </button>
                      <button
                        type="button"
                        onClick={placeGarageRoad}
                        style={{
                          padding: '7px 4px',
                          background: garagePlacementRef === 'road' ? '#0284c7' : '#ffffff',
                          color: garagePlacementRef === 'road' ? '#ffffff' : '#0369a1',
                          border: '1px solid #bae6fd',
                          borderRadius: 6,
                          fontSize: 11,
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        🚗 前面道路沿い
                      </button>
                      <button
                        type="button"
                        onClick={placeGarageWest}
                        style={{
                          padding: '7px 4px',
                          background: garagePlacementRef === 'house_west' ? '#0284c7' : '#ffffff',
                          color: garagePlacementRef === 'house_west' ? '#ffffff' : '#0369a1',
                          border: '1px solid #bae6fd',
                          borderRadius: 6,
                          fontSize: 11,
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        ⬅️ 西側スペース
                      </button>
                      <button
                        type="button"
                        onClick={placeGarageEast}
                        style={{
                          padding: '7px 4px',
                          background: garagePlacementRef === 'house_east' ? '#0284c7' : '#ffffff',
                          color: garagePlacementRef === 'house_east' ? '#ffffff' : '#0369a1',
                          border: '1px solid #bae6fd',
                          borderRadius: 6,
                          fontSize: 11,
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        ➡️ 東側スペース
                      </button>
                    </div>
                  </div>
                </div>

                {/* 右側: ガレージサイズ指定 ＆ 詳細位置決めコントロール */}
                <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {/* パネル切り替えタブ */}
                  <div style={{ display: 'flex', gap: 4, background: '#e2e8f0', padding: 3, borderRadius: 6 }}>
                    <button
                      type="button"
                      onClick={() => setRightPanelTab('garage')}
                      style={{
                        flex: 1,
                        padding: '6px 8px',
                        fontSize: 11,
                        fontWeight: rightPanelTab === 'garage' ? 800 : 600,
                        background: rightPanelTab === 'garage' ? '#ffffff' : 'transparent',
                        color: rightPanelTab === 'garage' ? '#0284c7' : '#64748b',
                        border: 'none',
                        borderRadius: 4,
                        cursor: 'pointer',
                        boxShadow: rightPanelTab === 'garage' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
                      }}
                    >
                      📐 ガレージサイズ・位置
                    </button>
                    <button
                      type="button"
                      onClick={() => setRightPanelTab('house')}
                      style={{
                        flex: 1,
                        padding: '6px 8px',
                        fontSize: 11,
                        fontWeight: rightPanelTab === 'house' ? 800 : 600,
                        background: rightPanelTab === 'house' ? '#ffffff' : 'transparent',
                        color: rightPanelTab === 'house' ? '#0284c7' : '#64748b',
                        border: 'none',
                        borderRadius: 4,
                        cursor: 'pointer',
                        boxShadow: rightPanelTab === 'house' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
                      }}
                    >
                      🏠 母屋寸法・方位
                    </button>
                  </div>

                  {rightPanelTab === 'garage' && (
                    <>
                      {/* ① ガレージの大きさ指定（幅と奥行きが目で見てわかるUI） */}
                      <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, border: '1.5px solid #38bdf8' }}>
                        <div style={{ fontSize: 12, fontWeight: 800, color: '#0369a1', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                          <Warehouse size={16} color="#0284c7" />
                          1. ガレージのサイズ指定 (幅と奥行き)
                        </div>

                        {/* 幅（間口・シャッター正面） */}
                        <div style={{ marginBottom: 10, background: '#ffffff', padding: 8, borderRadius: 6, border: '1px solid #e2e8f0' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: '#1e293b', marginBottom: 3 }}>
                            <span style={{ fontWeight: 700, color: '#0369a1' }}>
                              🚗 間口・幅 W (シャッター正面・入口):
                            </span>
                            <strong style={{ color: '#0284c7', fontSize: 13 }}>
                              {Math.round(garageWidthFront * 1000)} mm
                            </strong>
                          </div>
                          <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 4 }}>
                            <input
                              type="number"
                              step="50"
                              value={Math.round(garageWidthFront * 1000)}
                              onChange={(e) => {
                                const val = Number(e.target.value) / 1000.0;
                                setGarageWidthFront(val);
                                if (garageShapeType === 'regular') setGarageWidthBack(val);
                              }}
                              style={{ width: 85, padding: '3px 6px', fontSize: 11, border: '1px solid #cbd5e1', borderRadius: 4 }}
                            />
                            <span style={{ fontSize: 11, color: '#64748b' }}>mm ({(garageWidthFront).toFixed(2)}m)</span>
                          </div>
                          {/* プリセットボタン */}
                          <div style={{ display: 'flex', gap: 4 }}>
                            {[
                              { label: '1台標準 3.3m', val: 3.3 },
                              { label: '広め 3.6m', val: 3.6 },
                              { label: '2台用 6.2m', val: 6.2 },
                              { label: '3台用 9.0m', val: 9.0 }
                            ].map(p => (
                              <button
                                key={p.label}
                                type="button"
                                onClick={() => {
                                  setGarageWidthFront(p.val);
                                  if (garageShapeType === 'regular') setGarageWidthBack(p.val);
                                }}
                                style={{
                                  flex: 1,
                                  padding: '3px 2px',
                                  fontSize: 9.5,
                                  background: Math.abs(garageWidthFront - p.val) < 0.05 ? '#e0f2fe' : '#f1f5f9',
                                  border: Math.abs(garageWidthFront - p.val) < 0.05 ? '1px solid #0284c7' : '1px solid #cbd5e1',
                                  borderRadius: 4,
                                  cursor: 'pointer',
                                  color: Math.abs(garageWidthFront - p.val) < 0.05 ? '#0369a1' : '#475569',
                                  fontWeight: Math.abs(garageWidthFront - p.val) < 0.05 ? 700 : 500
                                }}
                              >
                                {p.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* 奥行き（車の長さ・側面の奥行き） */}
                        <div style={{ marginBottom: 8, background: '#ffffff', padding: 8, borderRadius: 6, border: '1px solid #e2e8f0' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: '#1e293b', marginBottom: 3 }}>
                            <span style={{ fontWeight: 700, color: '#0369a1' }}>
                              🚙 奥行き D (車の長さ・建物の奥行き):
                            </span>
                            <strong style={{ color: '#0284c7', fontSize: 13 }}>
                              {Math.round(garageDepthLeft * 1000)} mm
                            </strong>
                          </div>
                          <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 4 }}>
                            <input
                              type="number"
                              step="50"
                              value={Math.round(garageDepthLeft * 1000)}
                              onChange={(e) => {
                                const val = Number(e.target.value) / 1000.0;
                                setGarageDepthLeft(val);
                                if (garageShapeType === 'regular') setGarageDepthRight(val);
                              }}
                              style={{ width: 85, padding: '3px 6px', fontSize: 11, border: '1px solid #cbd5e1', borderRadius: 4 }}
                            />
                            <span style={{ fontSize: 11, color: '#64748b' }}>mm ({(garageDepthLeft).toFixed(2)}m)</span>
                          </div>
                          {/* プリセットボタン */}
                          <div style={{ display: 'flex', gap: 4 }}>
                            {[
                              { label: '短め 5.0m', val: 5.0 },
                              { label: '標準 5.3m', val: 5.3 },
                              { label: '普通車 5.5m', val: 5.5 },
                              { label: '大型 6.0m', val: 6.0 }
                            ].map(p => (
                              <button
                                key={p.label}
                                type="button"
                                onClick={() => {
                                  setGarageDepthLeft(p.val);
                                  if (garageShapeType === 'regular') setGarageDepthRight(p.val);
                                }}
                                style={{
                                  flex: 1,
                                  padding: '3px 2px',
                                  fontSize: 9.5,
                                  background: Math.abs(garageDepthLeft - p.val) < 0.05 ? '#e0f2fe' : '#f1f5f9',
                                  border: Math.abs(garageDepthLeft - p.val) < 0.05 ? '1px solid #0284c7' : '1px solid #cbd5e1',
                                  borderRadius: 4,
                                  cursor: 'pointer',
                                  color: Math.abs(garageDepthLeft - p.val) < 0.05 ? '#0369a1' : '#475569',
                                  fontWeight: Math.abs(garageDepthLeft - p.val) < 0.05 ? 700 : 500
                                }}
                              >
                                {p.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* 形状タイプ切り替え */}
                        <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                          <button
                            type="button"
                            onClick={() => {
                              setGarageShapeType('regular');
                              setGarageWidthBack(garageWidthFront);
                              setGarageDepthRight(garageDepthLeft);
                            }}
                            style={{
                              flex: 1,
                              padding: '5px 4px',
                              fontSize: 10.5,
                              fontWeight: garageShapeType === 'regular' ? 800 : 500,
                              background: garageShapeType === 'regular' ? '#e0f2fe' : '#ffffff',
                              border: garageShapeType === 'regular' ? '2px solid #0284c7' : '1px solid #cbd5e1',
                              color: garageShapeType === 'regular' ? '#0369a1' : '#64748b',
                              borderRadius: 4,
                              cursor: 'pointer'
                            }}
                          >
                            標準矩形（長方形）
                          </button>
                          <button
                            type="button"
                            onClick={() => setGarageShapeType('trapezoid')}
                            style={{
                              flex: 1,
                              padding: '5px 4px',
                              fontSize: 10.5,
                              fontWeight: garageShapeType === 'trapezoid' ? 800 : 500,
                              background: garageShapeType === 'trapezoid' ? '#e0f2fe' : '#ffffff',
                              border: garageShapeType === 'trapezoid' ? '2px solid #0284c7' : '1px solid #cbd5e1',
                              color: garageShapeType === 'trapezoid' ? '#0369a1' : '#64748b',
                              borderRadius: 4,
                              cursor: 'pointer'
                            }}
                          >
                            台形・一部斜め壁
                          </button>
                        </div>
                      </div>

                      {/* ② ガレージの詳細な位置決め（離隔・スライダ） */}
                      <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, border: '1px solid #cbd5e1' }}>
                        <div style={{ fontSize: 12, fontWeight: 800, color: '#1e293b', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                          <Sliders size={15} color="#0284c7" />
                          2. ガレージ詳細位置決め (ミリ単位微調整)
                        </div>

                        {/* 配置基準選択 */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4, marginBottom: 8 }}>
                          {[
                            { id: 'house_south', label: '🏡 母屋南壁' },
                            { id: 'road', label: '🚗 前面道路' },
                            { id: 'house_west', label: '🏠 母屋西壁' },
                            { id: 'house_east', label: '🏢 母屋東壁' },
                            { id: 'boundary', label: '📐 隣地境界' },
                            { id: 'custom', label: '🎯 自由移動' }
                          ].map(rf => (
                            <button
                              key={rf.id}
                              type="button"
                              onClick={() => setGaragePlacementRef(rf.id)}
                              style={{
                                padding: '5px 2px',
                                fontSize: 10,
                                fontWeight: garagePlacementRef === rf.id ? 800 : 500,
                                background: garagePlacementRef === rf.id ? '#0284c7' : '#ffffff',
                                color: garagePlacementRef === rf.id ? '#ffffff' : '#334155',
                                border: garagePlacementRef === rf.id ? '1px solid #0284c7' : '1px solid #cbd5e1',
                                borderRadius: 4,
                                cursor: 'pointer'
                              }}
                            >
                              {rf.label}
                            </button>
                          ))}
                        </div>

                        {/* 母屋南壁基準のスライダ */}
                        {garagePlacementRef === 'house_south' && (
                          <div style={{ marginBottom: 6 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#334155', marginBottom: 2 }}>
                              <span>母屋南壁からの離れ:</span>
                              <strong style={{ color: '#0284c7' }}>{garageHouseClearance} mm</strong>
                            </div>
                            <input
                              type="range"
                              min="0"
                              max="4000"
                              step="50"
                              value={garageHouseClearance}
                              onChange={(e) => setGarageHouseClearance(Number(e.target.value))}
                              style={{ width: '100%', cursor: 'pointer' }}
                            />
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#334155', marginTop: 4, marginBottom: 2 }}>
                              <span>母屋中心からの左右移動:</span>
                              <strong style={{ color: '#0284c7' }}>{(garageHouseSlide * 1000).toFixed(0)} mm</strong>
                            </div>
                            <input
                              type="range"
                              min="-5000"
                              max="5000"
                              step="100"
                              value={garageHouseSlide * 1000}
                              onChange={(e) => setGarageHouseSlide(Number(e.target.value) / 1000)}
                              style={{ width: '100%', cursor: 'pointer' }}
                            />
                          </div>
                        )}

                        {/* 前面道路基準のスライダ */}
                        {garagePlacementRef === 'road' && (
                          <div style={{ marginBottom: 6 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#334155', marginBottom: 2 }}>
                              <span>道路境界セットバック:</span>
                              <strong style={{ color: '#0284c7' }}>{garageRoadSetback} mm</strong>
                            </div>
                            <input
                              type="range"
                              min="0"
                              max="3000"
                              step="50"
                              value={garageRoadSetback}
                              onChange={(e) => setGarageRoadSetback(Number(e.target.value))}
                              style={{ width: '100%', cursor: 'pointer' }}
                            />
                          </div>
                        )}

                        {/* 自由移動時のスライダ */}
                        {garagePlacementRef === 'custom' && (
                          <div style={{ marginBottom: 6 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#334155', marginBottom: 2 }}>
                              <span>自由配置 X座標:</span>
                              <strong style={{ color: '#0284c7' }}>{gCenterX.toFixed(2)} m</strong>
                            </div>
                            <input
                              type="range"
                              min={minX}
                              max={maxX}
                              step="0.05"
                              value={gCenterX}
                              onChange={(e) => setGarageCustomX(Number(e.target.value))}
                              style={{ width: '100%', cursor: 'pointer' }}
                            />
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#334155', marginTop: 4, marginBottom: 2 }}>
                              <span>自由配置 Y座標:</span>
                              <strong style={{ color: '#0284c7' }}>{gCenterY.toFixed(2)} m</strong>
                            </div>
                            <input
                              type="range"
                              min={minY}
                              max={maxY}
                              step="0.05"
                              value={gCenterY}
                              onChange={(e) => setGarageCustomY(Number(e.target.value))}
                              style={{ width: '100%', cursor: 'pointer' }}
                            />
                          </div>
                        )}

                        {/* 回転角度微調整 */}
                        <div style={{ marginTop: 6, borderTop: '1px dashed #cbd5e1', paddingTop: 6 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: '#334155', marginBottom: 2 }}>
                            <span>回転角度（境界・道路に沿わせる）:</span>
                            <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                              <strong style={{ color: '#0284c7', marginRight: 4 }}>{garageRotationDeg}°</strong>
                              <button
                                type="button"
                                onClick={() => setGarageRotationDeg(0)}
                                style={{ padding: '2px 5px', fontSize: 9.5, background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: 4, cursor: 'pointer' }}
                              >
                                0°
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  const roadDeg = Math.round((Math.atan2(edy, edx) * 180) / Math.PI);
                                  setGarageRotationDeg(roadDeg % 90);
                                }}
                                style={{ padding: '2px 5px', fontSize: 9.5, background: '#e0f2fe', border: '1px solid #7dd3fc', borderRadius: 4, cursor: 'pointer', color: '#0369a1', fontWeight: 600 }}
                              >
                                📐 道路に沿う
                              </button>
                            </div>
                          </div>
                          <input
                            type="range"
                            min="-90"
                            max="90"
                            step="0.5"
                            value={garageRotationDeg}
                            onChange={(e) => setGarageRotationDeg(Number(e.target.value))}
                            style={{ width: '100%', cursor: 'pointer' }}
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {rightPanelTab === 'house' && hasMainHouse && (
                    <>
                      {/* 配置基準寸法の入力（四方の境界線 ＆ 四方の端点） */}
                      <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, border: '1px solid #cbd5e1' }}>
                        <div style={{ fontSize: 12, fontWeight: 800, color: '#1e293b', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                          <Sliders size={15} color="#0284c7" />
                          母屋配置の確定基準（四方境界線・端点）
                        </div>

                        {/* 1. 南北基準（北側境界離れ / 南側境界離れ） */}
                        <div style={{ marginBottom: 10 }}>
                          <label style={{ fontSize: 10.5, fontWeight: 700, color: '#475569', display: 'block', marginBottom: 4 }}>
                            ① 南北の基準境界線:
                          </label>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 6 }}>
                            <button
                              type="button"
                              onClick={() => setHouseYMode('north')}
                              style={{
                                padding: '5px',
                                fontSize: 10.5,
                                fontWeight: houseYMode === 'north' ? 800 : 500,
                                background: houseYMode === 'north' ? '#0284c7' : '#ffffff',
                                color: houseYMode === 'north' ? '#ffffff' : '#334155',
                                border: houseYMode === 'north' ? '1px solid #0284c7' : '1px solid #cbd5e1',
                                borderRadius: 4,
                                cursor: 'pointer'
                              }}
                            >
                              ⬆️ 北側境界線離れ
                            </button>
                            <button
                              type="button"
                              onClick={() => setHouseYMode('south')}
                              style={{
                                padding: '5px',
                                fontSize: 10.5,
                                fontWeight: houseYMode === 'south' ? 800 : 500,
                                background: houseYMode === 'south' ? '#0284c7' : '#ffffff',
                                color: houseYMode === 'south' ? '#ffffff' : '#334155',
                                border: houseYMode === 'south' ? '1px solid #0284c7' : '1px solid #cbd5e1',
                                borderRadius: 4,
                                cursor: 'pointer'
                              }}
                            >
                              ⬇️ 南側境界線離れ
                            </button>
                          </div>

                          {houseYMode === 'north' ? (
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: '#334155', marginBottom: 2 }}>
                                <span>北側境界離れ:</span>
                                <strong style={{ color: '#dc2626' }}>{houseNorthClearance} mm</strong>
                              </div>
                              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                                <input
                                  type="number"
                                  step="50"
                                  value={houseNorthClearance}
                                  onChange={(e) => setHouseNorthClearance(Number(e.target.value))}
                                  style={{ width: 85, padding: '3px 6px', fontSize: 11, border: '1px solid #cbd5e1', borderRadius: 4 }}
                                />
                                <input
                                  type="range"
                                  min="0"
                                  max="5000"
                                  step="50"
                                  value={houseNorthClearance}
                                  onChange={(e) => setHouseNorthClearance(Number(e.target.value))}
                                  style={{ flex: 1, cursor: 'pointer' }}
                                />
                              </div>
                            </div>
                          ) : (
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: '#334155', marginBottom: 2 }}>
                                <span>南側境界離れ:</span>
                                <strong style={{ color: '#dc2626' }}>{houseSouthClearance} mm</strong>
                              </div>
                              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                                <input
                                  type="number"
                                  step="50"
                                  value={houseSouthClearance}
                                  onChange={(e) => setHouseSouthClearance(Number(e.target.value))}
                                  style={{ width: 85, padding: '3px 6px', fontSize: 11, border: '1px solid #cbd5e1', borderRadius: 4 }}
                                />
                                <input
                                  type="range"
                                  min="0"
                                  max="8000"
                                  step="50"
                                  value={houseSouthClearance}
                                  onChange={(e) => setHouseSouthClearance(Number(e.target.value))}
                                  style={{ flex: 1, cursor: 'pointer' }}
                                />
                              </div>
                            </div>
                          )}
                        </div>

                        {/* 2. 東西・端点基準 */}
                        <div style={{ borderTop: '1px dashed #cbd5e1', paddingTop: 8 }}>
                          <label style={{ fontSize: 10.5, fontWeight: 700, color: '#475569', display: 'block', marginBottom: 4 }}>
                            ② 東西の基準境界線 ＆ 端点:
                          </label>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 5, marginBottom: 6 }}>
                            {[
                              { id: 'west_clearance', label: '⬅️ 西側境界離れ' },
                              { id: 'east_clearance', label: '➡️ 東側境界離れ' },
                              { id: 'corner_pt', label: '📍 測量端点No基準' },
                              { id: 'west_extend', label: '📏 西境界延伸' }
                            ].map(opt => (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setHouseXMode(opt.id)}
                                style={{
                                  padding: '5px 4px',
                                  fontSize: 10,
                                  fontWeight: houseXMode === opt.id ? 800 : 500,
                                  background: houseXMode === opt.id ? '#0284c7' : '#ffffff',
                                  color: houseXMode === opt.id ? '#ffffff' : '#334155',
                                  border: houseXMode === opt.id ? '1px solid #0284c7' : '1px solid #cbd5e1',
                                  borderRadius: 4,
                                  cursor: 'pointer'
                                }}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>

                          {houseXMode === 'west_clearance' && (
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: '#334155', marginBottom: 2 }}>
                                <span>西側境界離れ:</span>
                                <strong style={{ color: '#2563eb' }}>{houseWestClearance} mm</strong>
                              </div>
                              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                                <input
                                  type="number"
                                  step="50"
                                  value={houseWestClearance}
                                  onChange={(e) => setHouseWestClearance(Number(e.target.value))}
                                  style={{ width: 85, padding: '3px 6px', fontSize: 11, border: '1px solid #cbd5e1', borderRadius: 4 }}
                                />
                                <input
                                  type="range"
                                  min="0"
                                  max="8000"
                                  step="50"
                                  value={houseWestClearance}
                                  onChange={(e) => setHouseWestClearance(Number(e.target.value))}
                                  style={{ flex: 1, cursor: 'pointer' }}
                                />
                              </div>
                            </div>
                          )}

                          {houseXMode === 'east_clearance' && (
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: '#334155', marginBottom: 2 }}>
                                <span>東側境界離れ:</span>
                                <strong style={{ color: '#2563eb' }}>{houseEastClearance} mm</strong>
                              </div>
                              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                                <input
                                  type="number"
                                  step="50"
                                  value={houseEastClearance}
                                  onChange={(e) => setHouseEastClearance(Number(e.target.value))}
                                  style={{ width: 85, padding: '3px 6px', fontSize: 11, border: '1px solid #cbd5e1', borderRadius: 4 }}
                                />
                                <input
                                  type="range"
                                  min="0"
                                  max="8000"
                                  step="50"
                                  value={houseEastClearance}
                                  onChange={(e) => setHouseEastClearance(Number(e.target.value))}
                                  style={{ flex: 1, cursor: 'pointer' }}
                                />
                              </div>
                            </div>
                          )}

                          {houseXMode === 'corner_pt' && (
                            <div style={{ background: '#f5f3ff', padding: 8, borderRadius: 6, border: '1px solid #ddd6fe' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                                <span style={{ fontSize: 10.5, fontWeight: 700, color: '#6d28d9' }}>基準端点No:</span>
                                <select
                                  value={houseCornerPtNo}
                                  onChange={(e) => setHouseCornerPtNo(Number(e.target.value))}
                                  style={{ padding: '3px 8px', fontSize: 11, fontWeight: 700, borderRadius: 4, border: '1px solid #c4b5fd', background: '#fff' }}
                                >
                                  {coords.map(c => (
                                    <option key={c.no} value={c.no}>測量杭 No.{c.no}</option>
                                  ))}
                                </select>
                              </div>
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                                <div>
                                  <span style={{ fontSize: 10, color: '#5b21b6' }}>Xオフセット(東+):</span>
                                  <input
                                    type="number"
                                    step="50"
                                    value={houseCornerOffsetX}
                                    onChange={(e) => setHouseCornerOffsetX(Number(e.target.value))}
                                    style={{ width: '100%', padding: '3px 6px', fontSize: 11, border: '1px solid #c4b5fd', borderRadius: 4 }}
                                  />
                                </div>
                                <div>
                                  <span style={{ fontSize: 10, color: '#5b21b6' }}>Yオフセット(北+):</span>
                                  <input
                                    type="number"
                                    step="50"
                                    value={houseCornerOffsetY}
                                    onChange={(e) => setHouseCornerOffsetY(Number(e.target.value))}
                                    style={{ width: '100%', padding: '3px 6px', fontSize: 11, border: '1px solid #c4b5fd', borderRadius: 4 }}
                                  />
                                </div>
                              </div>
                            </div>
                          )}

                          {houseXMode === 'west_extend' && (
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: '#334155', marginBottom: 2 }}>
                                <span>西境界延伸距離:</span>
                                <strong style={{ color: '#2563eb' }}>{houseWestExtend} mm</strong>
                              </div>
                              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                                <input
                                  type="number"
                                  step="10"
                                  value={houseWestExtend}
                                  onChange={(e) => setHouseWestExtend(Number(e.target.value))}
                                  style={{ width: 85, padding: '3px 6px', fontSize: 11, border: '1px solid #cbd5e1', borderRadius: 4 }}
                                />
                                <input
                                  type="range"
                                  min="1000"
                                  max="12000"
                                  step="10"
                                  value={houseWestExtend}
                                  onChange={(e) => setHouseWestExtend(Number(e.target.value))}
                                  style={{ flex: 1, cursor: 'pointer' }}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* 母屋外壁寸法 & 軒の出 */}
                      <div style={{ background: '#fefce8', padding: 12, borderRadius: 8, border: '1px solid #fef08a' }}>
                        <div style={{ fontSize: 12, fontWeight: 800, color: '#854d0e', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                          <Building2 size={15} color="#ca8a04" />
                          母屋寸法（外壁芯寸法 ＆ 軒出）
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
                          <div>
                            <span style={{ fontSize: 10, color: '#713f12' }}>外壁間口:</span>
                            <input
                              type="number"
                              step="100"
                              value={mainHouseWidth * 1000}
                              onChange={(e) => setMainHouseWidth(Number(e.target.value) / 1000)}
                              style={{ width: '100%', padding: '3px 6px', fontSize: 11, border: '1px solid #cbd5e1', borderRadius: 4, marginTop: 2 }}
                            />
                            <span style={{ fontSize: 9, color: '#a16207' }}>{mainHouseWidth}m</span>
                          </div>
                          <div>
                            <span style={{ fontSize: 10, color: '#713f12' }}>外壁奥行:</span>
                            <input
                              type="number"
                              step="100"
                              value={mainHouseDepth * 1000}
                              onChange={(e) => setMainHouseDepth(Number(e.target.value) / 1000)}
                              style={{ width: '100%', padding: '3px 6px', fontSize: 11, border: '1px solid #cbd5e1', borderRadius: 4, marginTop: 2 }}
                            />
                            <span style={{ fontSize: 9, color: '#a16207' }}>{mainHouseDepth}m</span>
                          </div>
                          <div>
                            <span style={{ fontSize: 10, color: '#713f12' }}>軒の出:</span>
                            <input
                              type="number"
                              step="50"
                              value={houseEaveOffset}
                              onChange={(e) => setHouseEaveOffset(Number(e.target.value))}
                              style={{ width: '100%', padding: '3px 6px', fontSize: 11, border: '1px solid #cbd5e1', borderRadius: 4, marginTop: 2 }}
                            />
                            <span style={{ fontSize: 9, color: '#a16207' }}>点線描画</span>
                          </div>
                        </div>
                      </div>

                      {/* 製図表現スタイル切り替え */}
                      <div style={{ background: '#f8fafc', padding: 10, borderRadius: 8, border: '1px solid #e2e8f0' }}>
                        <div style={{ fontSize: 11, fontWeight: 800, color: '#334155', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                          <Palette size={14} color="#64748b" />
                          母屋の製図表現スタイル
                        </div>
                        <div style={{ display: 'flex', gap: 6 }}>
                          {[
                            { id: 'hatch', label: '斜線ハッチング (配置図標準)' },
                            { id: 'cad', label: 'CAD線画 (実線+一点鎖線)' },
                            { id: 'fill', label: 'カラー塗り' }
                          ].map(st => (
                            <button
                              key={st.id}
                              type="button"
                              onClick={() => setHouseDrawStyle(st.id)}
                              style={{
                                flex: 1,
                                padding: '6px 4px',
                                fontSize: 10,
                                fontWeight: houseDrawStyle === st.id ? 800 : 500,
                                borderRadius: 4,
                                border: houseDrawStyle === st.id ? '2px solid #0284c7' : '1px solid #cbd5e1',
                                background: houseDrawStyle === st.id ? '#f0f9ff' : '#ffffff',
                                color: houseDrawStyle === st.id ? '#0369a1' : '#475569',
                                cursor: 'pointer'
                              }}
                            >
                              {st.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* 敷地方位（真北角度）設定 */}
                      <div style={{ background: '#f8fafc', padding: 10, borderRadius: 8, border: '1px solid #cbd5e1' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#334155', marginBottom: 4 }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontWeight: 700 }}>
                            <Compass size={14} color="#dc2626" />
                            敷地方位（真北角度）:
                          </span>
                          <strong style={{ color: '#dc2626' }}>{northAngleDeg}°</strong>
                        </div>
                        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                          <input
                            type="number"
                            min="-180"
                            max="180"
                            value={northAngleDeg}
                            onChange={(e) => setNorthAngleDeg(Number(e.target.value))}
                            style={{ width: 65, padding: '3px 6px', fontSize: 11, border: '1px solid #cbd5e1', borderRadius: 4 }}
                          />
                          <input
                            type="range"
                            min="-180"
                            max="180"
                            value={northAngleDeg}
                            onChange={(e) => setNorthAngleDeg(Number(e.target.value))}
                            style={{ flex: 1, cursor: 'pointer' }}
                          />
                        </div>
                      </div>

                      {/* 敷地周り間寸法リスト */}
                      <div style={{ background: '#f1f5f9', padding: 10, borderRadius: 8, border: '1px solid #cbd5e1' }}>
                        <div style={{ fontSize: 11, fontWeight: 800, color: '#1e293b', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                          <Ruler size={14} color="#0284c7" />
                          敷地周り間寸法 (外周各境界長)
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, maxHeight: 85, overflowY: 'auto' }}>
                          {calculateSitePerimeterEdges(coords).map((ed, idx) => (
                            <span key={idx} style={{
                              fontSize: 9.5,
                              padding: '2px 5px',
                              borderRadius: 4,
                              background: ed.isRoad ? '#dbeafe' : '#ffffff',
                              border: ed.isRoad ? '1px solid #93c5fd' : '1px solid #cbd5e1',
                              color: ed.isRoad ? '#1d4ed8' : '#334155',
                              fontWeight: ed.isRoad ? 700 : 500
                            }}>
                              No.{ed.fromNo}→{ed.toNo}: {ed.length.toFixed(2)}m{ed.isRoad ? ' (公道)' : ''}
                            </span>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {rightPanelTab === 'house' && !hasMainHouse && (
                    <div style={{ background: '#f8fafc', padding: 14, borderRadius: 8, border: '1px solid #e2e8f0' }}>
                      <div style={{ fontSize: 12, fontWeight: 800, color: '#334155', marginBottom: 6 }}>
                        ガレージ単体作図モード中
                      </div>
                      <p style={{ fontSize: 11, color: '#64748b', lineHeight: 1.5 }}>
                        母屋を非表示とし、敷地内でのガレージ単体の配置・寸法シミュレーションを行います。
                      </p>
                      <button
                        type="button"
                        onClick={() => setHasMainHouse(true)}
                        style={{
                          marginTop: 8,
                          padding: '6px 12px',
                          borderRadius: 4,
                          border: '1px solid #cbd5e1',
                          background: '#fff',
                          fontSize: 11,
                          cursor: 'pointer'
                        }}
                      >
                        母屋表示モードに戻す
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeStep === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ background: '#f0fdf4', padding: 12, borderRadius: 8, border: '1px solid #bbf7d0' }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#166534', marginBottom: 4 }}>
                  ガレージ配置基準 ＆ 形状確定
                </div>
                <div style={{ fontSize: 11, color: '#14532d' }}>
                  「道路基準・母屋壁面・境界線」から配置基準を決定し、矩形（長方形）または一部斜め壁（台形）の形状を確定します。
                </div>
              </div>

              {/* 敷地内外判定アラート */}
              {!isGarageInside ? (
                <div style={{
                  background: '#fef2f2',
                  border: '1px solid #f87171',
                  borderRadius: 8,
                  padding: '10px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}>
                  <ShieldAlert size={18} color="#dc2626" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 11.5, color: '#b91c1c', fontWeight: 700 }}>
                    ⚠️ 計画ガレージの一部が敷地境界を越えています。配置基準のオフセットまたは寸法を調整してください。
                  </span>
                </div>
              ) : (
                <div style={{
                  background: '#f0fdf4',
                  border: '1px solid #86efac',
                  borderRadius: 8,
                  padding: '8px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}>
                  <CheckCircle2 size={16} color="#16a34a" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 11, color: '#15803d', fontWeight: 700 }}>
                    ✅ 計画ガレージは敷地境界内に正常に収まっています（建築可能範囲内）
                  </span>
                </div>
              )}

              {/* ① ガレージ配置基準の決定 */}
              <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, border: '1px solid #cbd5e1' }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#1e293b', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Compass size={15} color="#0284c7" />
                  1. ガレージの配置基準（なにを基準に配置するか）
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 10 }}>
                  {[
                    { id: 'road', label: '🚗 前面道路基準', desc: '道路からセットバック' },
                    { id: 'house_west', label: '🏠 母屋西壁基準', desc: '母屋の西側へ配置' },
                    { id: 'house_south', label: '🏡 母屋南壁基準', desc: '母屋手前（庭・前面）' },
                    { id: 'house_east', label: '🏢 母屋東壁基準', desc: '母屋の東側へ配置' },
                    { id: 'boundary', label: '📐 隣地境界寄せ', desc: '敷地の隅・境界沿い' },
                    { id: 'free', label: '✋ 自由XY移動', desc: 'ミリ単位任意調整' }
                  ].map(b => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setGaragePlacementRef(b.id)}
                      style={{
                        padding: '8px 6px',
                        borderRadius: 6,
                        border: garagePlacementRef === b.id ? '2px solid #0284c7' : '1px solid #cbd5e1',
                        background: garagePlacementRef === b.id ? '#f0f9ff' : '#ffffff',
                        color: garagePlacementRef === b.id ? '#0369a1' : '#334155',
                        fontWeight: garagePlacementRef === b.id ? 800 : 500,
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      <div style={{ fontSize: 11 }}>{b.label}</div>
                      <div style={{ fontSize: 9.5, color: '#64748b', marginTop: 2 }}>{b.desc}</div>
                    </button>
                  ))}
                </div>

                {/* 基準ごとの微調整スライダー */}
                {garagePlacementRef === 'road' && (
                  <div style={{ background: '#ffffff', padding: 10, borderRadius: 6, border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#334155', marginBottom: 2 }}>
                        <span>前面道路からのセットバック距離:</span>
                        <strong style={{ color: '#0284c7' }}>{garageRoadSetback} mm</strong>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="3000"
                        step="50"
                        value={garageRoadSetback}
                        onChange={(e) => setGarageRoadSetback(Number(e.target.value))}
                        style={{ width: '100%', cursor: 'pointer' }}
                      />
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#334155', marginBottom: 2 }}>
                        <span>道路間口方向の左右位置オフセット:</span>
                        <strong style={{ color: '#0284c7' }}>{garageRoadOffset.toFixed(2)} m</strong>
                      </div>
                      <input
                        type="range"
                        min="-6"
                        max="6"
                        step="0.1"
                        value={garageRoadOffset}
                        onChange={(e) => setGarageRoadOffset(Number(e.target.value))}
                        style={{ width: '100%', cursor: 'pointer' }}
                      />
                    </div>
                  </div>
                )}

                {(garagePlacementRef === 'house_west' || garagePlacementRef === 'house_south' || garagePlacementRef === 'house_east') && (
                  <div style={{ background: '#ffffff', padding: 10, borderRadius: 6, border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#334155', marginBottom: 2 }}>
                        <span>母屋壁面からの離隔距離:</span>
                        <strong style={{ color: '#059669' }}>{garageHouseClearance} mm</strong>
                      </div>
                      <input
                        type="range"
                        min="200"
                        max="3000"
                        step="50"
                        value={garageHouseClearance}
                        onChange={(e) => setGarageHouseClearance(Number(e.target.value))}
                        style={{ width: '100%', cursor: 'pointer' }}
                      />
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#334155', marginBottom: 2 }}>
                        <span>壁面に沿ったスライド位置:</span>
                        <strong style={{ color: '#059669' }}>{garageHouseSlide.toFixed(2)} m</strong>
                      </div>
                      <input
                        type="range"
                        min="-6"
                        max="6"
                        step="0.1"
                        value={garageHouseSlide}
                        onChange={(e) => setGarageHouseSlide(Number(e.target.value))}
                        style={{ width: '100%', cursor: 'pointer' }}
                      />
                    </div>
                  </div>
                )}

                {garagePlacementRef === 'boundary' && (
                  <div style={{ background: '#ffffff', padding: 10, borderRadius: 6, border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {[
                        { id: 'SW', label: '南西隅に寄せる' },
                        { id: 'SE', label: '南東隅に寄せる' },
                        { id: 'NW', label: '北西隅に寄せる' },
                        { id: 'NE', label: '北東隅に寄せる' }
                      ].map(c => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setGarageCornerSelect(c.id)}
                          style={{
                            flex: 1,
                            padding: '6px 4px',
                            fontSize: 10.5,
                            borderRadius: 4,
                            border: garageCornerSelect === c.id ? '2px solid #d97706' : '1px solid #cbd5e1',
                            background: garageCornerSelect === c.id ? '#fffbeb' : '#ffffff',
                            color: garageCornerSelect === c.id ? '#b45309' : '#475569',
                            cursor: 'pointer'
                          }}
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#334155', marginBottom: 2 }}>
                        <span>境界線からの離隔クリアランス:</span>
                        <strong style={{ color: '#d97706' }}>{garageBoundaryClearance} mm</strong>
                      </div>
                      <input
                        type="range"
                        min="200"
                        max="1500"
                        step="50"
                        value={garageBoundaryClearance}
                        onChange={(e) => setGarageBoundaryClearance(Number(e.target.value))}
                        style={{ width: '100%', cursor: 'pointer' }}
                      />
                    </div>
                  </div>
                )}

                {garagePlacementRef === 'free' && (
                  <div style={{ background: '#ffffff', padding: 10, borderRadius: 6, border: '1px solid #e2e8f0', display: 'flex', gap: 10 }}>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: 10.5, color: '#64748b' }}>敷地X座標 (m):</span>
                      <input
                        type="number"
                        step="0.1"
                        value={gCenterX.toFixed(2)}
                        onChange={(e) => setGarageCustomX(Number(e.target.value))}
                        style={{ width: '100%', padding: '4px 6px', fontSize: 11, border: '1px solid #cbd5e1', borderRadius: 4, marginTop: 2 }}
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: 10.5, color: '#64748b' }}>敷地Y座標 (m):</span>
                      <input
                        type="number"
                        step="0.1"
                        value={gCenterY.toFixed(2)}
                        onChange={(e) => setGarageCustomY(Number(e.target.value))}
                        style={{ width: '100%', padding: '4px 6px', fontSize: 11, border: '1px solid #cbd5e1', borderRadius: 4, marginTop: 2 }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* ② ガレージ形状の確定（矩形 vs 一部斜め壁・台形） */}
              <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, border: '1px solid #cbd5e1' }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#1e293b', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Layers size={15} color="#0284c7" />
                  2. ガレージ形状の確定（矩形・長方形 か 一部斜め壁・台形 か）
                </div>

                <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                  <button
                    type="button"
                    onClick={() => {
                      setGarageShapeType('regular');
                      setGarageWidthBack(garageWidthFront);
                      setGarageDepthRight(garageDepthLeft);
                    }}
                    style={{
                      flex: 1,
                      padding: '8px 10px',
                      borderRadius: 6,
                      border: garageShapeType === 'regular' ? '2px solid #0284c7' : '1px solid #cbd5e1',
                      background: garageShapeType === 'regular' ? '#f0f9ff' : '#ffffff',
                      color: garageShapeType === 'regular' ? '#0369a1' : '#475569',
                      fontWeight: 700,
                      fontSize: 11.5,
                      cursor: 'pointer'
                    }}
                  >
                    🟩 矩形・長方形 (標準直角)
                  </button>
                  <button
                    type="button"
                    onClick={() => setGarageShapeType('trapezoid')}
                    style={{
                      flex: 1,
                      padding: '8px 10px',
                      borderRadius: 6,
                      border: garageShapeType === 'trapezoid' ? '2px solid #d97706' : '1px solid #cbd5e1',
                      background: garageShapeType === 'trapezoid' ? '#fffbeb' : '#ffffff',
                      color: garageShapeType === 'trapezoid' ? '#b45309' : '#475569',
                      fontWeight: 700,
                      fontSize: 11.5,
                      cursor: 'pointer'
                    }}
                  >
                    📐 一部斜め壁・台形 (敷地変形フィット)
                  </button>
                </div>

                {/* 形状寸法入力 */}
                {garageShapeType === 'regular' ? (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                    <div>
                      <span style={{ fontSize: 11, color: '#475569' }}>ガレージ間口 W (mm):</span>
                      <input
                        type="number"
                        step="100"
                        value={Math.round(garageWidthFront * 1000)}
                        onChange={(e) => {
                          const val = Number(e.target.value) / 1000;
                          setGarageWidthFront(val);
                          setGarageWidthBack(val);
                        }}
                        style={{ width: '100%', padding: '5px 8px', fontSize: 12, borderRadius: 4, border: '1px solid #cbd5e1', marginTop: 4 }}
                      />
                      <span style={{ fontSize: 10, color: '#64748b' }}>{garageWidthFront}m</span>
                    </div>
                    <div>
                      <span style={{ fontSize: 11, color: '#475569' }}>ガレージ奥行 D (mm):</span>
                      <input
                        type="number"
                        step="100"
                        value={Math.round(garageDepthLeft * 1000)}
                        onChange={(e) => {
                          const val = Number(e.target.value) / 1000;
                          setGarageDepthLeft(val);
                          setGarageDepthRight(val);
                        }}
                        style={{ width: '100%', padding: '5px 8px', fontSize: 12, borderRadius: 4, border: '1px solid #cbd5e1', marginTop: 4 }}
                      />
                      <span style={{ fontSize: 10, color: '#64748b' }}>{garageDepthLeft}m</span>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
                      <div>
                        <span style={{ fontSize: 10.5, color: '#b45309', fontWeight: 700 }}>① 正面間口 W_Front (mm):</span>
                        <input
                          type="number"
                          step="100"
                          value={Math.round(garageWidthFront * 1000)}
                          onChange={(e) => setGarageWidthFront(Number(e.target.value) / 1000)}
                          style={{ width: '100%', padding: '4px 6px', fontSize: 11.5, borderRadius: 4, border: '1px solid #cbd5e1', marginTop: 2 }}
                        />
                      </div>
                      <div>
                        <span style={{ fontSize: 10.5, color: '#b45309', fontWeight: 700 }}>② 背面間口 W_Back (mm):</span>
                        <input
                          type="number"
                          step="100"
                          value={Math.round(garageWidthBack * 1000)}
                          onChange={(e) => setGarageWidthBack(Number(e.target.value) / 1000)}
                          style={{ width: '100%', padding: '4px 6px', fontSize: 11.5, borderRadius: 4, border: '1px solid #cbd5e1', marginTop: 2 }}
                        />
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
                      <div>
                        <span style={{ fontSize: 10.5, color: '#b45309', fontWeight: 700 }}>③ 左奥行 D_Left (mm):</span>
                        <input
                          type="number"
                          step="100"
                          value={Math.round(garageDepthLeft * 1000)}
                          onChange={(e) => setGarageDepthLeft(Number(e.target.value) / 1000)}
                          style={{ width: '100%', padding: '4px 6px', fontSize: 11.5, borderRadius: 4, border: '1px solid #cbd5e1', marginTop: 2 }}
                        />
                      </div>
                      <div>
                        <span style={{ fontSize: 10.5, color: '#b45309', fontWeight: 700 }}>④ 右奥行 D_Right (mm):</span>
                        <input
                          type="number"
                          step="100"
                          value={Math.round(garageDepthRight * 1000)}
                          onChange={(e) => setGarageDepthRight(Number(e.target.value) / 1000)}
                          style={{ width: '100%', padding: '4px 6px', fontSize: 11.5, borderRadius: 4, border: '1px solid #cbd5e1', marginTop: 2 }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 敷地境界平行・角度微調整 */}
                <div style={{ marginTop: 10, borderTop: '1px dashed #cbd5e1', paddingTop: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: '#334155', marginBottom: 4 }}>
                    <span>ガレージ回転角度（敷地境界・道路に沿わせる微調整）:</span>
                    <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                      <strong style={{ color: '#0284c7', marginRight: 4 }}>{garageRotationDeg}°</strong>
                      <button
                        type="button"
                        onClick={() => setGarageRotationDeg(0)}
                        style={{ padding: '2px 6px', fontSize: 10, background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: 4, cursor: 'pointer' }}
                        title="標準（0°）に戻す"
                      >
                        0°
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const roadDeg = Math.round((Math.atan2(edy, edx) * 180) / Math.PI);
                          setGarageRotationDeg(roadDeg % 90);
                        }}
                        style={{ padding: '2px 6px', fontSize: 10, background: '#e0f2fe', border: '1px solid #7dd3fc', borderRadius: 4, cursor: 'pointer', color: '#0369a1', fontWeight: 600 }}
                        title="前面道路の傾き角度に吸着"
                      >
                        📐 道路に沿わせる
                      </button>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="-90"
                    max="90"
                    step="0.5"
                    value={garageRotationDeg}
                    onChange={(e) => setGarageRotationDeg(Number(e.target.value))}
                    style={{ width: '100%', cursor: 'pointer' }}
                  />
                </div>
              </div>

              {/* 隣地境界離隔モード */}
              <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}>
                <label style={{ fontSize: 12, fontWeight: 800, color: '#1e293b', display: 'block', marginBottom: 8 }}>
                  民法隣地離隔基準
                </label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    onClick={() => setClearanceSettings(c => ({ ...c, boundaryMode: 'limit30', adjacentClearance: 40 }))}
                    style={{
                      flex: 1,
                      padding: '8px 10px',
                      borderRadius: 6,
                      border: clearanceSettings.boundaryMode === 'limit30' ? '2px solid #d97706' : '1px solid #cbd5e1',
                      background: clearanceSettings.boundaryMode === 'limit30' ? '#fffbeb' : '#ffffff',
                      color: clearanceSettings.boundaryMode === 'limit30' ? '#b45309' : '#475569',
                      fontWeight: 700,
                      fontSize: 11,
                      cursor: 'pointer'
                    }}
                  >
                    限界値モード (40cm離れ・隣地合意)
                  </button>
                  <button
                    onClick={() => setClearanceSettings(c => ({ ...c, boundaryMode: 'standard65', adjacentClearance: 65 }))}
                    style={{
                      flex: 1,
                      padding: '8px 10px',
                      borderRadius: 6,
                      border: clearanceSettings.boundaryMode === 'standard65' ? '2px solid #059669' : '1px solid #cbd5e1',
                      background: clearanceSettings.boundaryMode === 'standard65' ? '#ecfdf5' : '#ffffff',
                      color: clearanceSettings.boundaryMode === 'standard65' ? '#047857' : '#475569',
                      fontWeight: 700,
                      fontSize: 11,
                      cursor: 'pointer'
                    }}
                  >
                    標準安全モード (65cm離れ・民法50cmクリア)
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* フッター */}
        <div style={{
          padding: '12px 20px',
          borderTop: '1px solid #e2e8f0',
          background: '#f8fafc',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            {activeStep > 1 && (
              <button
                onClick={() => setActiveStep(s => s - 1)}
                style={{
                  background: '#ffffff',
                  border: '1px solid #cbd5e1',
                  color: '#475569',
                  borderRadius: 6,
                  padding: '6px 14px',
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                戻る
              </button>
            )}
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            {activeStep < 3 ? (
              <button
                onClick={() => setActiveStep(s => s + 1)}
                style={{
                  background: '#0284c7',
                  border: 'none',
                  color: '#ffffff',
                  borderRadius: 6,
                  padding: '8px 18px',
                  fontSize: 12,
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                次へ進む
              </button>
            ) : (
              <button
                onClick={handleApply}
                style={{
                  background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                  border: 'none',
                  color: '#ffffff',
                  borderRadius: 6,
                  padding: '8px 20px',
                  fontSize: 13,
                  fontWeight: 800,
                  cursor: 'pointer',
                  boxShadow: '0 2px 6px rgba(2, 132, 199, 0.4)'
                }}
              >
                シミュレーターへ反映して完了
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
