/**
 * src/data/aiPersScenes40.js
 * 
 * Stable Diffusion XL (ControlNet Union) / SD 1.5 建築パース生成用
 * 全40シーン プリセットデータ
 */

export const COMMON_NEGATIVE_PROMPT = 
  'blurry, low quality, distorted proportions, warped walls, curved lines, fisheye, cartoon, anime, painting, illustration, oversaturated, watermark, text, logo, people, humans, extra windows, floating objects, deformed furniture';

export const AI_PERS_SCENES = [
  // --- 外観（1〜10） ---
  {
    id: 1,
    category: 'exterior',
    categoryName: '外観',
    name: '外観・朝・正面',
    cameraPreset: 'exterior_front',
    floor: 'all',
    positive: '写実的な住宅外観、朝の柔らかい光、long shadows, clear sky, modern japanese house, photorealistic, 8k, eye-level front view',
    controlnet: {
      depth: { weight: 0.65, end: 0.8 },
      canny: { weight: 0.50, end: 0.75 },
      seg: { weight: 0.40, end: 0.70 }
    },
    denoising: 0.48
  },
  {
    id: 2,
    category: 'exterior',
    categoryName: '外観',
    name: '外観・昼・正面',
    cameraPreset: 'exterior_front',
    floor: 'all',
    positive: '写実的な住宅外観、正午の直射日光、blue sky, sharp shadows, crisp reflections, photorealistic exterior photograph',
    controlnet: {
      depth: { weight: 0.65, end: 0.8 },
      canny: { weight: 0.50, end: 0.75 },
      seg: { weight: 0.40, end: 0.70 }
    },
    denoising: 0.48
  },
  {
    id: 3,
    category: 'exterior',
    categoryName: '外観',
    name: '外観・昼・鳥瞰',
    cameraPreset: 'top_down',
    floor: 'all',
    positive: 'aerial drone view of a house and garden, daytime, roof visible, lush yard, photorealistic, wide angle',
    controlnet: {
      depth: { weight: 0.70, end: 0.85 },
      seg: { weight: 0.45, end: 0.70 }
    },
    denoising: 0.50
  },
  {
    id: 4,
    category: 'exterior',
    categoryName: '外観',
    name: '外観・夕方',
    cameraPreset: 'exterior_front',
    floor: 'all',
    positive: '住宅の夕景、golden hour, warm orange backlight, long shadows, lens flare, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.80 },
      canny: { weight: 0.45, end: 0.75 }
    },
    denoising: 0.50
  },
  {
    id: 5,
    category: 'exterior',
    categoryName: '外観',
    name: '外観・夜・電灯',
    cameraPreset: 'exterior_front',
    floor: 'all',
    positive: '住宅の夜景、warm interior lights glowing through windows, porch light, dark blue sky, photorealistic night photography',
    controlnet: {
      depth: { weight: 0.60, end: 0.75 },
      canny: { weight: 0.50, end: 0.75 }
    },
    denoising: 0.52
  },
  {
    id: 6,
    category: 'exterior',
    categoryName: '外観',
    name: '外観・薄暮',
    cameraPreset: 'exterior_front',
    floor: 'all',
    positive: 'twilight blue hour, house exterior with softly lit windows, gradient sky, serene mood, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.75 },
      canny: { weight: 0.45, end: 0.70 }
    },
    denoising: 0.50
  },
  {
    id: 7,
    category: 'exterior',
    categoryName: '外観',
    name: '外観・雨天',
    cameraPreset: 'exterior_front',
    floor: 'all',
    positive: 'rainy day exterior, wet reflective driveway, overcast grey sky, soft diffused light, photorealistic',
    controlnet: {
      depth: { weight: 0.65, end: 0.80 },
      canny: { weight: 0.55, end: 0.80 }
    },
    denoising: 0.50
  },
  {
    id: 8,
    category: 'exterior',
    categoryName: '外観',
    name: '外観・雪',
    cameraPreset: 'exterior_front',
    floor: 'all',
    positive: 'snowy winter exterior, snow on roof and ground, cold ambient light, warm window glow, photorealistic',
    controlnet: {
      depth: { weight: 0.65, end: 0.80 },
      seg: { weight: 0.45, end: 0.70 }
    },
    denoising: 0.50
  },
  {
    id: 9,
    category: 'exterior',
    categoryName: '外観',
    name: '外観・庭込み',
    cameraPreset: 'approach',
    floor: 'all',
    positive: 'house exterior with landscaped garden, trees and shrubs, stone path, daytime, photorealistic landscape photography',
    controlnet: {
      depth: { weight: 0.60, end: 0.80 },
      seg: { weight: 0.50, end: 0.75 }
    },
    denoising: 0.48
  },
  {
    id: 10,
    category: 'exterior',
    categoryName: '外観',
    name: '外観・アプローチ',
    cameraPreset: 'approach',
    floor: 'all',
    positive: 'street view approach to a house, driveway, gate, eye-level from road, daytime, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.80 },
      canny: { weight: 0.50, end: 0.75 }
    },
    denoising: 0.48
  },

  // --- LDK・ダイニング（11〜14） ---
  {
    id: 11,
    category: 'ldk',
    categoryName: 'LDK',
    name: 'LDK・昼・南窓',
    cameraPreset: 'ldk_south',
    floor: '1f',
    positive: 'modern Japanese LDK interior, large south-facing windows, bright natural sunlight, wood floor, minimalist, photorealistic interior photography',
    controlnet: {
      depth: { weight: 0.60, end: 0.80 },
      canny: { weight: 0.45, end: 0.70 }
    },
    denoising: 0.46
  },
  {
    id: 12,
    category: 'ldk',
    categoryName: 'LDK',
    name: 'LDK・昼・対角',
    cameraPreset: 'ldk_diagonal',
    floor: '1f',
    positive: 'living dining kitchen interior, wide diagonal view, natural daylight, sofa and dining table, photorealistic',
    controlnet: {
      depth: { weight: 0.65, end: 0.80 },
      normal: { weight: 0.30, end: 0.60 },
      canny: { weight: 0.40, end: 0.70 }
    },
    denoising: 0.46
  },
  {
    id: 13,
    category: 'ldk',
    categoryName: 'LDK',
    name: 'LDK・夕方',
    cameraPreset: 'ldk_diagonal',
    floor: '1f',
    positive: 'LDK at dusk, warm pendant lights on, sunset glow from windows, cozy atmosphere, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.75 },
      canny: { weight: 0.45, end: 0.70 }
    },
    denoising: 0.48
  },
  {
    id: 14,
    category: 'ldk',
    categoryName: 'LDK',
    name: 'LDK・夜',
    cameraPreset: 'ldk_diagonal',
    floor: '1f',
    positive: 'LDK at night, warm downlights and indirect lighting, dark outside windows, photorealistic night interior',
    controlnet: {
      depth: { weight: 0.60, end: 0.75 },
      canny: { weight: 0.50, end: 0.70 }
    },
    denoising: 0.48
  },

  // --- キッチン（15〜16） ---
  {
    id: 15,
    category: 'kitchen',
    categoryName: 'キッチン',
    name: 'キッチン・アイランド',
    cameraPreset: 'kitchen',
    floor: '1f',
    positive: 'modern kitchen with island, natural daylight, white countertop, handleless cabinets, photorealistic interior',
    controlnet: {
      depth: { weight: 0.60, end: 0.80 },
      canny: { weight: 0.50, end: 0.75 },
      mlsd: { weight: 0.35, end: 0.60 }
    },
    denoising: 0.46
  },
  {
    id: 16,
    category: 'kitchen',
    categoryName: 'キッチン',
    name: 'キッチン・I型・夜',
    cameraPreset: 'kitchen',
    floor: '1f',
    positive: 'compact I-shaped kitchen at night, under-cabinet lighting, warm light, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.75 },
      mlsd: { weight: 0.40, end: 0.65 }
    },
    denoising: 0.48
  },

  // --- 洋室（17〜19） ---
  {
    id: 17,
    category: 'bedroom',
    categoryName: '洋室・寝室',
    name: '主寝室・朝',
    cameraPreset: 'bedroom_2f',
    floor: '2f',
    positive: 'master bedroom, soft morning light through sheer curtains, calm neutral tones, made bed, photorealistic',
    controlnet: {
      depth: { weight: 0.55, end: 0.75 },
      canny: { weight: 0.40, end: 0.70 }
    },
    denoising: 0.45
  },
  {
    id: 18,
    category: 'bedroom',
    categoryName: '洋室・寝室',
    name: '子供部屋・昼',
    cameraPreset: 'bedroom_2f',
    floor: '2f',
    positive: 'children\'s bedroom, bright daylight, study desk, playful but tidy, photorealistic interior',
    controlnet: {
      depth: { weight: 0.55, end: 0.75 },
      canny: { weight: 0.40, end: 0.70 }
    },
    denoising: 0.46
  },
  {
    id: 19,
    category: 'bedroom',
    categoryName: '洋室・寝室',
    name: '客間・昼',
    cameraPreset: 'bedroom_2f',
    floor: '2f',
    positive: 'guest bedroom, clean and airy, daylight, simple furniture, photorealistic',
    controlnet: {
      depth: { weight: 0.55, end: 0.75 },
      canny: { weight: 0.40, end: 0.70 }
    },
    denoising: 0.46
  },

  // --- 和室（20〜21） ---
  {
    id: 20,
    category: 'japanese',
    categoryName: '和室',
    name: '和室・昼',
    cameraPreset: 'ldk_diagonal',
    floor: '1f',
    positive: 'traditional Japanese tatami room, shoji paper doors, tokonoma alcove, soft diffused daylight, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.80 },
      seg: { weight: 0.40, end: 0.70 }
    },
    denoising: 0.47
  },
  {
    id: 21,
    category: 'japanese',
    categoryName: '和室',
    name: '和室・夜',
    cameraPreset: 'ldk_diagonal',
    floor: '1f',
    positive: 'tatami room at night, warm paper lantern glow, tranquil mood, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.75 },
      canny: { weight: 0.45, end: 0.70 }
    },
    denoising: 0.49
  },

  // --- 水回り（22〜25） ---
  {
    id: 22,
    category: 'sanitary',
    categoryName: '水回り',
    name: '浴室・昼',
    cameraPreset: 'sanitary',
    floor: '1f',
    positive: 'modern Japanese bathroom, hinoki wood accents, bathtub, frosted window daylight, clean tiles, photorealistic',
    controlnet: {
      depth: { weight: 0.65, end: 0.80 },
      canny: { weight: 0.50, end: 0.75 }
    },
    denoising: 0.46
  },
  {
    id: 23,
    category: 'sanitary',
    categoryName: '水回り',
    name: '浴室・夜',
    cameraPreset: 'sanitary',
    floor: '1f',
    positive: 'bathroom at night, warm ambient lighting, steam-free clean surfaces, photorealistic',
    controlnet: {
      depth: { weight: 0.65, end: 0.75 },
      canny: { weight: 0.50, end: 0.75 }
    },
    denoising: 0.48
  },
  {
    id: 24,
    category: 'sanitary',
    categoryName: '水回り',
    name: '洗面所',
    cameraPreset: 'sanitary',
    floor: '1f',
    positive: 'washstand area, mirror with soft lighting, daylight from side window, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.75 },
      canny: { weight: 0.45, end: 0.70 }
    },
    denoising: 0.46
  },
  {
    id: 25,
    category: 'sanitary',
    categoryName: '水回り',
    name: 'トイレ',
    cameraPreset: 'sanitary',
    floor: '1f',
    positive: 'compact toilet room, clean design, soft lighting, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.75 },
      canny: { weight: 0.45, end: 0.70 }
    },
    denoising: 0.46
  },

  // --- 玄関（26〜27） ---
  {
    id: 26,
    category: 'entrance',
    categoryName: '玄関',
    name: '玄関・内観・昼',
    cameraPreset: 'entrance',
    floor: '1f',
    positive: 'entryway interior, front door with side light, shoe cabinet, soft daylight, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.80 },
      canny: { weight: 0.50, end: 0.75 }
    },
    denoising: 0.46
  },
  {
    id: 27,
    category: 'entrance',
    categoryName: '玄関',
    name: '玄関ホール・夜',
    cameraPreset: 'entrance',
    floor: '1f',
    positive: 'entrance hall at night, warm ceiling light, wood staircase visible, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.75 },
      canny: { weight: 0.45, end: 0.70 }
    },
    denoising: 0.48
  },

  // --- その他の内観空間（28〜37） ---
  {
    id: 28,
    category: 'other_interior',
    categoryName: '書斎・共用部',
    name: '書斎・昼',
    cameraPreset: 'bedroom_2f',
    floor: '2f',
    positive: 'home office study, bookshelf, desk by window, natural daylight, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.80 },
      canny: { weight: 0.45, end: 0.70 }
    },
    denoising: 0.46
  },
  {
    id: 29,
    category: 'other_interior',
    categoryName: '書斎・共用部',
    name: '書斎・夜',
    cameraPreset: 'bedroom_2f',
    floor: '2f',
    positive: 'study at night, desk lamp glow, warm dim atmosphere, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.75 },
      canny: { weight: 0.45, end: 0.70 }
    },
    denoising: 0.48
  },
  {
    id: 30,
    category: 'other_interior',
    categoryName: '書斎・共用部',
    name: '階段',
    cameraPreset: 'entrance',
    floor: 'all',
    positive: 'modern staircase interior, daylight from stairwell window, wood steps, photorealistic',
    controlnet: {
      depth: { weight: 0.65, end: 0.80 },
      mlsd: { weight: 0.40, end: 0.65 }
    },
    denoising: 0.46
  },
  {
    id: 31,
    category: 'other_interior',
    categoryName: '書斎・共用部',
    name: '吹き抜け',
    cameraPreset: 'ldk_diagonal',
    floor: 'all',
    positive: 'double-height living space, atrium, clerestory windows, bright daylight, photorealistic',
    controlnet: {
      depth: { weight: 0.70, end: 0.85 },
      canny: { weight: 0.45, end: 0.70 }
    },
    denoising: 0.48
  },
  {
    id: 32,
    category: 'other_interior',
    categoryName: '書斎・共用部',
    name: '廊下',
    cameraPreset: 'entrance',
    floor: '1f',
    positive: 'hallway interior, one-point perspective, daylight from end window, photorealistic',
    controlnet: {
      depth: { weight: 0.65, end: 0.80 },
      mlsd: { weight: 0.40, end: 0.65 }
    },
    denoising: 0.46
  },
  {
    id: 33,
    category: 'other_interior',
    categoryName: '書斎・共用部',
    name: '2Fホール',
    cameraPreset: 'bedroom_2f',
    floor: '2f',
    positive: 'second floor hall, open railing overlooking atrium, daylight, photorealistic',
    controlnet: {
      depth: { weight: 0.65, end: 0.80 },
      canny: { weight: 0.45, end: 0.70 }
    },
    denoising: 0.46
  },
  {
    id: 34,
    category: 'other_interior',
    categoryName: '書斎・共用部',
    name: 'バルコニー/ウッドデッキ',
    cameraPreset: 'approach',
    floor: '1f',
    positive: 'wooden deck terrace attached to house, outdoor furniture, sunny day, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.80 },
      seg: { weight: 0.45, end: 0.70 }
    },
    denoising: 0.48
  },
  {
    id: 35,
    category: 'other_interior',
    categoryName: '書斎・共用部',
    name: 'WIC/クローゼット',
    cameraPreset: 'bedroom_2f',
    floor: '2f',
    positive: 'walk-in closet interior, organized shelves and hanging space, soft lighting, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.75 },
      canny: { weight: 0.50, end: 0.75 }
    },
    denoising: 0.46
  },
  {
    id: 36,
    category: 'other_interior',
    categoryName: '書斎・共用部',
    name: 'パントリー',
    cameraPreset: 'kitchen',
    floor: '1f',
    positive: 'pantry storage room, shelves with containers, bright even lighting, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.75 },
      canny: { weight: 0.50, end: 0.75 }
    },
    denoising: 0.46
  },
  {
    id: 37,
    category: 'other_interior',
    categoryName: '書斎・共用部',
    name: '納戸/地下室',
    cameraPreset: 'sanitary',
    floor: '1f',
    positive: 'utility storage room, artificial fluorescent-like lighting, plain walls, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.75 },
      canny: { weight: 0.45, end: 0.70 }
    },
    denoising: 0.48
  },

  // --- 土間・屋外小景・ディテール（38〜40） ---
  {
    id: 38,
    category: 'garage_detail',
    categoryName: '土間・ガレージ・詳細',
    name: '土間/ガレージ',
    cameraPreset: 'garage',
    floor: '1f',
    positive: 'earthen floor garage with car space, large sliding door, daylight, photorealistic',
    controlnet: {
      depth: { weight: 0.65, end: 0.80 },
      seg: { weight: 0.45, end: 0.70 },
      mlsd: { weight: 0.35, end: 0.60 }
    },
    denoising: 0.48
  },
  {
    id: 39,
    category: 'garage_detail',
    categoryName: '土間・ガレージ・詳細',
    name: '屋上/テラス・夕',
    cameraPreset: 'exterior_front',
    floor: 'all',
    positive: 'rooftop terrace at sunset, city view, railing, warm light, photorealistic',
    controlnet: {
      depth: { weight: 0.60, end: 0.80 },
      canny: { weight: 0.45, end: 0.70 }
    },
    denoising: 0.50
  },
  {
    id: 40,
    category: 'garage_detail',
    categoryName: '土間・ガレージ・詳細',
    name: '窓回りディテール',
    cameraPreset: 'ldk_south',
    floor: '1f',
    positive: 'close-up detail of window frame and sill, wall texture, natural light, architectural photography',
    controlnet: {
      depth: { weight: 0.55, end: 0.75 },
      canny: { weight: 0.55, end: 0.80 }
    },
    denoising: 0.45
  }
];

export const SCENE_CATEGORIES = [
  { id: 'all', name: '全40シーン一覧' },
  { id: 'exterior', name: '外観 (1〜10)' },
  { id: 'ldk', name: 'LDK・ダイニング (11〜14)' },
  { id: 'kitchen', name: 'キッチン (15〜16)' },
  { id: 'bedroom', name: '洋室 (17〜19)' },
  { id: 'japanese', name: '和室 (20〜21)' },
  { id: 'sanitary', name: '水回り (22〜25)' },
  { id: 'entrance', name: '玄関 (26〜27)' },
  { id: 'other_interior', name: '書斎・共用部 (28〜37)' },
  { id: 'garage_detail', name: '土間・ガレージ (38〜40)' }
];
