/**
 * src/data/subsidiesData.js
 * 
 * 中古住宅（既存住宅）の購入・リフォーム・耐震化に関する補助金・助成金データベース
 * （国・東京都・埼玉県・各市町村）
 * 
 * 月次クロールスクリプト (scripts/crawl-subsidies.js) により最新の公募・予算残高ステータスが更新されます。
 */

export const SUBSIDY_DATABASE = [
  // =========================================================================
  // 1. 国（国土交通省・環境省・経済産業省）の主要補助金
  // =========================================================================
  {
    id: 'national-chouki-renove',
    name: '長期優良住宅化リフォーム推進事業',
    level: 'national',
    governingBody: '国土交通省',
    targetAreaName: '全国',
    targetMunicipalities: ['all'],
    targetCategories: ['renovation', 'inspection', 'earthquake', 'energy_saving'],
    maxAmountText: '最大 210万円/戸',
    maxAmountValue: 2100000,
    baseAmountText: '評価基準型: 80万円/戸、認定長期優良住宅型: 160万円/戸',
    buyerBonusText: '既存住宅購入者は +50万円加算（自ら居住するため購入し売買契約後1年以内に着工）',
    budgetStatus: '公募中（予算残高 約62%）',
    budgetStatusBadge: 'accepting', // accepting | few | paused | finished
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://www.choki-reform.com/',
    isAdvanceApplicationRequired: true,
    summary: 'インスペクション（専門家による建物状況調査）を実施し、耐震性・省エネ性・劣化対策などの性能を新築基準並みに引き上げる大規模リノベーションを支援。',
    requiredWorks: [
      '事前のインスペクション（建物状況調査）の実施および維持保全計画の策定',
      '耐震基準への適合（新耐震基準または耐震補強工事の実施）',
      '省エネルギー性の向上（断熱材施工・高断熱窓への交換等）',
      '劣化対策（床下・小屋裏の点検口設置、防湿措置等）'
    ],
    detailedRequirements: '自ら居住するため中古住宅を購入し、売買契約後1年以内に工事着手する場合に上限額が50万円引き上げられます（若者・子育て世帯も同額加算）。フルリノベーション・間取り変更を伴う躯体改修で最大の経済効果を発揮します。',
    combinationNotes: '国の「住宅省エネキャンペーン（窓リノベ・給湯省エネ）」と同一部位の工事費重複受給は不可（選択適用）。ただし都・県・市町村の単独上乗せ補助金とは併用可能です。',
    suitablePropertyType: '築20年以上の木造戸建て、耐震補強を伴うフルスケルトンリノベ'
  },
  {
    id: 'national-mado-renove-2026',
    name: '先進的窓リノベ2026事業',
    level: 'national',
    governingBody: '環境省',
    targetAreaName: '全国',
    targetMunicipalities: ['all'],
    targetCategories: ['window', 'energy_saving'],
    maxAmountText: '最大 100万円/戸',
    maxAmountValue: 1000000,
    baseAmountText: '工法・窓サイズ・断熱グレードに応じた定額支給（工事費の約1/2相当）',
    buyerBonusText: '全世帯利用可（窓工事と同一契約であれば高断熱玄関ドアも対象）',
    budgetStatus: '公募中（予算残高 約58%）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://window-renovation2026.env.go.jp/',
    isAdvanceApplicationRequired: true,
    summary: '既存住宅の開口部（窓・ガラス・玄関ドア）を高断熱仕様（Uw値1.9以下等）へ更新・内窓新設する工事に特化した手厚い定額補助。',
    requiredWorks: [
      'ガラス交換、内窓新設、外窓交換（カバー工法／はつり工法）',
      '対象製品グレード：熱貫流率（Uw値）1.9以下の高性能断熱窓（P/S/Aグレード）',
      '同一契約内で窓改修と同時に行う高断熱玄関ドア（開口部）の改修'
    ],
    detailedRequirements: '戸建・マンション問わず全世帯が対象。1申請あたりの補助額合計が5万円以上で申請可能。国の登録事業者（株式会社住ま居る等）による施工・申請が必須です。',
    combinationNotes: '東京都の「既存住宅省エネ改修促進事業」や埼玉県の「窓断熱リフォーム支援事業」との併用が可能。国補助控除後の自己負担に対して自治体が上乗せ支給するため実質負担が劇的に圧縮されます。',
    suitablePropertyType: '寒さ・結露・光熱費高騰に悩むすべての中古住宅・中古マンション'
  },
  {
    id: 'national-kyuto-2026',
    name: '給湯省エネ2026事業',
    level: 'national',
    governingBody: '経済産業省',
    targetAreaName: '全国',
    targetMunicipalities: ['all'],
    targetCategories: ['water_heater', 'energy_saving'],
    maxAmountText: '最大 46万円/戸',
    maxAmountValue: 460000,
    baseAmountText: 'エコキュート: 7万〜10万円/台、ハイブリッド: 10万〜12万円/台、エネファーム: 17万円/台',
    buyerBonusText: '既存電気温水器や蓄熱暖房機の撤去加算（最大15万円/台）を含め最大46万円',
    budgetStatus: '公募中（予算残高 約51%）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://kyutou-shoene2026.meti.go.jp/',
    isAdvanceApplicationRequired: true,
    summary: '高効率給湯器（ヒートポンプ給湯機エコキュート、電気・ガスハイブリッド給湯機、家庭用燃料電池エネファーム）の新規設置・交換を補助。',
    requiredWorks: [
      '省エネ基準を満たす高効率給湯器（エコキュート、ハイブリッド、エネファーム）の導入',
      '中古住宅購入に伴う既存給湯器からの入替工事も対象',
      '旧式電気温水器または蓄熱暖房機の撤去（撤去加算対象）'
    ],
    detailedRequirements: '戸建て住宅は最大2台、共同住宅は最大1台まで受給可能。昼間沸き上げシフト機能付きや高効率要件を満たす機器は基本額にさらに数万円が上乗せされます。',
    combinationNotes: 'みらいエコ住宅2026事業の給湯器枠との重複受給は不可（給湯省エネ事業の方が補助額が高いため本事業が推奨されます）。',
    suitablePropertyType: '中古購入時の設備更新、ガス代・電気代の削減を図りたい住宅'
  },
  {
    id: 'national-mirai-eco-2026',
    name: 'みらいエコ住宅2026事業（リフォーム）',
    level: 'national',
    governingBody: '国土交通省',
    targetAreaName: '全国',
    targetMunicipalities: ['all'],
    targetCategories: ['renovation', 'energy_saving', 'barrier_free', 'child_rearing'],
    maxAmountText: '最大 100万円/戸',
    maxAmountValue: 1000000,
    baseAmountText: '40万〜100万円/戸（平成3年以前築の基準適合工事で最大100万円）',
    buyerBonusText: '子育て世帯・若者夫婦世帯が中古住宅を購入して改修する場合に上限優遇',
    budgetStatus: '公募中（予算残高 約65%）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://mirai-eco2026.mlit.go.jp/',
    isAdvanceApplicationRequired: true,
    summary: '開口部・躯体の断熱改修に加え、節水型トイレ、高断熱浴槽、節湯水栓、子育て対応設備、バリアフリー改修まで幅広く支援する総合支援策。',
    requiredWorks: [
      '【必須】開口部の断熱改修、躯体（壁・天井・床）の断熱改修、エコ住宅設備の設置のいずれか',
      '【任意加算】子育て対応改修、防災性向上、バリアフリー改修、空気清浄機能換気等',
      '外気に面する1居室（トリガールーム）全体の断熱改修が必須要件'
    ],
    detailedRequirements: '先進的窓リノベ事業や給湯省エネ事業と同一契約でワンストップ申請が可能。水回り一新や間取り変更リフォームと組み合わせることで多岐にわたる加算を得られます。',
    combinationNotes: '同一部位（窓など）について先進的窓リノベ事業との重複は不可ですが、窓は先進的窓リノベ、水回り設備や躯体断熱はみらいエコ住宅という「部位別併用」が公式に認められています。',
    suitablePropertyType: '昭和〜平成初期築の中古住宅購入＋水回り・断熱リフォーム'
  },
  {
    id: 'national-dannetsu-kankyo',
    name: '既存住宅の断熱リフォーム支援事業',
    level: 'national',
    governingBody: '環境省',
    targetAreaName: '全国',
    targetMunicipalities: ['all'],
    targetCategories: ['energy_saving', 'renovation'],
    maxAmountText: '最大 120万円/戸',
    maxAmountValue: 1200000,
    baseAmountText: '助成対象経費の1/3以内（戸建: 上限120万円、集合: 上限15万〜20万円）',
    buyerBonusText: '高性能断熱材・高性能窓・蓄電システム・熱交換型換気設備が対象',
    budgetStatus: '公募中（公募回ごとに受付、予算残高 約48%）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://www.heco-hojo.jp/y30/dannetu/index.html',
    isAdvanceApplicationRequired: true,
    summary: '高性能建材（断熱材・ガラス・窓）を用いたトータル断熱改修、または居間を中心とする部分断熱改修を支援。',
    requiredWorks: [
      'トータル断熱改修（住宅全体）または居間を中心とする部分断熱改修',
      '登録された高性能断熱材（省エネ基準比15%以上の省エネ効果）の導入',
      '窓・ガラスの断熱改修（必須）'
    ],
    detailedRequirements: '年数回の公募期間（春・夏・秋・冬）に分けて受付されます。交付決定通知前の契約・着工は厳禁です。',
    combinationNotes: '先進的窓リノベ事業と同一部位の重複受給は不可（選択適用）。躯体断熱材を広範囲に施工する場合は本制度が強力です。',
    suitablePropertyType: '壁・天井・床下に高性能断熱材を充填する本格的な断熱リノベ'
  },

  // =========================================================================
  // 2. 東京都の主要支援制度（クールネット東京・住宅政策本部）
  // =========================================================================
  {
    id: 'tokyo-coolnet-shoene',
    name: '既存住宅における省エネ改修促進事業',
    level: 'tokyo',
    governingBody: '東京都（クール・ネット東京）',
    targetAreaName: '東京都全域',
    targetMunicipalities: ['tokyo_all'],
    targetCategories: ['window', 'energy_saving', 'renovation'],
    maxAmountText: '最大 300万円/戸',
    maxAmountValue: 3000000,
    baseAmountText: '対象経費の1/3（上限200万円、断熱防犯窓導入時は上限300万円）',
    buyerBonusText: '高断熱浴槽は定額9.5万円/戸。国の先進的窓リノベとの併用が公式承認！',
    budgetStatus: '公募中（予算潤沢・受付中）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://www.tokyo-co2down.jsf.or.jp/individual/subsidy/shoene_kaishu/',
    isAdvanceApplicationRequired: true,
    summary: '都内の既存住宅において高断熱窓への交換・内窓設置、高断熱ドア、壁・屋根・床の断熱材追加、高断熱浴槽の導入を都単独財源で助成。',
    requiredWorks: [
      '高断熱窓の設置（居室単位または家全体）',
      '外壁・屋根・天井・床の断熱材施工',
      '高断熱ドアへの改修、高断熱浴槽の設置'
    ],
    detailedRequirements: '工事費から「国の補助金額」を控除した自己負担残額に対して都の助成率（1/3）が適用されます。実質負担を工事費全体の15〜30%程度にまで圧縮できる最強の併用スキームです。',
    combinationNotes: '国の「先進的窓リノベ事業」「みらいエコ住宅」と公式併用可。都内の中古戸建購入リノベでは必ず申請すべき制度です。',
    suitablePropertyType: '東京都内の築古戸建て・中古マンション'
  },
  {
    id: 'tokyo-solar-battery',
    name: '家庭における蓄電池・太陽光発電等導入促進事業',
    level: 'tokyo',
    governingBody: '東京都（クール・ネット東京）',
    targetAreaName: '東京都全域',
    targetMunicipalities: ['tokyo_all'],
    targetCategories: ['solar', 'battery', 'energy_saving'],
    maxAmountText: '最大 200万円以上',
    maxAmountValue: 2000000,
    baseAmountText: '太陽光: 12万〜15万円/kW（上限45万円）、蓄電池: 12万円/kWh（最大120万円程度）',
    buyerBonusText: 'V2H充放電設備（上限50万〜100万円）、DR実証参加加算+10万円',
    budgetStatus: '公募中（受付中）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://www.tokyo-co2down.jsf.or.jp/individual/subsidy/chikudenchi/',
    isAdvanceApplicationRequired: true,
    summary: '中古住宅の屋根等への太陽光発電設置、蓄電池システム、V2H充放電設備の導入を極めて手厚く助成。',
    requiredWorks: [
      '住宅用太陽光発電システムの新規設置',
      '定置型蓄電池システム（機器費上限・容量要件あり）の導入',
      'V2H（Vehicle to Home）充放電設備の導入'
    ],
    detailedRequirements: '蓄電池単体でも申請可能ですが、太陽光発電とセットで導入すると光熱費を極限までゼロに近づけられます。',
    combinationNotes: '国の補助金や各区市町村の環境助成金とも併用可能です。',
    suitablePropertyType: '日当たりの良い屋根を持つ中古一戸建て住宅'
  },
  {
    id: 'tokyo-kodomo-mamoru',
    name: '「子供を守る」住宅確保促進事業',
    level: 'tokyo',
    governingBody: '東京都住宅政策本部',
    targetAreaName: '東京都全域',
    targetMunicipalities: ['tokyo_all'],
    targetCategories: ['child_rearing', 'safety', 'renovation'],
    maxAmountText: '最大 50万〜100万円',
    maxAmountValue: 1000000,
    baseAmountText: '対象安全対策工事費用の一定割合を助成',
    buyerBonusText: '18歳未満の子を扶養する世帯が中古住宅を購入して居住する場合に対象',
    budgetStatus: '公募中（事前相談必須）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://www.juutakuseisaku.metro.tokyo.lg.jp/juutaku_seisaku/kodomo_anzen.html',
    isAdvanceApplicationRequired: true,
    summary: '子育て世帯が中古住宅を購入して転入する際、窓・ベランダからの転落防止や指挟み防止など子供の事故防止対策工事を支援。',
    requiredWorks: [
      '窓・ベランダの手すり・転落防止柵・補助錠の設置',
      'ドアの指挟み防止ストッパー設置',
      '防犯ガラス・面格子の設置、チャイルドロック付き設備の導入'
    ],
    detailedRequirements: '【最重要】工事請負契約の前、資器材購入前に事前相談および交付申請を完了させておく必要があります。契約後の申請は一切不可となります。',
    combinationNotes: '都の省エネ改修や国の補助金と工事部位が異なれば同時併用可能。',
    suitablePropertyType: '子育て世帯が購入する2階建て中古戸建、メゾネット等'
  },

  // =========================================================================
  // 3. 埼玉県の主要支援制度（県庁・県木材協会）
  // =========================================================================
  {
    id: 'saitama-mado-dannetsu',
    name: '埼玉県窓断熱リフォーム支援事業',
    level: 'saitama',
    governingBody: '埼玉県（環境部温暖化対策課）',
    targetAreaName: '埼玉県全域',
    targetMunicipalities: ['saitama_all'],
    targetCategories: ['window', 'energy_saving'],
    maxAmountText: '国の補助金額の「1/2」を上乗せ支給！',
    maxAmountValue: 500000,
    baseAmountText: '国の先進的窓リノベ事業等の交付額の50%を県費で上乗せ支給（※国との合算上限あり）',
    buyerBonusText: '国の「先進的窓リノベ」等の交付額に県が上乗せ！最大約50%相当の手厚い支援が受けられます。',
    budgetStatus: '公募中（予算残高 約55%・埼玉県民必見）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://www.pref.saitama.lg.jp/a0502/madodannetsu.html',
    isAdvanceApplicationRequired: true,
    summary: '国の「先進的窓リノベ事業」または「みらいエコ住宅事業」を利用して埼玉県内の住宅の開口部断熱改修を行った場合、国交付額の半分を県が追加上乗せ支給。',
    requiredWorks: [
      '国の「先進的窓リノベ2026事業」または「みらいエコ住宅2026事業」の交付決定を受けること',
      '埼玉県内の既存住宅（自ら居住する戸建または共同住宅）の開口部改修であること',
      '県内の登録施工事業者または適格事業者による工事'
    ],
    detailedRequirements: '国の補助金交付決定通知書を添付して県に申請します。国の手厚い定額補助金（工事費の最大約50%目安）に県費がプラスされ、自己負担を大幅に抑えて窓断熱化が実現できます（※補助金総額は実工事費を超えない範囲となります）。',
    combinationNotes: '国補助金との連動が前提。さいたま市や各市町村の単独助成金とも併用可能なケースがあります。',
    suitablePropertyType: '埼玉県内の全中古一戸建て・中古マンション'
  },
  {
    id: 'saitama-mokuzai-kyoukai',
    name: '県産木材活用住宅等支援事業',
    level: 'saitama',
    governingBody: '一般社団法人 埼玉県木材協会',
    targetAreaName: '埼玉県全域',
    targetMunicipalities: ['saitama_all'],
    targetCategories: ['renovation', 'wood'],
    maxAmountText: '最大 34万円/戸',
    maxAmountValue: 340000,
    baseAmountText: '増改築: 17,000円/㎥（上限34万円）、内装木質化: 3,000円/㎡（上限34万円）',
    buyerBonusText: '西川材・秩父材など埼玉県産木材を活用した無垢リノベーションに適用可能',
    budgetStatus: '公募中（先着順・年度枠受付）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://saitama-mokuzai.com/',
    isAdvanceApplicationRequired: true,
    summary: '埼玉県産木材（優良木材）を一定量以上使用して住宅の増改築や内装木質化（床・壁・天井の板張り）を行う工事を助成。',
    requiredWorks: [
      '【増改築】県産木材を3㎥以上構造材・下地材等に使用（17,000円/㎥）',
      '【内装木質化】厚さ12mm以上の県産無垢木材を見える状態で7㎡以上内装に使用（3,000円/㎡）',
      '埼玉県産木材認証工場からの木材出荷証明書の取得'
    ],
    detailedRequirements: '中古住宅の内装リノベでリビングの無垢フローリングや羽目板壁を貼る際に最適です。木の温もりのある上質な空間づくりと助成金受給が両立します。',
    combinationNotes: '国の長期優良化リフォームや自治体のリフォーム補助金と併用可能です。',
    suitablePropertyType: '自然素材・無垢材にこだわりたい中古リノベーション'
  },
  {
    id: 'saitama-iju-shienkin',
    name: '埼玉県移住就業等支援金（対象15市町村での中古住宅取得・移住）',
    level: 'saitama',
    governingBody: '埼玉県および対象15市町村',
    targetAreaName: '埼玉県対象15市町村',
    targetMunicipalities: [
      '秩父市', '飯能市', '本庄市', '越生町', '小川町', 
      '川島町', '吉見町', '鳩山町', 'ときがわ町', '横瀬町', 
      '皆野町', '長瀞町', '小鹿野町', '東秩父村', '神川町'
    ],
    targetCategories: ['relocation', 'buyer_grant'],
    maxAmountText: '最大 200万〜300万円/世帯',
    maxAmountValue: 3000000,
    baseAmountText: '単身: 60万円、世帯: 100万円',
    buyerBonusText: '18歳未満の子ども1人あたり最大100万円加算！（夫婦＋子2人で最大300万円）',
    budgetStatus: '公募中（各自治体窓口で受付）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://www.pref.saitama.lg.jp/a0106/ijyu-shienkin.html',
    isAdvanceApplicationRequired: false,
    summary: '東京23区在住または通勤者が埼玉県の対象15市町村へ移住し、就業・テレワーク・起業等を行う場合に支給される大型支援金。中古住宅の購入資金や生活立ち上げ資金に充当可能。',
    requiredWorks: [
      '東京23区に連続5年以上在住、または東京圏から23区に通勤していたこと',
      '対象市町村（鳩山町、越生町、飯能市、秩父市等）に転入し、5年以上継続居住する意思があること',
      '就業要件（マッチングサイト掲載求人への就職）、テレワーク要件、または関係人口要件を満たすこと'
    ],
    detailedRequirements: '転入後1年以内の申請が必要です。例えば「再進の家」が立地する鳩山町や越生町等へ移住して中古住宅を購入する場合、お子様連れのご家族であれば最大300万円がキャッシュバックされます。',
    combinationNotes: '各市町村の空き家取得補助金や耐震リフォーム補助金と同時受給が可能です。',
    suitablePropertyType: '郊外・自然豊かな環境でテレワーク・二拠点生活を始める中古住宅'
  },

  // =========================================================================
  // 4. 埼玉県・主要市町村独自の耐震・省エネ・取得支援制度
  // =========================================================================
  {
    id: 'muni-saitamashi-taishin',
    name: 'さいたま市 住宅耐震補強等助成事業',
    level: 'municipality',
    governingBody: 'さいたま市',
    targetAreaName: 'さいたま市',
    targetMunicipalities: ['さいたま市', 'さいたま市大宮区', 'さいたま市浦和区', 'さいたま市中央区', 'さいたま市南区', 'さいたま市緑区', 'さいたま市見沼区', 'さいたま市桜区', 'さいたま市北区', 'さいたま市西区', 'さいたま市岩槻区'],
    targetCategories: ['earthquake', 'inspection'],
    maxAmountText: '最大 120万〜140万円',
    maxAmountValue: 1400000,
    baseAmountText: '耐震診断: 無料〜一部負担、補強設計: 費用の2/3（上限20万円）、補強工事: 費用の1/2（上限120万円、総合耐震140万円）',
    buyerBonusText: '昭和56年5月以前着工、または平成12年5月以前着工の在来軸組木造2階建て以下が対象',
    budgetStatus: '公募中（今年度枠受付中）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://www.city.saitama.lg.jp/001/010/014/p013587.html',
    isAdvanceApplicationRequired: true,
    summary: 'さいたま市内の旧耐震および2000年5月以前の新耐震基準木造住宅の耐震補強工事を最大140万円助成。',
    requiredWorks: [
      '市に登録された耐震診断資格者による耐震診断および耐震補強設計',
      '上部構造評点を1.0以上（倒壊しない水準）に引き上げる耐震改修工事',
      '基礎・壁の補強、耐震金物の増設、屋根の軽量化等'
    ],
    detailedRequirements: '着工前の申請が必須。昭和56年以前だけでなく平成12年（2000年）以前の新耐震木造まで対象を広げている先進自治体です。',
    combinationNotes: '国の長期優良化リフォームや、さいたま市省エネ住宅補助金と併用可能。',
    suitablePropertyType: 'さいたま市内の築25年以上の中古一戸建て'
  },
  {
    id: 'muni-saitamashi-shoene',
    name: 'さいたま市 省エネ・断熱住宅普及促進補助金',
    level: 'municipality',
    governingBody: 'さいたま市',
    targetAreaName: 'さいたま市',
    targetMunicipalities: ['さいたま市', 'さいたま市大宮区', 'さいたま市浦和区', 'さいたま市中央区', 'さいたま市南区', 'さいたま市緑区', 'さいたま市見沼区', 'さいたま市桜区', 'さいたま市北区', 'さいたま市西区', 'さいたま市岩槻区'],
    targetCategories: ['energy_saving', 'water_heater', 'window'],
    maxAmountText: '最大 10万〜20万円',
    maxAmountValue: 200000,
    baseAmountText: '既存住宅の断熱改修（全体改修: 上限10万円、部分改修: 上限5万円）、高効率給湯器（上限10万円）',
    buyerBonusText: '市費単独財源のため国の先進的窓リノベや埼玉県窓断熱補助金とそのまま併用可能',
    budgetStatus: '公募中（受付中）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://www.city.saitama.lg.jp/001/009/005/p096815.html',
    isAdvanceApplicationRequired: true,
    summary: 'さいたま市内の既存住宅において、断熱改修や高効率給湯器の設置を行う市民を助成。国補助金に市独自でプラス受給できる手軽な制度。',
    requiredWorks: [
      '居室の窓・外壁・天井・床の断熱改修',
      '指定基準を満たす高効率給湯器（エコキュート、エネファーム等）の設置'
    ],
    detailedRequirements: '市内中小施工業者または指定事業者による工事が要件となる場合があります。',
    combinationNotes: '国＋埼玉県＋さいたま市の「3重受給」が可能。',
    suitablePropertyType: 'さいたま市内の中古住宅購入リフォーム'
  },
  {
    id: 'muni-kawagoe-reform',
    name: '川越市 住宅改修補助金（リフォーム支援）',
    level: 'municipality',
    governingBody: '川越市',
    targetAreaName: '川越市',
    targetMunicipalities: ['川越市'],
    targetCategories: ['renovation'],
    maxAmountText: '最大 5万〜8万円',
    maxAmountValue: 80000,
    baseAmountText: '対象工事費（税抜20万円以上）の5%（上限5万円、多世代・子育て加算時は上限8万円）',
    buyerBonusText: '市内の中小建築業者（株式会社住ま居る等）が施工する場合に対象',
    budgetStatus: '公募中（第2期受付中）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://www.city.kawagoe.saitama.jp/kurashi/jutaku/jutakushien/jutakukaishu.html',
    isAdvanceApplicationRequired: true,
    summary: '川越市民が自ら居住する市内の住宅を、川越市内の施工業者を利用してリフォームする場合に費用の一部を助成。',
    requiredWorks: [
      '外壁塗装、屋根葺き替え、内装リフォーム、水回り交換、間取り変更等の住宅改修工事',
      '川越市内に本店または営業所を有する施工業者による請負契約'
    ],
    detailedRequirements: '工事着工前に申請し交付決定を受ける必要があります。',
    combinationNotes: '国の「先進的窓リノベ」等と別部位、または自己負担分に対して上乗せ併用可能です。',
    suitablePropertyType: '川越市内の中古住宅取得およびリフォーム'
  },
  {
    id: 'muni-kawaguchi-reform',
    name: '川口市 住宅リフォーム補助金',
    level: 'municipality',
    governingBody: '川口市',
    targetAreaName: '川口市',
    targetMunicipalities: ['川口市'],
    targetCategories: ['renovation'],
    maxAmountText: '最大 10万円',
    maxAmountValue: 100000,
    baseAmountText: '対象工事費（税抜20万円以上）の5%（上限10万円）',
    buyerBonusText: '市内施工業者による改修工事',
    budgetStatus: '公募中（年度枠受付中）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://www.city.kawaguchi.lg.jp/soshiki/01110/030/1/3394.html',
    isAdvanceApplicationRequired: true,
    summary: '川口市内の住宅を市内の中小事業者が施工してリフォームを行う場合、工事費用の一部を助成。',
    requiredWorks: ['住宅の長寿命化・居住性向上のための内外装リフォーム工事全般'],
    detailedRequirements: '申請期間が年数回に設定されています。事前着工は対象外。',
    combinationNotes: '国の住宅省エネキャンペーンと併用可能。',
    suitablePropertyType: '川口市内の中古戸建て・中古マンション'
  },
  {
    id: 'muni-sakado-tasedai',
    name: '坂戸市 多世代同居・近居住宅支援事業',
    level: 'municipality',
    governingBody: '坂戸市',
    targetAreaName: '坂戸市',
    targetMunicipalities: ['坂戸市'],
    targetCategories: ['renovation', 'buyer_grant', 'relocation'],
    maxAmountText: '最大 50万〜100万円',
    maxAmountValue: 1000000,
    baseAmountText: '同居のための改修工事: 最大100万円、近居のための住宅取得: 最大80万円、空き家改修工事: 最大50万円',
    buyerBonusText: '親世帯と子世帯が坂戸市内で同居・近居を始めるための中古住宅購入・改修を強力支援',
    budgetStatus: '公募中（受付中）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://www.city.sakado.lg.jp/soshiki/33/1512.html',
    isAdvanceApplicationRequired: true,
    summary: '親と子が坂戸市内で新たに同居または近居（市内在住）を始めるための中古住宅取得やリフォーム改修費用を最大100万円まで助成。',
    requiredWorks: [
      '多世代同居のための増改築・間取り変更・水回り増設リフォーム工事',
      '坂戸市内の空き家バンク登録物件の取得・改修',
      '近居のための住宅売買契約の締結'
    ],
    detailedRequirements: '子世帯に中学生以下の子どもがいる場合や転入世帯に手厚い加算があります。',
    combinationNotes: '国の「先進的窓リノベ」「長期優良化リフォーム」および埼玉県の窓断熱補助金と重ねて受給できます。',
    suitablePropertyType: '実家の近くに中古住宅を購入してリノベする子育てファミリー'
  },
  {
    id: 'muni-tsurugashima-tasedai',
    name: '鶴ヶ島市 多世代同居・近居支援補助金 ＆ 空き家改修支援',
    level: 'municipality',
    governingBody: '鶴ヶ島市',
    targetAreaName: '鶴ヶ島市',
    targetMunicipalities: ['鶴ヶ島市'],
    targetCategories: ['renovation', 'buyer_grant', 'solar'],
    maxAmountText: '最大 30万〜50万円',
    maxAmountValue: 500000,
    baseAmountText: '同居・近居支援: 基本額20万円＋子育て加算10万円＋空き家バンク加算10万円＋再エネ設備加算10万円',
    buyerBonusText: '鶴ヶ島市で中古住宅を購入・リノベし、親世帯と同居・近居する世帯に最大50万円',
    budgetStatus: '公募中（受付中）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://www.city.tsurugashima.lg.jp/page/page005391.html',
    isAdvanceApplicationRequired: true,
    summary: '当社（株式会社住ま居る）本社所在地の鶴ヶ島市における多世代同居・近居支援策。空き家バンク物件や太陽光等の再エネ設備導入で加算あり。',
    requiredWorks: [
      '同居・近居のための住宅取得またはリフォーム改修工事',
      '空き家バンク登録物件の活用',
      '太陽光発電・蓄電池などの再生可能エネルギー設備の導入'
    ],
    detailedRequirements: '市内転入または市内で新たに多世代同居・近居を形成する世帯が対象。',
    combinationNotes: '国の補助金（窓リノベ・給湯省エネ・長期優良化）および埼玉県の窓断熱補助金と公式併用可。',
    suitablePropertyType: '鶴ヶ島市内の中古一戸建て購入リノベーション'
  },
  {
    id: 'muni-ogose-tashi',
    name: '越生町 多子世帯住宅取得・空き家改修支援補助金',
    level: 'municipality',
    governingBody: '越生町',
    targetAreaName: '越生町',
    targetMunicipalities: ['越生町'],
    targetCategories: ['buyer_grant', 'renovation', 'relocation'],
    maxAmountText: '最大 40万〜60万円（移住支援金併用で最大360万円）',
    maxAmountValue: 600000,
    baseAmountText: '多子世帯中古住宅取得: 30万円＋子1人あたり5万円加算、空き家改修: 最大30万円',
    buyerBonusText: '埼玉県の「移住就業等支援金（最大300万円）」と完全併用可能！',
    budgetStatus: '公募中（受付中）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://www.town.ogose.saitama.jp/soshiki/kikakuzaisei/kikaku/gyomu/teiju/shien/1454552467339.html',
    isAdvanceApplicationRequired: true,
    summary: '自然豊かな越生町で中古住宅を購入・リフォームする子育て・多子世帯を支援。県移住支援金と組み合わせることで数百万円規模の支援を実現。',
    requiredWorks: [
      '越生町内の中古住宅の購入および登記',
      '空き家バンク登録物件のリフォーム改修工事'
    ],
    detailedRequirements: '中学生以下の子を扶養する世帯が対象。町外からの転入者にも手厚い優遇があります。',
    combinationNotes: '埼玉県移住就業等支援金（単身60万/世帯100万+子1人100万）と併用可能。',
    suitablePropertyType: '越生町内の庭付き中古住宅、里山・自然派リノベ'
  },
  {
    id: 'muni-hatoyama-iju',
    name: '鳩山町 移住定住住宅取得支援 ＆ リフォーム補助',
    level: 'municipality',
    governingBody: '鳩山町',
    targetAreaName: '鳩山町',
    targetMunicipalities: ['鳩山町', '比企郡鳩山町'],
    targetCategories: ['buyer_grant', 'renovation', 'relocation', 'energy_saving'],
    maxAmountText: '最大 50万円（県移住支援金併用で最大350万円）',
    maxAmountValue: 500000,
    baseAmountText: '中古住宅取得支援金: 最大30万円、住宅リフォーム助成: 工事費の10%（上限20万円）',
    buyerBonusText: '当社のフルリノベモデル「再進の家」が立地する鳩山ニュータウン。埼玉県移住支援金（最大300万円）と併用可！',
    budgetStatus: '公募中（受付中）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://www.town.hatoyama.saitama.jp/kurashi_tetsuzuki/sumai_kurashi/teiju_iju/index.html',
    isAdvanceApplicationRequired: true,
    summary: '日本一の高齢化率から奇跡の若返りを果たす鳩山ニュータウン。子育て世帯・移住者の住宅購入やリフォーム、省エネ改修に町独自の手厚い上乗せ助成を実施。',
    requiredWorks: [
      '町外から鳩山町（鳩山ニュータウン松栄等）へ転入し中古住宅を取得',
      '町内施工業者による断熱・耐震・設備リフォーム改修工事',
      '省エネ機器（太陽光発電・蓄電池・高効率給湯器）の設置'
    ],
    detailedRequirements: '東京23区からの移住者は県の「埼玉県移住就業等支援金（最大300万円）」と完全併用可能。',
    combinationNotes: '国の「長期優良化リフォーム（最大210万）」「先進的窓リノベ（最大100万）」＋埼玉県窓断熱補助金＋鳩山町助成のすべてをフルスタックで受給可能。',
    suitablePropertyType: '鳩山ニュータウンの中古戸建て、再進の家モデル'
  },
  {
    id: 'muni-tokorozawa-reform',
    name: '所沢市 住宅リフォーム補助制度',
    level: 'municipality',
    governingBody: '所沢市',
    targetAreaName: '所沢市',
    targetMunicipalities: ['所沢市'],
    targetCategories: ['renovation'],
    maxAmountText: '最大 10万〜15万円',
    maxAmountValue: 150000,
    baseAmountText: '対象工事費（税抜15万円以上）の5%（上限10万円、子育て加算時は上限15万円）',
    buyerBonusText: '市内中小施工業者による工事',
    budgetStatus: '公募中（年度枠受付中）',
    budgetStatusBadge: 'accepting',
    lastCheckedDate: '2026年10月16日 公告最新確認済み',
    officialUrl: 'https://www.city.tokorozawa.saitama.jp/kurashi/jutaku/jutakushien/jutakukaishu/index.html',
    isAdvanceApplicationRequired: true,
    summary: '所沢市民が自宅のリフォームを所沢市内の施工業者に依頼して実施する場合、工事費用の一部を補助。',
    requiredWorks: ['住宅の機能向上・老朽化修繕のためのリフォーム工事'],
    detailedRequirements: '着工前の事前申請必須。',
    combinationNotes: '国の住宅省エネキャンペーンと併用可能。',
    suitablePropertyType: '所沢市内の中古戸建て・マンション'
  }
];

// 工事カテゴリの定義
export const SUBSIDY_CATEGORIES = [
  { id: 'all', label: 'すべての制度' },
  { id: 'window', label: '🪟 窓・サッシ断熱 (先進的窓リノベ等)' },
  { id: 'renovation', label: '🔨 フルリノベ・大規模改修 (長期優良化等)' },
  { id: 'earthquake', label: '🛡️ 耐震補強・耐震診断' },
  { id: 'water_heater', label: '♨️ 高効率給湯器 (給湯省エネ等)' },
  { id: 'energy_saving', label: '🌿 躯体断熱・省エネ設備' },
  { id: 'solar', label: '☀️ 太陽光・蓄電池・V2H' },
  { id: 'buyer_grant', label: '💰 中古住宅取得・購入者加算' },
  { id: 'relocation', label: '🏡 移住・多世代同居近居' }
];

// 市町村検索用の簡易エイリアスマップ（ひらがな・ローマ字・主要駅からの補完）
export const MUNICIPALITY_ALIASES = {
  'さいたま': ['さいたま市', 'さいたま市大宮区', 'さいたま市浦和区', 'さいたま市中央区', 'さいたま市南区', 'さいたま市緑区', 'さいたま市見沼区', 'さいたま市桜区', 'さいたま市北区', 'さいたま市西区', 'さいたま市岩槻区'],
  '大宮': ['さいたま市大宮区', 'さいたま市'],
  '浦和': ['さいたま市浦和区', 'さいたま市'],
  '川越': ['川越市'],
  '川口': ['川口市'],
  '所沢': ['所沢市'],
  '坂戸': ['坂戸市'],
  '鶴ヶ島': ['鶴ヶ島市'],
  '越生': ['越生町'],
  '鳩山': ['鳩山町'],
  '飯能': ['飯能市'],
  '秩父': ['秩父市'],
  '本庄': ['本庄市'],
  '小川': ['小川町'],
  '川島': ['川島町'],
  '吉見': ['吉見町'],
  'ときがわ': ['ときがわ町'],
  '横瀬': ['横瀬町'],
  '皆野': ['皆野町'],
  '長瀞': ['長瀞町'],
  '小鹿野': ['小鹿野町'],
  '東秩父': ['東秩父村'],
  '神川': ['神川町'],
  '狭山': ['狭山市'],
  '入間': ['入間市'],
  '日高': ['日高市'],
  '東松山': ['東松山市'],
  '上尾': ['上尾市'],
  '練馬': ['練馬区', '東京都全域'],
  '板橋': ['板橋区', '東京都全域'],
  '杉並': ['杉並区', '東京都全域'],
  '世田谷': ['世田谷区', '東京都全域'],
  '八王子': ['八王子市', '東京都全域'],
  '町田': ['町田市', '東京都全域'],
  '立川': ['立川市', '東京都全域']
};

/**
 * 市町村名から該当する補助金リストを抽出する関数
 * @param {string} cityName 入力された市町村名（例: "坂戸市", "さいたま", "鳩山町", "練馬区"）
 * @param {string} categoryFilter 工事カテゴリフィルター
 * @returns {Array} 該当する補助金オブジェクトの配列（国＋都/県＋市町村）
 */
export function searchSubsidies(cityName, categoryFilter = 'all') {
  const query = (cityName || '').trim();
  
  return SUBSIDY_DATABASE.filter(item => {
    // 1. カテゴリフィルター
    if (categoryFilter !== 'all') {
      if (!item.targetCategories.includes(categoryFilter)) {
        return false;
      }
    }

    // 2. 市町村未入力の場合は全国＋代表制度を表示
    if (!query) {
      return true;
    }

    // 3. 国の制度は日本全国どこでも該当
    if (item.level === 'national') {
      return true;
    }

    // 4. 東京都の判定
    const isTokyoQuery = query.includes('東京') || query.endsWith('区') || 
      ['八王子', '町田', '立川', '武蔵野', '三鷹', '府中', '調布', '西東京', '小平'].some(t => query.includes(t));
    if (item.level === 'tokyo') {
      return isTokyoQuery;
    }

    // 5. 埼玉県の判定（埼玉県全体の上乗せ補助金など）
    const isSaitamaQuery = query.includes('埼玉') || 
      ['さいたま', '川越', '川口', '所沢', '坂戸', '鶴ヶ島', '越生', '鳩山', '飯能', '秩父', '本庄', '小川', '川島', '吉見', 'ときがわ', '横瀬', '皆野', '長瀞', '小鹿野', '東秩父', '神川', '狭山', '入間', '日高', '東松山', '上尾', '春日部', '草加', '越谷', '熊谷', '深谷'].some(s => query.includes(s));
    
    if (item.level === 'saitama' && item.targetMunicipalities.includes('saitama_all')) {
      return isSaitamaQuery;
    }

    // 6. 埼玉県の特定15市町村移住支援金
    if (item.id === 'saitama-iju-shienkin') {
      return item.targetMunicipalities.some(m => query.includes(m.replace(/[市町村]/g, '')));
    }

    // 7. 各市町村固有の助成金
    if (item.level === 'municipality') {
      return item.targetMunicipalities.some(m => {
        const cleanM = m.replace(/[市町村]/g, '');
        const cleanQ = query.replace(/[市町村]/g, '');
        return cleanM.includes(cleanQ) || cleanQ.includes(cleanM);
      });
    }

    return false;
  });
}
