import React, { useState } from 'react';
import { 
  Banknote, 
  HelpCircle, 
  CheckCircle, 
  ArrowRight, 
  TrendingDown, 
  ShieldCheck, 
  Calculator, 
  Sparkles, 
  Info, 
  Layers,
  Percent,
  Check,
  Building,
  RefreshCw
} from 'lucide-react';

// 1. リフォームローン（無担保・小中規模向け）データ
const UNSECURED_REFORM_LOANS = [
  {
    name: '埼玉りそな銀行',
    product: 'りそなリフォームローン（無担保・Web完結）',
    type: '変動金利',
    rate: '年 2.500％ 〜 4.375％',
    limit: '最高1,000万円 / 最長15年',
    merit: '基準金利4.375％。住宅ローン利用中かつ省エネ設備設置で年▲1.875％優遇（年2.500％適用）。',
    tag: '省エネ優遇▲1.875％'
  },
  {
    name: '武蔵野銀行',
    product: 'むさしのリフォームローン（無担保）',
    type: '変動金利 / 固定金利',
    rate: '年 2.900％ 〜 4.750％',
    limit: '最高1,000万円 / 最長15年',
    merit: '取引状況（給振・アプリ等）により金利優遇。店頭受付で住宅ローン借換と合算可能。',
    tag: '地元埼玉シェアNo.1'
  },
  {
    name: '埼玉縣信用金庫',
    product: 'さいしんリフォームプラン（無担保）',
    type: 'WEB申込優遇',
    rate: '年 3.375％ 〜 4.375％',
    limit: '最高1,000万円 / 最長15年',
    merit: 'さいしん住宅ローン利用者や給振指定で年3.375％（店頭申込は年3.775％〜）。',
    tag: '地域密着'
  },
  {
    name: '川口信用金庫',
    product: '無担保住宅ローンプライム',
    type: '変動金利',
    rate: '年 2.750％（プライム）',
    limit: '最高1,000万円 / 最長20年',
    merit: 'カードローン同時申込等の条件充足で引下げ。最長20年返済に対応し月々負担を緩和。',
    tag: '最長20年返済'
  },
  {
    name: '東和銀行',
    product: '東和リフォームローン（無担保）',
    type: 'WEB完結変動',
    rate: '年 2.700％ 〜 4.000％',
    limit: '最高1,000万円 / 最長15年',
    merit: 'WEB完結手続きで店頭表示（年2.900％〜）より優遇金利が適用。',
    tag: 'WEB完結割'
  },
  {
    name: '住信SBIネット銀行',
    product: 'リフォームローン（無担保）',
    type: 'ネット専用',
    rate: '年 3.725％ 〜 5.725％',
    limit: '最高1,000万円 / 最長10年',
    merit: 'SBIグループ他商品利用で最大年▲1.0％引下げ適用。来店不要で審査迅速。',
    tag: 'ネット完結'
  },
  {
    name: 'フラット35リノベ',
    product: '機構買取型・リフォーム一体（有担保）',
    type: '全期間固定金利',
    rate: '年 2.580％ 〜 3.580％',
    limit: '最高8,000万円 / 最長35年',
    merit: '中古取得＋一定の省エネ・耐震リフォームで当初5〜10年間年▲0.25％〜0.50％引き下げ。',
    tag: '全期間固定の安心'
  }
];

// 2. 住宅ローン「借り換え＋リフォーム一体型」データ
const REFINANCE_REFORM_LOANS = [
  {
    name: '埼玉りそな銀行',
    rate: '変動 年1.250％〜（SX優遇 年1.240％〜）',
    fixed10: '年4.195％〜',
    fee: '事務手数料2.20％ / 保証会社手数料55,000円',
    feature: '「リフォーム資金セット型」あり。残存期間にリフォーム期間を上乗せ延長可能。',
    badge: '返済期間延長対応'
  },
  {
    name: '武蔵野銀行',
    rate: '変動 年1.230％〜1.330％（Web低返済比率 年0.775％〜）',
    fixed10: '年1.800％〜1.850％',
    fee: '手数料型2.20％ / 保証料型一括前払',
    feature: 'がん団信100％が上乗せ0円。返済比率20％以内＆Web申込で年0.775％まで優遇。「無担保借換住宅ローン」で合算1,000万まで無担保一本化も可。',
    badge: 'がん団信100%無料・超低金利'
  },
  {
    name: '埼玉縣信用金庫',
    rate: '当初変動 年0.625％〜0.850％（全期間引下げ時 年1.245％〜）',
    fixed10: '当初10年 年2.650％',
    fee: '保証料込または一括前払',
    feature: '「さいしん住宅ローン借換プラン」により当初金利の大幅引き下げが可能。地元密着の柔軟審査。',
    badge: '地域特化当初優遇'
  },
  {
    name: '中央労働金庫（労金）',
    rate: '団体会員 年1.275％〜1.365％ / 生協会員 年1.455％〜',
    fixed10: '年2.950％〜',
    fee: '定額型11,000円（保証料0円） / 定率型2.20％',
    feature: '手数料定額型ならわずか11,000円！繰上返済手数料も完全無料。諸費用を最も抑えられる優良選択肢。',
    badge: '諸費用11,000円の圧倒的安さ'
  },
  {
    name: 'JAバンク埼玉（さいたま）',
    rate: '自己資金20％以上 年0.980％（通常 年1.200％〜）',
    fixed10: '年2.825％',
    fee: '事務手数料33,000円 / 保証料分割または一括',
    feature: '既存組合員や給料振込指定で最大1.7％〜1.85％引下げ継続。農業従事者以外も一般利用可。',
    badge: '自己資金優遇'
  },
  {
    name: 'auじぶん銀行',
    rate: '変動 年1.134％〜（au回線・でんき割で年0.930％〜）',
    fixed10: '年3.270％',
    fee: '借入額×2.20％（税込） / 保証料0円',
    feature: 'がん50％＋4疾病保障が上乗せ0円。金利急上昇を抑える「5年ルール・125％ルール」採用。',
    badge: 'ネット金利最安水準'
  },
  {
    name: '住信SBIネット銀行',
    rate: '変動 年1.600％（LTV80％以下）/ 年1.700％',
    fixed10: '年3.379％',
    fee: '借入額×2.20％（税込） / 保証料0円',
    feature: '50歳以下なら「スゴ団信（3大疾病50％＋全疾病保障）」が上乗せ0円で自動付帯。',
    badge: 'スゴ団信無料'
  },
  {
    name: 'ソニー銀行',
    rate: '変動セレクト 年1.847％ / 標準コース 年2.207％',
    fixed10: '年4.115％',
    fee: '標準コース：一律44,000円（税込）！',
    feature: '標準コースなら融資事務手数料が定額44,000円！残債3,000万円以上の借換で数十万円の初期諸費用を削減。',
    badge: '手数料一律44,000円'
  },
  {
    name: 'フラット35（買取型・子育てプラス）',
    rate: '全期間固定 年3.330％（引下げ終了後 年3.830％）',
    fixed10: '全期間固定',
    fee: '借入額×2.20％（楽天銀行等で1.10％）',
    feature: '最長返済期間が「40年−経過年数」へ緩和。簡易なリフォーム工事費用の合算受入れや「子育てプラス」適用可。',
    badge: '全期間固定金利'
  }
];

export default function ReformMortgageSection({ onInquiryClick }) {
  const [activeTab, setActiveTab] = useState('refinance'); // 'refinance' or 'unsecured'
  
  // シミュレーション計算ステート
  // リフォームローン（無担保）
  const [reformAmount, setReformAmount] = useState(300); // 万円
  const [reformRate, setReformRate] = useState(2.7); // ％
  const [reformYears, setReformYears] = useState(10); // 年

  // 借換＋リフォーム一体型
  const [refinanceCurrentBalance, setRefinanceCurrentBalance] = useState(2200); // 残債（万円）
  const [refinanceReformAmount, setRefinanceReformAmount] = useState(800); // リノベ費用（万円）
  const [refinanceRate, setRefinanceRate] = useState(1.23); // 借換金利（％）
  const [refinanceYears, setRefinanceYears] = useState(25); // 返済年数

  // 月々返済額計算（元利均等）
  const calculateMonthly = (principalTenThousand, annualRatePercent, years) => {
    const principal = principalTenThousand * 10000;
    const monthlyRate = (annualRatePercent / 100) / 12;
    const months = years * 12;
    if (monthlyRate === 0) return Math.round(principal / months);
    const monthly = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                    (Math.pow(1 + monthlyRate, months) - 1);
    return Math.round(monthly);
  };

  const monthlyReform = calculateMonthly(reformAmount, reformRate, reformYears);
  const totalRefinancePrincipal = refinanceCurrentBalance + refinanceReformAmount;
  const monthlyRefinance = calculateMonthly(totalRefinancePrincipal, refinanceRate, refinanceYears);

  return (
    <section id="mortgage-reform" className="py-20 bg-stone-900 text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-emerald-600/10 blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold mb-4 border border-emerald-500/30">
            <Banknote className="w-4 h-4 text-emerald-400" />
            <span>埼玉県内金融機関・ネット銀行・フラット35の最新金利体系</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight mb-4">
            リフォーム資金調達 ＆ 住宅ローン借り換え<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-lime-300">
              工事規模に合わせた最適な資金調達ナビ
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
            「小規模リフォームを素早く無担保で」または「住宅ローンの借り換えと同時に数百万円のリノベ資金を超低金利で一本化」。<br className="hidden sm:inline" />
            専任担当者による詳細な見積書作成と銀行直接協議で、最も有利な優遇金利を引き出します。
          </p>
        </div>

        {/* 2大調達アプローチ選択タブ */}
        <div className="flex justify-center mb-10">
          <div className="p-1 bg-stone-950/80 rounded-2xl border border-stone-800 flex gap-2 max-w-xl w-full">
            <button
              type="button"
              onClick={() => setActiveTab('refinance')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-black transition flex flex-col items-center justify-center gap-1 ${
                activeTab === 'refinance'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-950 border border-emerald-400/40'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <RefreshCw className="w-4 h-4" />
                <span>住宅ローン借換＋リフォーム一体型</span>
              </span>
              <span className="text-[10px] font-normal opacity-90">大規模・500万〜2,000万超（超低金利0.7%〜）</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('unsecured')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-black transition flex flex-col items-center justify-center gap-1 ${
                activeTab === 'unsecured'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-950 border border-emerald-400/40'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Building className="w-4 h-4" />
                <span>無担保リフォームローン</span>
              </span>
              <span className="text-[10px] font-normal opacity-90">小中規模・100万〜500万円（登記費用不要）</span>
            </button>
          </div>
        </div>

        {/* TAB 1: 住宅ローン借換＋リフォーム一体型 */}
        {activeTab === 'refinance' && (
          <div className="space-y-8 animate-fadeIn">
            {/* 借換一体型 メリット解説カード */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-stone-950/70 border border-emerald-500/30">
                <div className="text-xs font-bold text-emerald-400 mb-1 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>メリット 1</span>
                </div>
                <h4 className="text-base font-bold text-white mb-2">住宅ローン並みの超低金利</h4>
                <p className="text-xs text-stone-400 leading-relaxed">
                  通常年2.5%〜4.5%のリフォームローンと異なり、住宅ローンと同じ年0.7%〜1.6%台の超低金利で工事資金を調達できます。
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-stone-950/70 border border-emerald-500/30">
                <div className="text-xs font-bold text-emerald-400 mb-1 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>メリット 2</span>
                </div>
                <h4 className="text-base font-bold text-white mb-2">返済期間を最長35年に延長</h4>
                <p className="text-xs text-stone-400 leading-relaxed">
                  埼玉りそな「リフォーム資金セット型」等、工事金額に応じて返済期間の延長が可能。リノベ費用を上乗せしても月々負担を抑えられます。
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-stone-950/70 border border-emerald-500/30">
                <div className="text-xs font-bold text-emerald-400 mb-1 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>メリット 3</span>
                </div>
                <h4 className="text-base font-bold text-white mb-2">過去の高金利から利息削減</h4>
                <p className="text-xs text-stone-400 leading-relaxed">
                  過去に2〜3%台の固定金利や1.5%以上の旧変動金利で借りていた方は、借換で生じる利息削減分でリフォーム工事代を実質吸収できます。
                </p>
              </div>
            </div>

            {/* 借換＋リフォーム リアルタイム試算シミュレーター */}
            <div className="p-6 sm:p-8 rounded-3xl bg-stone-950/80 border border-emerald-500/40 shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <Calculator className="w-5 h-5 text-emerald-400" />
                <h3 className="text-lg sm:text-xl font-black text-white">
                  借換＋リフォーム一体型 月々返済シミュレーション
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-stone-400 font-bold">現在の住宅ローン残債</span>
                    <span className="text-emerald-400 font-mono font-bold">{refinanceCurrentBalance} 万円</span>
                  </div>
                  <input
                    type="range"
                    min={500}
                    max={4000}
                    step={100}
                    value={refinanceCurrentBalance}
                    onChange={(e) => setRefinanceCurrentBalance(Number(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-stone-400 font-bold">リフォーム工事費用</span>
                    <span className="text-emerald-400 font-mono font-bold">{refinanceReformAmount} 万円</span>
                  </div>
                  <input
                    type="range"
                    min={100}
                    max={2000}
                    step={50}
                    value={refinanceReformAmount}
                    onChange={(e) => setRefinanceReformAmount(Number(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-stone-400 font-bold">想定借換金利</span>
                    <span className="text-emerald-400 font-mono font-bold">{refinanceRate} ％</span>
                  </div>
                  <input
                    type="range"
                    min={0.6}
                    max={3.0}
                    step={0.05}
                    value={refinanceRate}
                    onChange={(e) => setRefinanceRate(Number(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-stone-400 font-bold">返済期間</span>
                    <span className="text-emerald-400 font-mono font-bold">{refinanceYears} 年</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={35}
                    step={1}
                    value={refinanceYears}
                    onChange={(e) => setRefinanceYears(Number(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                </div>
              </div>

              {/* 結果表示 */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/60 to-stone-900 border border-emerald-500/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-stone-400">
                    借換合計額：<strong className="text-white font-mono text-sm">{totalRefinancePrincipal} 万円</strong> （残債 {refinanceCurrentBalance}万 ＋ リノベ {refinanceReformAmount}万）
                  </div>
                  <div className="text-xs text-emerald-300 mt-1">
                    ★ 抵当権再設定と工事費を1本化。2重ローンの手間と金利負担を完全解消します
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-stone-400">一本化後の月々返済額（概算）</div>
                  <div className="text-3xl font-black text-emerald-400 font-mono">
                    月々 {monthlyRefinance.toLocaleString()} <span className="text-base text-stone-300 font-bold">円</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 借換各行 金利一覧テーブル */}
            <div className="bg-stone-950 rounded-3xl border border-stone-800 overflow-hidden shadow-xl">
              <div className="p-4 sm:p-6 border-b border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-black text-white">
                    主要金融機関 住宅ローン「借り換え」金利一覧比較
                  </h3>
                  <p className="text-xs text-stone-400">2026年10月最新（毎月1日自動クロール・更新）</p>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  リフォーム合算対応行
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-stone-900/90 text-stone-400 font-bold border-b border-stone-800">
                    <tr>
                      <th className="p-3.5">金融機関名</th>
                      <th className="p-3.5">変動金利（最優遇）</th>
                      <th className="p-3.5">固定10年</th>
                      <th className="p-3.5">融資事務手数料 / 保証料</th>
                      <th className="p-3.5">主な借換条件・リフォーム合算特徴</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800 text-stone-300">
                    {REFINANCE_REFORM_LOANS.map((loan, idx) => (
                      <tr key={idx} className="hover:bg-stone-900/60 transition">
                        <td className="p-3.5 font-bold text-white whitespace-nowrap">
                          <div>{loan.name}</div>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 mt-1 inline-block">
                            {loan.badge}
                          </span>
                        </td>
                        <td className="p-3.5 font-mono font-bold text-emerald-400 whitespace-nowrap">
                          {loan.rate}
                        </td>
                        <td className="p-3.5 font-mono whitespace-nowrap">
                          {loan.fixed10}
                        </td>
                        <td className="p-3.5 text-stone-400">
                          {loan.fee}
                        </td>
                        <td className="p-3.5 text-stone-300 max-w-xs sm:max-w-md">
                          {loan.feature}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* 諸費用・損益分岐点アドバイス */}
              <div className="p-5 bg-stone-900/50 border-t border-stone-800 text-xs text-stone-400 space-y-2">
                <div className="font-bold text-amber-400 flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-amber-400" />
                  <span>借り換えメリットが成立する3大基準（目安）</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <strong className="text-white block">① 金利差</strong>
                    <span>現在金利と借換後金利の差が「年0.5％〜1.0％以上」あること</span>
                  </div>
                  <div className="p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <strong className="text-white block">② ローン残高</strong>
                    <span>住宅ローン残債が「1,000万円以上」残っていること</span>
                  </div>
                  <div className="p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <strong className="text-white block">③ 残存返済期間</strong>
                    <span>返済期間が「10年以上」残っていること</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: 無担保リフォームローン */}
        {activeTab === 'unsecured' && (
          <div className="space-y-8 animate-fadeIn">
            {/* 無担保リフォームローン リアルタイム試算 */}
            <div className="p-6 sm:p-8 rounded-3xl bg-stone-950/80 border border-emerald-500/40 shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <Calculator className="w-5 h-5 text-emerald-400" />
                <h3 className="text-lg sm:text-xl font-black text-white">
                  無担保リフォームローン 月々返済シミュレーション
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-stone-400 font-bold">借入希望額</span>
                    <span className="text-emerald-400 font-mono font-bold">{reformAmount} 万円</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={1000}
                    step={10}
                    value={reformAmount}
                    onChange={(e) => setReformAmount(Number(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                  <div className="text-[10px] text-stone-500 mt-1">※担保不要・抵当権登記費用なし</div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-stone-400 font-bold">適用年利</span>
                    <span className="text-emerald-400 font-mono font-bold">{reformRate} ％</span>
                  </div>
                  <input
                    type="range"
                    min={1.5}
                    max={5.0}
                    step={0.1}
                    value={reformRate}
                    onChange={(e) => setReformRate(Number(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                  <div className="text-[10px] text-stone-500 mt-1">※埼玉りそな・武蔵野など優遇適用時2.5%〜</div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-stone-400 font-bold">返済期間</span>
                    <span className="text-emerald-400 font-mono font-bold">{reformYears} 年</span>
                  </div>
                  <input
                    type="range"
                    min={3}
                    max={15}
                    step={1}
                    value={reformYears}
                    onChange={(e) => setReformYears(Number(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                  <div className="text-[10px] text-stone-500 mt-1">※川口信金等は最長20年対応</div>
                </div>
              </div>

              {/* 結果表示 */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/60 to-stone-900 border border-emerald-500/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-stone-400">
                    借入額：<strong className="text-white font-mono text-sm">{reformAmount} 万円</strong> （返済期間 {reformYears}年 / 金利 {reformRate}%）
                  </div>
                  <div className="text-xs text-emerald-300 mt-1">
                    ★ 抵当権設定費用（約15万〜20万円）がかからず、最短即日〜数日で審査完了します
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-stone-400">月々の返済額（概算）</div>
                  <div className="text-3xl font-black text-emerald-400 font-mono">
                    月々 {monthlyReform.toLocaleString()} <span className="text-base text-stone-300 font-bold">円</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 無担保リフォームローン金利一覧テーブル */}
            <div className="bg-stone-950 rounded-3xl border border-stone-800 overflow-hidden shadow-xl">
              <div className="p-4 sm:p-6 border-b border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-black text-white">
                    埼玉県内・主要無担保リフォームローン 金利一覧
                  </h3>
                  <p className="text-xs text-stone-400">抵当権設定不要・スピーディーな資金調達</p>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  無担保型・最高1,000万円
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-stone-900/90 text-stone-400 font-bold border-b border-stone-800">
                    <tr>
                      <th className="p-3.5">金融機関・区分</th>
                      <th className="p-3.5">商品名 / 融資形式</th>
                      <th className="p-3.5">適用金利（年率）</th>
                      <th className="p-3.5">借入限度額 / 最長期間</th>
                      <th className="p-3.5">特徴・優遇条件</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800 text-stone-300">
                    {UNSECURED_REFORM_LOANS.map((loan, idx) => (
                      <tr key={idx} className="hover:bg-stone-900/60 transition">
                        <td className="p-3.5 font-bold text-white whitespace-nowrap">
                          <div>{loan.name}</div>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 mt-1 inline-block">
                            {loan.tag}
                          </span>
                        </td>
                        <td className="p-3.5 text-stone-300 whitespace-nowrap">
                          {loan.product}
                        </td>
                        <td className="p-3.5 font-mono font-bold text-emerald-400 whitespace-nowrap">
                          {loan.rate}
                        </td>
                        <td className="p-3.5 font-mono whitespace-nowrap">
                          {loan.limit}
                        </td>
                        <td className="p-3.5 text-stone-300 max-w-xs sm:max-w-md">
                          {loan.merit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 相談CTA */}
        <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-emerald-950/80 via-teal-950/80 to-stone-950 border border-emerald-500/40 text-center">
          <h4 className="text-base sm:text-lg font-black text-white mb-2">
            「我が家は借換と無担保、どちらがお得？」専任アドバイザーと資金専門スタッフが無料診断
          </h4>
          <p className="text-xs text-stone-300 max-w-2xl mx-auto mb-4">
            現在の住宅ローン残高証明書や償還表をお持ちいただければ、借り換えによる利息削減額とリフォーム費用の合算プランを即日試算いたします。
          </p>
          <button
            type="button"
            onClick={() => onInquiryClick && onInquiryClick()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-950 transition"
          >
            <span>リフォームローン・借り換え一体型の無料診断を申し込む</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
