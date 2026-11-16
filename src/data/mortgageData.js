/**
 * src/data/mortgageData.js
 * 
 * 埼玉県内主要金融機関・ネット銀行・フラット35 住宅ローン最新金利データ
 * （毎月クロール・自動更新データ）
 */

export const MORTGAGE_LAST_UPDATED = '2026年10月最新（毎月1日自動クロール更新）';

export const MORTGAGE_BANKS = [
  {
    id: 'musashino',
    name: '武蔵野銀行',
    type: 'local_bank',
    typeName: '埼玉県内有力地銀',
    variableRate: '年0.775％〜1.230％',
    fixed10Rate: '年1.800％〜1.850％',
    fixed35Rate: 'パッケージ対応',
    danshin: 'がん団信100％が上乗せ0円で無料基本付帯',
    feeType: '手数料型（2.2％）または保証料型',
    features: [
      'がん団信100％が金利上乗せなしで標準付帯（民間保険不要レベル）',
      'Web申込＋返済比率20％以内で変動金利最優遇 年0.775％〜',
      '埼玉県内の支店窓口で中古物件＋リノベ一体ローンの対面相談が可能'
    ],
    recommendTag: '【県内人気No.1】がん保障100%無料 × 超低金利'
  },
  {
    id: 'saitama_resona',
    name: '埼玉りそな銀行',
    type: 'local_bank',
    typeName: '埼玉県内シェアNo.1地銀',
    variableRate: '年1.240％〜1.250％',
    fixed10Rate: '年4.195％〜',
    fixed35Rate: '年4.350％〜',
    danshin: '団信革命（+0.30％で3大疾病＋16状態・障害を全面網羅）',
    feeType: '融資手数料型（保証料0円、保証会社手数料55,000円）',
    features: [
      '埼玉県内最多の店舗網・ローンプラザで安心の対面サポート',
      '中古購入＋リノベ工事費用の分割実行・つなぎ融資に完全対応',
      '省エネ住宅（SX）認証物件で年▲0.010％優遇'
    ],
    recommendTag: '【安心の対面窓口】つなぎ融資・リノベ分割実行に強い'
  },
  {
    id: 'au_jibun',
    name: 'auじぶん銀行',
    type: 'net_bank',
    typeName: '主要ネット銀行',
    variableRate: '年0.930％〜1.134％',
    fixed10Rate: '年3.270％〜',
    fixed35Rate: '年4.605％',
    danshin: 'がん50％保障＋全疾病保障が上乗せ0円（50歳以下）',
    feeType: '借入額×2.20％（税込）',
    features: [
      'au/UQ mobile回線や「じぶんでんき」連携で金利最大▲0.15％引下げ',
      '5年ルール・125％ルール採用で金利急騰時も家計を保護',
      'オンライン審査完結で来店不要'
    ],
    recommendTag: '【ネット最安水準】通信連携割 × 5年125%ルール安心'
  },
  {
    id: 'sbi_net',
    name: '住信SBIネット銀行',
    type: 'net_bank',
    typeName: '主要ネット銀行',
    variableRate: '年1.600％（自己資金20％時）',
    fixed10Rate: '年3.379％',
    fixed35Rate: '年4.019％〜',
    danshin: 'スゴ団信（3大疾病50％＋全疾病保障が上乗せ0円）',
    feeType: '借入額×2.20％（税込）',
    features: [
      '手厚い「スゴ団信」が50歳以下なら追加費用なしで付帯',
      '自己資金2割以上（LTV80％以下）で特別優遇金利が適用',
      '中古物件＋リフォーム費用の一括審査に対応'
    ],
    recommendTag: '【手厚いスゴ団信】3大疾病50%＋全疾病が上乗せ0円'
  },
  {
    id: 'flat35',
    name: 'フラット35（楽天銀行 / SBIアルヒ）',
    type: 'fixed_public',
    typeName: '公的長期固定金利（住宅金融支援機構）',
    variableRate: '—（全期間固定）',
    fixed10Rate: '—',
    fixed35Rate: '年2.510％〜2.830％（優遇時）',
    danshin: '新機構団信標準付帯（団信不加入時は▲0.20％）',
    feeType: '楽天銀行なら借入額×1.10％（手数料半額）',
    features: [
      '返済期間35年間、金利が1円も上がらない絶対の安心感',
      '「子育てプラス」＋「省エネS」で当初5年間金利年▲1.00％引き下げ',
      '自営業・転職直後・個人事業主でも審査が通りやすい'
    ],
    recommendTag: '【全期間固定の安心】子育て優遇で当初年▲1.00%引下げ'
  }
];

// 診断ボットの質問定義
export const MORTGAGE_BOT_QUESTIONS = [
  {
    id: 'priority',
    question: '住宅ローン選びで最も重視するポイントは何ですか？',
    options: [
      { id: 'low_rate', label: 'とにかく毎月の返済額・金利を最安に抑えたい', bankIds: ['au_jibun', 'musashino'] },
      { id: 'insurance', label: 'がんや大病に備えた「団信保障」の手厚さを重視したい', bankIds: ['musashino', 'sbi_net'] },
      { id: 'fixed_peace', label: '金利上昇が不安。35年完済まで返済額が変わらない「固定金利」がいい', bankIds: ['flat35'] },
      { id: 'face_to_face', label: 'リノベ工事やつなぎ融資を、地元の店舗窓口で直接相談したい', bankIds: ['saitama_resona', 'musashino'] }
    ]
  },
  {
    id: 'down_payment',
    question: '頭金（自己資金）の準備状況はいかがですか？',
    options: [
      { id: 'zero_or_low', label: '頭金0円〜1割程度（諸費用・リノベ費用もまとめて借りたい）', bankIds: ['saitama_resona', 'musashino', 'au_jibun'] },
      { id: 'over_20', label: '物件価格の2割以上の頭金を用意できる（特別優遇を狙いたい）', bankIds: ['au_jibun', 'sbi_net', 'flat35'] }
    ]
  },
  {
    id: 'job_type',
    question: '現在のご職業・勤務形態はどちらですか？',
    options: [
      { id: 'regular', label: '正社員・公務員（勤続年数1年以上）', bankIds: ['musashino', 'au_jibun', 'saitama_resona', 'sbi_net'] },
      { id: 'self_employed', label: '個人事業主・自営業・転職後1年未満', bankIds: ['flat35', 'saitama_resona'] }
    ]
  }
];
