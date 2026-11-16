import React, { useState, useMemo } from 'react';
import { 
  Building2, 
  MapPin, 
  Search, 
  Coins, 
  ShieldAlert, 
  CheckCircle2, 
  ExternalLink, 
  Sparkles, 
  Calendar, 
  Hammer, 
  Flame, 
  Sun, 
  Home, 
  FileCheck2, 
  AlertTriangle, 
  ChevronDown, 
  ChevronUp, 
  Info,
  Layers,
  ArrowRight
} from 'lucide-react';
import { SUBSIDY_DATABASE, SUBSIDY_CATEGORIES, searchSubsidies } from '../data/subsidiesData';

export default function SubsidyFinderSection({ defaultCity = '坂戸市', onInquiryClick }) {
  const [cityName, setCityName] = useState(defaultCity);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  // シミュレーション用選択工事
  const [selectedWorks, setSelectedWorks] = useState({
    window: true,      // 先進的窓リノベ
    water_heater: true,// 給湯省エネ
    renovation: false, // 長期優良化/みらいエコ
    earthquake: false, // 耐震改修
    solar: false,      // 太陽光・蓄電池
    relocation: false  // 移住・多世代
  });

  // 検索結果
  const filteredSubsidies = useMemo(() => {
    return searchSubsidies(cityName, selectedCategory);
  }, [cityName, selectedCategory]);

  // シミュレーション計算（概算最大合計額）
  const simulationResult = useMemo(() => {
    let nationalTotal = 0;
    let localTotal = 0;
    const applicableList = [];

    filteredSubsidies.forEach(sub => {
      let isSelected = false;
      if (sub.targetCategories.includes('window') && selectedWorks.window) isSelected = true;
      if (sub.targetCategories.includes('water_heater') && selectedWorks.water_heater) isSelected = true;
      if (sub.targetCategories.includes('renovation') && selectedWorks.renovation) isSelected = true;
      if (sub.targetCategories.includes('earthquake') && selectedWorks.earthquake) isSelected = true;
      if (sub.targetCategories.includes('solar') && selectedWorks.solar) isSelected = true;
      if (sub.targetCategories.includes('relocation') && selectedWorks.relocation) isSelected = true;

      if (isSelected) {
        applicableList.push(sub);
        if (sub.level === 'national') {
          nationalTotal += sub.maxAmountValue;
        } else {
          localTotal += sub.maxAmountValue;
        }
      }
    });

    // 国補助金同士の重複制限を考慮した現実的上限（窓+給湯+みらいエコ合計で約200万、または長期優良化で210万）
    const effectiveNational = Math.min(nationalTotal, 2100000);
    const grandTotal = effectiveNational + localTotal;

    return {
      grandTotal,
      effectiveNational,
      localTotal,
      count: applicableList.length
    };
  }, [filteredSubsidies, selectedWorks]);

  const toggleExpand = (id) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const QUICK_CITIES = [
    { label: '坂戸市', pref: 'saitama' },
    { label: '鶴ヶ島市', pref: 'saitama' },
    { label: '越生町', pref: 'saitama' },
    { label: '鳩山町', pref: 'saitama' },
    { label: '川越市', pref: 'saitama' },
    { label: 'さいたま市', pref: 'saitama' },
    { label: '所沢市', pref: 'saitama' },
    { label: '飯能市', pref: 'saitama' },
    { label: '秩父市', pref: 'saitama' },
    { label: '東京都全域', pref: 'tokyo' },
    { label: '全国（国補助金のみ）', pref: 'all' }
  ];

  return (
    <section id="subsidies" className="py-16 sm:py-24 bg-gradient-to-b from-stone-900 via-stone-850 to-stone-950 text-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* 見出し */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold mb-4 border border-emerald-500/30">
            <Coins className="w-4 h-4 text-emerald-400" />
            <span>中古購入＋リノベ・耐震化の強力支援策</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight mb-4">
            市町村別 中古住宅の補助金・助成金ナビ
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300 mt-1">
              国・都・県・市町村の受給可能額を自動診断
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
            中古住宅の取得と同時に行う「窓断熱・省エネ改修・耐震補強」には、国と自治体から最大200万〜300万円を超える手厚い助成が用意されています。行政の最新公募状況・残高公告を巡回・反映しています。
          </p>
        </div>

        {/* 1. 市町村検索バー & クイック市町村ボタン */}
        <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-5 sm:p-7 shadow-2xl mb-8 backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row gap-3 items-center mb-5">
            <div className="relative flex-1 w-full">
              <MapPin className="w-5 h-5 text-emerald-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={cityName}
                onChange={(e) => setCityName(e.target.value)}
                placeholder="市町村名を入力（例：坂戸市、鶴ヶ島市、鳩山町、さいたま市、練馬区...）"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-stone-950 border border-stone-700 text-white placeholder-stone-500 text-sm focus:outline-none focus:border-emerald-500 transition shadow-inner font-bold"
              />
              {cityName && (
                <button
                  type="button"
                  onClick={() => setCityName('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-white px-2 py-1 rounded bg-stone-800"
                >
                  クリア
                </button>
              )}
            </div>
            <div className="text-xs text-emerald-400 font-bold whitespace-nowrap flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-950/60 border border-emerald-800/60">
              <Sparkles className="w-4 h-4" />
              <span>該当制度: {filteredSubsidies.length}件</span>
            </div>
          </div>

          {/* クイック選択タグ */}
          <div>
            <div className="text-xs text-stone-400 font-bold mb-2 flex items-center gap-1.5">
              <span>クイック選択:</span>
              <span className="text-[10px] text-stone-500">（クリックで瞬時に切り替わります）</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {QUICK_CITIES.map((c, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCityName(c.label === '全国（国補助金のみ）' ? '' : c.label)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-bold transition border ${
                    cityName === c.label || (!cityName && c.label.includes('全国'))
                      ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                      : 'bg-stone-950/80 text-stone-300 border-stone-800 hover:border-stone-600 hover:text-white'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* 工事カテゴリフィルター */}
          <div className="mt-5 pt-4 border-t border-stone-800/80">
            <div className="text-xs text-stone-400 font-bold mb-2.5">工事カテゴリーで絞り込み:</div>
            <div className="flex flex-wrap gap-1.5">
              {SUBSIDY_CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`text-xs px-2.5 py-1 rounded-md font-medium transition ${
                    selectedCategory === cat.id
                      ? 'bg-amber-500 text-stone-950 font-bold shadow'
                      : 'bg-stone-950/60 text-stone-400 hover:text-stone-200 border border-stone-800'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2. 受給シミュレーター（合計額試算パネル） */}
        <div className="bg-gradient-to-br from-emerald-950/80 via-stone-900 to-teal-950/80 border-2 border-emerald-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl mb-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-emerald-800/40">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 mb-1">
                <Coins className="w-4 h-4" />
                <span>{cityName || '全国'} での受給可能シミュレーション</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                組み合わせ時の最大受給目安
              </h3>
            </div>
            <div className="text-left md:text-right">
              <div className="text-xs text-stone-400 font-bold">国 ＋ 自治体 上乗せ合計</div>
              <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">
                最大 {(simulationResult.grandTotal / 10000).toLocaleString()} 万円
              </div>
              <div className="text-[10px] text-emerald-400 font-medium mt-0.5">
                （国: 最大{(simulationResult.effectiveNational / 10000).toLocaleString()}万円 ＋ 自治体独自: 最大{(simulationResult.localTotal / 10000).toLocaleString()}万円）
              </div>
            </div>
          </div>

          {/* 検討工事チェックボックス（対象補助金事業名を明記） */}
          <div className="mt-6">
            <div className="text-xs text-stone-200 font-bold mb-3 flex items-center justify-between">
              <span>▼ 検討している工事内容にチェックを入れてください（自動再計算）：</span>
              <span className="text-[11px] text-emerald-400 font-normal">※国・県・市町村の併用可否を自動判定</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { 
                  key: 'window', 
                  title: '🪟 窓・サッシ断熱（内窓インプラス等）', 
                  scheme: '【国】先進的窓リノベ2026 ＋【県】窓断熱支援金', 
                  desc: '国の交付額に県が1/2上乗せ。工事費用の約50%〜70%相当が補助' 
                },
                { 
                  key: 'water_heater', 
                  title: '♨️ 高効率給湯器（エコキュート等）', 
                  scheme: '【国】給湯省エネ2026事業', 
                  desc: '1台あたり定額8万〜最大13万円＋撤去加算' 
                },
                { 
                  key: 'renovation', 
                  title: '🔨 フルリノベ・断熱性能向上', 
                  scheme: '【国】長期優良住宅化リフォーム推進事業', 
                  desc: '評価基準適合で最大100万〜210万円（インスペクション必須）' 
                },
                { 
                  key: 'earthquake', 
                  title: '🛡️ 耐震診断・耐震補強改修', 
                  scheme: '【市町村】木造住宅耐震改修補助金', 
                  desc: '昭和56年以前・耐震評点改善で各市町村から最大50万〜100万円' 
                },
                { 
                  key: 'solar', 
                  title: '☀️ 太陽光発電・蓄電池システム', 
                  scheme: '【都・県】スマートエネルギー・再エネ設備助成', 
                  desc: '蓄電池1台あたり最大数十万円〜（自治体公募枠）' 
                },
                { 
                  key: 'relocation', 
                  title: '🏡 移住・若者子育て世帯支援', 
                  scheme: '【市町村】若者世帯定住・空き家バンク補助金', 
                  desc: '鳩山町・越生町・坂戸市等の転入・三世代同居助成' 
                }
              ].map(item => (
                <label
                  key={item.key}
                  className={`p-3.5 rounded-xl border text-xs cursor-pointer font-bold transition select-none flex flex-col justify-between ${
                    selectedWorks[item.key]
                      ? 'bg-emerald-950/70 border-emerald-400 text-emerald-100 shadow-md ring-1 ring-emerald-500/30'
                      : 'bg-stone-950/50 border-stone-800 text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <div className="flex items-start gap-2.5 mb-1.5">
                    <input
                      type="checkbox"
                      checked={selectedWorks[item.key]}
                      onChange={(e) => setSelectedWorks({ ...selectedWorks, [item.key]: e.target.checked })}
                      className="mt-0.5 rounded text-emerald-500 focus:ring-emerald-500 bg-stone-900 border-stone-700"
                    />
                    <span className="text-white font-extrabold">{item.title}</span>
                  </div>
                  <div className="pl-6 space-y-0.5">
                    <div className="text-[10px] text-emerald-300 font-bold">{item.scheme}</div>
                    <div className="text-[10px] text-stone-400 font-normal leading-tight">{item.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* 実質負担圧縮バー例（くっきり明瞭な専用ボックスに改善） */}
          <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-stone-950 border-2 border-emerald-400/80 shadow-2xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4 pb-3 border-b border-stone-800">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs font-black">
                  実例
                </span>
                <span className="text-stone-200 text-sm font-extrabold">
                  賢い組み合わせ実例（家中まるごと内窓断熱＋高効率エコキュート 総額100万円の場合）
                </span>
              </div>
              <div className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-3 py-1 rounded-full font-black">
                国の補助金最大1/2基準をフル活用！
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-center mb-4">
              <div className="bg-stone-900 p-3 rounded-xl border border-stone-800">
                <div className="text-[10px] text-stone-400 font-bold">工事総費用</div>
                <div className="text-lg font-black text-stone-200 mt-0.5">約100.0 万円</div>
                <div className="text-[9px] text-stone-500">内窓6箇所＋高効率給湯器</div>
              </div>

              <div className="bg-emerald-950/80 p-3 rounded-xl border border-emerald-500/50">
                <div className="text-[10px] text-emerald-400 font-bold">① 国補助金</div>
                <div className="text-lg font-black text-emerald-300 mt-0.5">約 42.0 万円</div>
                <div className="text-[9px] text-emerald-400/80">窓リノベ＋給湯省エネ</div>
              </div>

              <div className="bg-teal-950/80 p-3 rounded-xl border border-teal-500/50">
                <div className="text-[10px] text-teal-400 font-bold">② 自治体上乗せ支援</div>
                <div className="text-lg font-black text-teal-300 mt-0.5">約 8.0 万円</div>
                <div className="text-[9px] text-teal-400/80">県・市町村省エネ補助金</div>
              </div>

              <div className="bg-amber-950/90 p-3 rounded-xl border-2 border-amber-400 shadow-lg">
                <div className="text-[10px] text-amber-300 font-black">👉 実質自己負担額</div>
                <div className="text-2xl font-black text-amber-300 mt-0.5">約 50.0 万円</div>
                <div className="text-[10px] text-amber-200/90 font-bold">（費用の約50%を補助金で補填）</div>
              </div>
            </div>

            <div className="text-[11px] text-stone-400 bg-stone-900/60 p-3 rounded-xl border border-stone-850 leading-relaxed">
              ⚠️ <strong>補助金制度に関する重要ルール（法令・交付基準遵守）:</strong><br />
              国の「先進的窓リノベ事業」や省エネ補助金は、<strong>工事相当額の約50%（最大1/2相当・上限200万円/戸）</strong>を目安に定額算出されています。また自治体補助金を併用する場合も「国補助金との合計額が実費を超えないこと」「国補助金控除後の残額を対象経費とする」といった厳格な重複控除規程があります。当社では過大表示を排し、事前現地調査のうえで受給可能な現実的・最大の補助額を明朗にご提示します。
            </div>
          </div>
        </div>

        {/* 3. 該当する補助金一覧カード */}
        <div className="space-y-4 mb-16">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-emerald-400" />
              <span>該当する補助金・助成金制度一覧</span>
            </h3>
            <span className="text-xs text-stone-400">全 {filteredSubsidies.length} 件</span>
          </div>

          {filteredSubsidies.length === 0 ? (
            <div className="p-8 text-center bg-stone-900/50 rounded-2xl border border-stone-800 text-stone-400 text-sm">
              該当する補助金が見つかりませんでした。市町村名を「さいたま市」「坂戸市」などのように入力し直すか、カテゴリを「すべての制度」に切り替えてください。
            </div>
          ) : (
            filteredSubsidies.map(sub => {
              const isExpanded = expandedId === sub.id;

              return (
                <div
                  key={sub.id}
                  className="bg-stone-900/80 border border-stone-800 hover:border-emerald-500/50 rounded-2xl p-5 sm:p-6 transition shadow-lg"
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        {/* 自治体・行政レベルバッジ */}
                        <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                          sub.level === 'national' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40' :
                          sub.level === 'tokyo' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40' :
                          sub.level === 'saitama' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' :
                          'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        }`}>
                          {sub.governingBody}
                        </span>

                        {/* 公告ステータスバッジ */}
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                          <span>{sub.budgetStatus}</span>
                        </span>

                        {/* 最新巡回確認日 */}
                        <span className="text-[10px] text-stone-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{sub.lastCheckedDate}</span>
                        </span>

                        {/* 事前申請必須バッジ */}
                        {sub.isAdvanceApplicationRequired && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-950/80 text-red-300 border border-red-800 flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3 text-red-400" />
                            <span>契約前・着工前申請が必須</span>
                          </span>
                        )}
                      </div>

                      <h4 className="text-base sm:text-lg font-black text-white mb-1.5">
                        {sub.name}
                      </h4>
                      <p className="text-xs text-stone-300 line-clamp-2 leading-relaxed">
                        {sub.summary}
                      </p>
                    </div>

                    {/* 金額・詳細ボタン */}
                    <div className="flex items-center justify-between md:justify-end gap-4 w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 border-stone-800">
                      <div className="text-left md:text-right">
                        <div className="text-[10px] text-stone-400">補助上限額</div>
                        <div className="text-lg sm:text-xl font-black text-emerald-400 whitespace-nowrap">
                          {sub.maxAmountText}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleExpand(sub.id)}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold bg-stone-800 hover:bg-stone-700 text-stone-200 transition flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <span>{isExpanded ? '閉じる' : '詳細・工事要件'}</span>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* アコーディオン詳細展開エリア */}
                  {isExpanded && (
                    <div className="mt-5 pt-5 border-t border-stone-800 text-xs text-stone-300 space-y-4 animate-fadeIn">
                      {/* 金額内訳 */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-stone-950 p-4 rounded-xl border border-stone-800">
                        <div>
                          <div className="font-bold text-emerald-400 mb-1">💰 補助金額・基本内訳:</div>
                          <p className="text-stone-300 leading-relaxed">{sub.baseAmountText}</p>
                        </div>
                        {sub.buyerBonusText && (
                          <div>
                            <div className="font-bold text-amber-400 mb-1">⭐ 中古住宅購入者加算・特例:</div>
                            <p className="text-stone-300 leading-relaxed">{sub.buyerBonusText}</p>
                          </div>
                        )}
                      </div>

                      {/* 受給のために必要な工事内容 */}
                      <div>
                        <div className="font-bold text-white mb-2 flex items-center gap-1.5">
                          <Hammer className="w-4 h-4 text-emerald-400" />
                          <span>受給に必要な工事内容・仕様条件:</span>
                        </div>
                        <ul className="space-y-1.5 pl-1">
                          {sub.requiredWorks.map((req, rIdx) => (
                            <li key={rIdx} className="flex items-start gap-2 text-stone-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* 詳しい要件解説 */}
                      <div>
                        <div className="font-bold text-white mb-1 flex items-center gap-1.5">
                          <Info className="w-4 h-4 text-blue-400" />
                          <span>実務上のポイント・対象世帯:</span>
                        </div>
                        <p className="text-stone-300 leading-relaxed bg-stone-950/60 p-3 rounded-lg border border-stone-800/80">
                          {sub.detailedRequirements}
                        </p>
                      </div>

                      {/* 併用ルール */}
                      <div className="bg-amber-950/30 border border-amber-800/50 p-3.5 rounded-xl text-amber-200">
                        <div className="font-bold flex items-center gap-1.5 mb-1 text-amber-300">
                          <AlertTriangle className="w-4 h-4 text-amber-400" />
                          <span>併用可否のルール・注意点:</span>
                        </div>
                        <p className="text-xs leading-relaxed">
                          {sub.combinationNotes}
                        </p>
                      </div>

                      {/* 公式リンク ＆ 無料事前相談ボタン */}
                      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-2">
                        <a
                          href={sub.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-stone-400 hover:text-white flex items-center gap-1 underline transition"
                        >
                          <span>行政公式公募ページ・公告原本を確認</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            if (onInquiryClick) onInquiryClick(sub.name);
                            else alert(`「${sub.name}」の受給要件診断・事前申請代行について、専任の建築士・不動産スタッフが無料でご案内いたします。049-271-2350 までお気軽にご相談ください。`);
                          }}
                          className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-stone-950 transition flex items-center gap-1.5 shadow-md w-full sm:w-auto justify-center"
                        >
                          <span>この補助金の事前申請・物件調査を相談する</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* 4. 併用可否のルールと実務上の選定基準ガイド */}
        <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-10 mb-12">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-xl sm:text-2xl font-black text-white mb-2">
              失敗しない中古住宅補助金 5大実務ルール
            </h3>
            <p className="text-xs text-stone-400">
              せっかくの補助金を受給し損ねないために、契約前・着工前に必ず確認すべき要件
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-stone-300">
            <div className="bg-stone-950 p-5 rounded-2xl border border-stone-800">
              <div className="font-black text-emerald-400 text-sm mb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-950 border border-emerald-500 flex items-center justify-center text-xs">1</span>
                <span>同一部位・同一工事への国補助金重複は不可</span>
              </div>
              <p className="leading-relaxed text-stone-400">
                国の「長期優良住宅化リフォーム」と「住宅省エネ2026キャンペーン（先進的窓リノベ等）」は、同一箇所の工事に対して二重受給できません。<br />
                <strong>【選定基準】</strong>耐震補強を伴うフルスケルトン再生は「長期優良化（最大210万）」が有利。間取りを変えず窓・水回り改修中心なら「窓リノベ＋給湯省エネ＋みらいエコ（合計150万〜200万規模）」が迅速かつ有利です。
              </p>
            </div>

            <div className="bg-stone-950 p-5 rounded-2xl border border-stone-800">
              <div className="font-black text-emerald-400 text-sm mb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-950 border border-emerald-500 flex items-center justify-center text-xs">2</span>
                <span>国 ＋ 都道府県・市町村の上乗せは原則可能！</span>
              </div>
              <p className="leading-relaxed text-stone-400">
                東京都の「省エネ改修促進事業」や埼玉県の「窓断熱リフォーム支援事業」、各市町村の単独助成金は、自治体単独財源のため国の補助金と併給できます。自己負担額を驚異的に圧縮できるため必ず併用申請してください。
              </p>
            </div>

            <div className="bg-stone-950 p-5 rounded-2xl border border-stone-800">
              <div className="font-black text-emerald-400 text-sm mb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-950 border border-emerald-500 flex items-center justify-center text-xs">3</span>
                <span>工事請負契約前・着工前の申請が鉄則</span>
              </div>
              <p className="leading-relaxed text-stone-400">
                東京都の「子供を守る事業」や各自治体の耐震・リフォーム補助金の多くは、<strong>工事請負契約を結ぶ前、または着工前に事前相談・交付申請を終えていること</strong>が厳格な要件です。契約後に遡って申請することは一切できません。
              </p>
            </div>

            <div className="bg-stone-950 p-5 rounded-2xl border border-stone-800">
              <div className="font-black text-emerald-400 text-sm mb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-emerald-950 border border-emerald-500 flex items-center justify-center text-xs">4</span>
                <span>売買契約とリフォーム着工の期間要件</span>
              </div>
              <p className="leading-relaxed text-stone-400">
                国の長期優良化リフォーム（購入加算50万円）は<strong>売買契約後1年以内の工事着手</strong>が条件です。また自治体の移住支援金等も転入後1年以内の申請が求められるため、引渡しからリフォーム着工までの工程管理が重要です。
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-600/60 text-xs text-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500 text-stone-950 flex items-center justify-center font-black text-base shrink-0">
                ✓
              </div>
              <div>
                <strong className="text-white block text-sm">株式会社 住ま居る は国・自治体の公式登録事業者です</strong>
                <span className="text-stone-300 text-[11px]">
                  専任担当者・既存住宅状況調査技術者が、物件購入前の耐震・断熱判定から補助金の事前申請手続き・一括住宅ローンまで自社一貫代行いたします。
                </span>
              </div>
            </div>
            <a
              href="tel:049-271-2350"
              className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-black text-xs transition whitespace-nowrap shadow-md flex items-center gap-1.5"
            >
              <span>無料補助金相談 049-271-2350</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
