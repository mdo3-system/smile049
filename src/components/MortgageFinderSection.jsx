/**
 * src/components/MortgageFinderSection.jsx
 * 
 * 住宅ローン金利一覧（埼玉県内地銀・ネット銀行・フラット35）
 * 毎月自動更新日表示 ＆ 借入返済シミュレーター ＆ おすすめ5選マッチングボット
 */

import React, { useState } from 'react';
import { 
  MORTGAGE_LAST_UPDATED, 
  MORTGAGE_BANKS, 
  MORTGAGE_BOT_QUESTIONS 
} from '../data/mortgageData';
import { 
  Landmark, 
  Calculator, 
  Bot, 
  CheckCircle2, 
  HelpCircle, 
  TrendingDown, 
  ShieldCheck, 
  ArrowRight, 
  RefreshCw,
  Sparkles,
  ExternalLink
} from 'lucide-react';

export default function MortgageFinderSection() {
  // シミュレーターState
  const [borrowAmount, setBorrowAmount] = useState(3000); // 万円
  const [interestRate, setInterestRate] = useState(0.85); // %
  const [repayYears, setRepayYears] = useState(35); // 年
  const [bonusRatio, setBonusRatio] = useState(0); // ボーナス併用割合 %

  // 診断ボットState
  const [botAnswers, setBotAnswers] = useState({});
  const [recommendedBanks, setRecommendedBanks] = useState(null);

  // 月々返済額計算
  const calculateMonthly = () => {
    const principal = (borrowAmount * 10000) * (1 - bonusRatio / 100);
    const monthlyRate = (interestRate / 100) / 12;
    const totalMonths = repayYears * 12;
    
    if (monthlyRate === 0) return Math.round(principal / totalMonths);
    const monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
                           (Math.pow(1 + monthlyRate, totalMonths) - 1);
    return Math.round(monthlyPayment);
  };

  // 診断ボット判定ロジック
  const handleAnswer = (questionId, option) => {
    const newAnswers = { ...botAnswers, [questionId]: option.id };
    setBotAnswers(newAnswers);

    // 全問回答済みならおすすめ5選からスコアリング判定
    if (Object.keys(newAnswers).length === MORTGAGE_BOT_QUESTIONS.length) {
      // 該当バンクのスコア集計
      const scores = {};
      MORTGAGE_BANKS.forEach(b => { scores[b.id] = 0; });

      MORTGAGE_BOT_QUESTIONS.forEach(q => {
        const selectedOptId = newAnswers[q.id];
        const opt = q.options.find(o => o.id === selectedOptId);
        if (opt && opt.bankIds) {
          opt.bankIds.forEach(id => {
            if (scores[id] !== undefined) scores[id] += 1;
          });
        }
      });

      const ranked = [...MORTGAGE_BANKS].sort((a, b) => (scores[b.id] || 0) - (scores[a.id] || 0));
      setRecommendedBanks(ranked);
    }
  };

  const resetBot = () => {
    setBotAnswers({});
    setRecommendedBanks(null);
  };

  return (
    <section id="mortgage" className="py-20 bg-emerald-950 text-emerald-50 border-t border-emerald-900 relative">
      <div id="mortgage-rates" className="absolute -top-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* 見出し */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-800/60 text-emerald-200 text-xs font-bold mb-4 border border-emerald-600/40 shadow-sm">
            <Landmark className="w-4 h-4 text-emerald-300" />
            <span>【埼玉県内・ネット銀行・フラット35】最新金利徹底比較</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight mb-4 leading-tight">
            中古＋リノベを低金利に一本化。<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-200">
              最適な住宅ローン診断 ＆ 金利ランキング
            </span>
          </h2>
          <p className="text-sm text-emerald-100/90 leading-relaxed">
            物件購入代金とフルリノベーション工事費用を、別々の高金利ローンではなく、超低金利な住宅ローンに1本化。<br />
            最新金利は<strong className="text-emerald-300 font-bold ml-1">{MORTGAGE_LAST_UPDATED}</strong>です。
          </p>
        </div>

        {/* 金融機関マッチングボット */}
        <div className="mb-16 bg-gradient-to-br from-emerald-900/90 via-teal-950/90 to-emerald-900/90 border border-emerald-600/50 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-emerald-800/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/30 border border-emerald-400/50 flex items-center justify-center text-emerald-200">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <span>AI 住宅ローン最適診断ボット</span>
                  <span className="text-[10px] bg-emerald-400 text-emerald-950 font-black px-2 py-0.5 rounded shadow">無料診断</span>
                </h3>
                <p className="text-xs text-emerald-200/80">簡単な3つの質問に答えるだけで、あなたに最も有利なおすすめ上位金融機関を自動選定します</p>
              </div>
            </div>
            {recommendedBanks && (
              <button
                type="button"
                onClick={resetBot}
                className="text-xs text-emerald-200 hover:text-white flex items-center gap-1 bg-emerald-800/70 hover:bg-emerald-700/80 px-3 py-1.5 rounded-lg border border-emerald-600/50 transition"
              >
                <RefreshCw className="w-3 h-3" />
                <span>最初からやり直す</span>
              </button>
            )}
          </div>

          {!recommendedBanks ? (
            <div className="py-6 space-y-8">
              {MORTGAGE_BOT_QUESTIONS.map((q, qIndex) => (
                <div key={q.id} className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-white">
                    <span className="w-5 h-5 rounded-full bg-emerald-500 text-emerald-950 font-black flex items-center justify-center text-xs">
                      {qIndex + 1}
                    </span>
                    <span>{q.question}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-7">
                    {q.options.map(opt => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleAnswer(q.id, opt)}
                        className={`text-left p-3.5 rounded-xl border text-xs font-bold transition flex items-center justify-between ${
                          botAnswers[q.id] === opt.id
                            ? 'bg-emerald-600 text-white border-emerald-300 shadow-md ring-2 ring-emerald-400/30'
                            : 'bg-emerald-950/70 text-emerald-100 border-emerald-700/50 hover:border-emerald-400/60 hover:bg-emerald-900/60'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {botAnswers[q.id] === opt.id && <CheckCircle2 className="w-4 h-4 shrink-0 text-white" />}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                <span>あなたの条件にピッタリ合うおすすめ金融機関 5選:</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {recommendedBanks.slice(0, 3).map((bank, idx) => (
                  <div
                    key={bank.id}
                    className={`rounded-2xl p-5 border relative flex flex-col justify-between ${
                      idx === 0 
                        ? 'bg-gradient-to-b from-emerald-900 to-emerald-950 border-emerald-400 shadow-xl ring-1 ring-emerald-400/30' 
                        : 'bg-emerald-900/60 border-emerald-700/60'
                    }`}
                  >
                    {idx === 0 && (
                      <span className="absolute -top-3 left-4 bg-emerald-400 text-emerald-950 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md">
                        ★ 最適マッチ第1位
                      </span>
                    )}
                    <div>
                      <div className="text-[10px] text-emerald-200/80 font-bold mb-1">{bank.typeName}</div>
                      <h4 className="text-lg font-black text-white mb-2">{bank.name}</h4>
                      <div className="p-3 bg-emerald-950/90 rounded-xl mb-3 border border-emerald-700/60">
                        <div className="text-[10px] text-emerald-200">変動最優遇金利</div>
                        <div className="text-xl font-black text-emerald-300">{bank.variableRate}</div>
                        <div className="text-[10px] text-emerald-100/90 mt-1">{bank.danshin}</div>
                      </div>
                      <ul className="text-[11px] text-emerald-100 space-y-1.5 mb-4">
                        {bank.features.map((f, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => alert(`【${bank.name}】のリノベ一体型住宅ローン事前審査・詳細相談を承ります。お気軽にお申し付けください。`)}
                      className="w-full py-2.5 rounded-xl font-bold text-xs bg-emerald-500 hover:bg-emerald-400 text-emerald-950 transition flex items-center justify-center gap-1 shadow-md"
                    >
                      <span>この銀行の事前審査を相談</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* 4位・5位 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-emerald-950/80 p-4 rounded-xl border border-emerald-800">
                {recommendedBanks.slice(3, 5).map((bank, idx) => (
                  <div key={bank.id} className="flex justify-between items-center p-2 rounded-lg bg-emerald-900/60 border border-emerald-700/50">
                    <div>
                      <span className="text-[10px] text-emerald-300 mr-2">第{idx + 4}位</span>
                      <strong className="text-white">{bank.name}</strong>
                      <span className="text-emerald-300 font-bold ml-2">{bank.variableRate}</span>
                    </div>
                    <span className="text-[10px] text-emerald-200">{bank.recommendTag}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 支払いシミュレーター ＆ 金利一覧テーブル */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* 左：返済額シミュレーター */}
          <div className="lg:col-span-5 bg-gradient-to-br from-emerald-900/80 to-emerald-950/90 border border-emerald-700/60 rounded-3xl p-6 sm:p-7 shadow-xl">
            <div className="flex items-center gap-2 mb-6">
              <Calculator className="w-5 h-5 text-emerald-300" />
              <h3 className="text-base font-extrabold text-white">月々返済額リアルタイム試算</h3>
            </div>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-xs font-bold text-emerald-100 mb-2">
                  <span>総借入額（物件代＋リノベ工事代）</span>
                  <span className="text-emerald-300 text-sm font-black">{borrowAmount} 万円</span>
                </div>
                <input
                  type="range"
                  min="1500"
                  max="5000"
                  step="50"
                  value={borrowAmount}
                  onChange={(e) => setBorrowAmount(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-emerald-300/80 mt-1">
                  <span>1,500万円</span>
                  <span>3,000万円（平均）</span>
                  <span>5,000万円</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-emerald-100 mb-2">
                  <span>想定適用金利</span>
                  <span className="text-emerald-300 text-sm font-black">{interestRate} ％</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="3.0"
                  step="0.05"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-emerald-300/80 mt-1">
                  <span>0.5% (ネット最安)</span>
                  <span>1.0% (地銀平均)</span>
                  <span>3.0% (全期間固定)</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-emerald-100 mb-2">
                  <span>返済期間</span>
                  <span className="text-emerald-300 text-sm font-black">{repayYears} 年返済</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[25, 30, 35].map(y => (
                    <button
                      key={y}
                      type="button"
                      onClick={() => setRepayYears(y)}
                      className={`py-2 text-xs font-bold rounded-xl border transition ${
                        repayYears === y
                          ? 'bg-emerald-500 text-emerald-950 border-emerald-300 shadow font-black'
                          : 'bg-emerald-950/70 text-emerald-100 border-emerald-700/60 hover:text-white hover:bg-emerald-800/60'
                      }`}
                    >
                      {y}年
                    </button>
                  ))}
                </div>
              </div>

              {/* 計算結果カード */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950 via-teal-950 to-emerald-900 border border-emerald-500/60 text-center shadow-lg">
                <div className="text-xs text-emerald-200 mb-1">毎月の返済目安額（ボーナス併用なし）</div>
                <div className="text-3xl sm:text-4xl font-black text-emerald-300 tracking-tight">
                  月々 {calculateMonthly().toLocaleString()} <span className="text-base text-emerald-100 font-normal">円</span>
                </div>
                <div className="text-[11px] text-emerald-200/80 mt-2">
                  ※元利均等返済方式での概算です。各銀行の審査・優遇幅により異なります。
                </div>
              </div>
            </div>
          </div>

          {/* 右：金融機関金利一覧テーブル */}
          <div className="lg:col-span-7 bg-gradient-to-br from-emerald-900/80 to-emerald-950/90 border border-emerald-700/60 rounded-3xl p-6 sm:p-7 shadow-xl overflow-x-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <span>主要5行・機関 金利一覧</span>
                <span className="text-[10px] text-emerald-300 font-normal">（{MORTGAGE_LAST_UPDATED}）</span>
              </h3>
            </div>

            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-emerald-800 text-emerald-200">
                  <th className="py-2.5 pr-2 font-bold">金融機関</th>
                  <th className="py-2.5 px-2 font-bold">変動最優遇</th>
                  <th className="py-2.5 px-2 font-bold hidden sm:table-cell">固定10年</th>
                  <th className="py-2.5 px-2 font-bold">団信保障</th>
                  <th className="py-2.5 pl-2 font-bold">特徴</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-800/60 text-emerald-50">
                {MORTGAGE_BANKS.map(bank => (
                  <tr key={bank.id} className="hover:bg-emerald-800/40 transition">
                    <td className="py-3.5 pr-2 font-bold">
                      <div className="text-white font-extrabold">{bank.name}</div>
                      <div className="text-[10px] text-emerald-300/80">{bank.typeName}</div>
                    </td>
                    <td className="py-3.5 px-2 font-black text-emerald-300 text-sm">
                      {bank.variableRate}
                    </td>
                    <td className="py-3.5 px-2 text-emerald-100 hidden sm:table-cell">
                      {bank.fixed10Rate}
                    </td>
                    <td className="py-3.5 px-2 text-[11px] text-emerald-100">
                      {bank.danshin}
                    </td>
                    <td className="py-3.5 pl-2 text-[10px] text-emerald-200">
                      {bank.recommendTag}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-4 p-3.5 rounded-xl bg-emerald-950/90 border border-emerald-700/60 text-[11px] text-emerald-100 leading-relaxed shadow-sm">
              💡 <strong className="text-emerald-300">株式会社 住ま居る の一括ローン代行:</strong><br />
              一般の不動産屋では断られがちな「中古購入代金＋リノベーション工事費」の一括審査も、専任技術者による詳細な耐震・断熱仕様書と見積書を銀行へ直接提出するため、最も有利な優遇金利を引き出すことができます。
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
