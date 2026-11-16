import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, ArrowRight, Check, SlidersHorizontal, Eye, ShieldCheck, Flame, BookmarkPlus, Camera } from 'lucide-react';

const RENOVE_SCENES = [
  {
    id: 'bath',
    title: '冷たい在来タイル風呂 ➔ 高断熱ユニットバス（UB）へ変換',
    tag: 'お風呂（在来 ➔ UB変換）',
    badge: '主力リフォーム事例 ①',
    beforeDesc: '冬場はヒートショックの危険がある底冷えのタイル床と深いステンレス浴槽。目地のカビ掃除が大変で、お湯もすぐに冷めてしまっていました。',
    afterDesc: 'TOTOサザナ仕様の高断熱ユニットバス（UB）へ丸ごと刷新。冷ヤッとしない「ほっカラリ床」と4時間経っても湯温が下がらない「魔法びん浴槽」、浴室暖房乾燥機で極上のバスタイムへ。',
    stats: [
      { label: '浴室構造', before: '在来工法タイル風呂', after: '高断熱ユニットバス(UB)' },
      { label: '床の冷たさ', before: '氷のように冷たいタイル', after: '素足に優しいほっカラリ床' },
      { label: '保温性能', before: '給湯後すぐに冷める', after: '魔法びん浴槽(4時間-2.5℃)' }
    ],
    beforeImage: '/assets/renovation/bath_before.jpg',
    afterImage: '/assets/renovation/bath_after_aligned.jpg',
  },
  {
    id: 'kitchen',
    title: '目地の油汚れが取れないタイル壁 ➔ 高品位キッチンボード＆深型食洗機',
    tag: 'キッチン（お手入れ激変＆食洗機）',
    badge: '主力リフォーム事例 ②',
    beforeDesc: '昭和のタイル壁は目地に油汚れが染み込み、開き扉のキャビネットは奥の物が取り出せず不便。手洗いに毎日40分取られていました。',
    afterDesc: '目地のない高品位キッチンボードでお手入れはサッとひと拭き！大容量スライド引き出し収納と、ドイツ製ミーレ/パナソニック深型食洗機で家事ストレスを完全ゼロへ。',
    stats: [
      { label: '壁面仕上げ', before: '目地が黒ずむタイル壁', after: '高品位キッチンボード(一拭き)' },
      { label: '収納形状', before: '奥が取れない開き扉', after: '大容量フルスライド引き出し' },
      { label: '食洗機', before: 'なし (手洗い40分/日)', after: '深型食洗機 (1日1回全自動)' }
    ],
    beforeImage: '/assets/renovation/kitchen_before.jpg',
    afterImage: '/assets/renovation/kitchen_after.jpg',
  },
  {
    id: 'toilet',
    title: '旧型便器＆湿気 ➔ エコカラット調湿壁 ＋ 節水タンクレストイレ',
    tag: 'トイレ（エコカラット＆節水）',
    badge: '主力リフォーム事例 ③',
    beforeDesc: '1回13Lも水を使う旧型便器。手洗いや配管が剥き出しで、狭い個室に湿気やニオイがこもりがちでした。',
    afterDesc: 'LIXILエコカラットをアクセント壁に施工し、気になるニオイと湿気を天然呼吸で徹底除去。最新節水タンクレストイレ（1回3.8L）と間接照明カウンターでホテルライクな上質空間へ。',
    stats: [
      { label: '壁面デザイン', before: '黄ばんだビニールクロス', after: 'LIXILエコカラット調湿壁' },
      { label: '洗浄水量', before: '大13L / 回 (高額水道代)', after: '大3.8L / 回 (年間約1.5万節約)' },
      { label: '手洗い空間', before: '便器タンク上の手洗い', after: '独立カウンター＋水栓' }
    ],
    beforeImage: '/assets/renovation/toilet_before.jpg',
    afterImage: '/assets/renovation/toilet_after.jpg',
  },
  {
    id: 'washroom',
    title: 'プラスチック洗面台 ➔ 三面鏡LED洗面化粧台 ＆ 内装クロス一新',
    tag: '洗面化粧台（内装トータル一新）',
    badge: '主力リフォーム事例 ④',
    beforeDesc: '黄ばんだプラスチック洗面台と1面鏡。収納が足りず小物が散乱し、湿気で剥がれた壁紙や床の黒ずみが目立っていました。',
    afterDesc: 'ワイド三面鏡LED洗面化粧台へ交換し、壁紙クロスと防カビ・防汚クッションフロアも全面リフレッシュ。すっきり片付く大容量収納と明るい清潔空間を実現。',
    stats: [
      { label: '洗面化粧台', before: 'プラスチック1面鏡洗面台', after: 'ワイド三面鏡LED洗面化粧台' },
      { label: '壁・床の内装', before: '剥がれた壁紙・黒ずみ床', after: '防カビ防汚クロス＆フロア一新' },
      { label: '収納力', before: '鏡横の露出ポケットのみ', after: 'ミラー裏収納＋引き出し' }
    ],
    beforeImage: '/assets/renovation/washroom_before_single.jpg',
    afterImage: '/assets/renovation/washroom_after_aligned.jpg',
  },
  {
    id: 'ldk',
    title: '築35年の暗い和室2間 ➔ 22帖の北欧大空間LDK＋吹抜け',
    tag: 'LDK・間取り変更・耐震補強',
    badge: '劇的リフォーム事例 ⑤',
    beforeDesc: '壁で細かく区切られた薄暗い和室と狭い台所。昼間でも照明が必要で、冬は隙間風が吹き込み家事動線も分断されていました。',
    afterDesc: '柱の位置を構造計算して耐震梁を新設し、一体的な22帖の開放的LDKへ。無垢オーク床と吹き抜け天窓から明るい光が降り注ぎます。',
    stats: [
      { label: '断熱等級', before: '無断熱(省エネ基準外)', after: '等級6相当 (HEAT20 G2)' },
      { label: 'LDK広さ', before: '和室6帖＋台所4.5帖', after: '22帖 一体大空間' },
      { label: '耐震性能', before: '旧耐震基準(倒壊リスク)', after: '上部構造評点1.5(耐震等級3相当)' }
    ],
    beforeImage: '/assets/renovation/ldk_before.jpg',
    afterImage: '/assets/renovation/ldk_after.jpg',
  },
  {
    id: 'insulation',
    title: '底冷えする単板ガラス ➔ 基礎外断熱＋床暖房＋真夏の全館冷房',
    tag: '高断熱・全館冷暖房・省エネ',
    badge: '劇的リフォーム事例 ⑥',
    beforeDesc: '冬の朝は室温7℃で結露びっしょり、夏は2階がサウナ状態で熱中症の不安。スリッパと石油ストーブが手放せませんでした。',
    afterDesc: '家中をLIXIL内窓インプラスで気密化。冬は基礎外断熱＋床暖房で素足生活、夏は小屋裏エアコン1台で家計に優しいサラサラ全館冷房を実現！',
    stats: [
      { label: '冬の早朝室温', before: '約 7℃ (極寒・結露)', after: '約 20℃ (素足で歩ける)' },
      { label: '真夏の2階環境', before: '36℃ サウナ状態', after: '小屋裏冷房で家中26℃均一' },
      { label: '補助金額', before: '0円', after: '先進的窓リノベ等で約120万受給' }
    ],
    beforeImage: '/assets/renovation/insulation_before.jpg',
    afterImage: '/assets/renovation/insulation_after.jpg',
  }
];

export default function RenoveBeforeAfterSlider({ onOpenModal }) {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const activeScene = RENOVE_SCENES[activeSceneIndex];

  // Auto transition to next scene every 10 seconds if not dragging
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isDragging) {
        setActiveSceneIndex((prev) => (prev + 1) % RENOVE_SCENES.length);
        setSliderPosition(50);
      }
    }, 10000);
    return () => clearInterval(timer);
  }, [isDragging]);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percent);
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-stone-900 via-emerald-950/40 to-stone-900 text-white relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header (商標・他社名は一切使わない) */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold mb-4 border border-emerald-500/30">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>【直感ビジュアル比較】築古住宅の劇的ビフォーアフター</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight mb-4">
            「お風呂・キッチン・トイレ・内装…ここまで変わる！」<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-lime-300">
              スライダーを左右に動かして比較してください
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
            在来浴室からユニットバス（UB）への変換、目地カビとお手入れの悩みを解決するキッチンボード＆食洗機、エコカラットを取り入れた調湿トイレなど、熟練の職人と自社電気工事士が確かな技術で生まれ変わらせます。
          </p>
        </div>

        {/* Scene Selection Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {RENOVE_SCENES.map((scene, idx) => (
            <button
              key={scene.id}
              type="button"
              onClick={() => {
                setActiveSceneIndex(idx);
                setSliderPosition(50);
              }}
              className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
                activeSceneIndex === idx
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50 scale-105 border border-emerald-400/50'
                  : 'bg-stone-850/80 text-stone-400 hover:text-white hover:bg-stone-800 border border-stone-850'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-black/30 flex items-center justify-center text-[10px]">
                {idx + 1}
              </span>
              <span>{scene.tag}</span>
            </button>
          ))}
        </div>

        {/* Interactive Comparison Slider */}
        <div className="bg-stone-900/90 rounded-3xl border border-emerald-500/30 p-4 sm:p-6 shadow-2xl backdrop-blur">
          {/* Active scene title */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-4 border-b border-stone-800">
            <div>
              <span className="text-xs font-black text-emerald-400 uppercase tracking-wider">
                {activeScene.badge}
              </span>
              <h3 className="text-lg sm:text-2xl font-black text-white mt-0.5">
                {activeScene.title}
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs text-stone-400 font-mono">
              <SlidersHorizontal className="w-4 h-4 text-emerald-400" />
              <span>左右にドラッグして比較</span>
            </div>
          </div>

          {/* Image Split Container */}
          <div
            ref={containerRef}
            style={{ height: '460px', minHeight: '360px' }}
            className="relative w-full h-[320px] sm:h-[480px] md:h-[540px] rounded-2xl overflow-hidden select-none cursor-ew-resize shadow-inner border border-stone-800 bg-stone-950"
            onMouseMove={(e) => isDragging && handleMove(e.clientX)}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onTouchMove={handleTouchMove}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={() => setIsDragging(false)}
          >
            {/* After Image (Full width background) */}
            <div className="absolute inset-0 w-full h-full">
              <img
                src={activeScene.afterImage}
                alt="After"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-emerald-600/90 backdrop-blur-md text-white font-black text-xs px-3.5 py-1.5 rounded-full shadow-lg border border-emerald-400/50 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AFTER（施工後）</span>
              </div>
            </div>

            {/* Before Image (Clipped overlay) */}
            <div
              className="absolute inset-0 h-full overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={activeScene.beforeImage}
                alt="Before"
                className="absolute inset-0 h-full object-cover max-w-none filter sepia-[0.25] contrast-[0.95]"
                style={{
                  width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
                }}
              />
              <div className="absolute top-4 left-4 bg-stone-900/90 backdrop-blur-md text-stone-300 font-bold text-xs px-3.5 py-1.5 rounded-full shadow-lg border border-stone-700 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                <span>BEFORE（工事前）</span>
              </div>
            </div>

            {/* Slider Divider Bar */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)] cursor-ew-resize pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-stone-900 shadow-2xl flex items-center justify-center font-black border-2 border-emerald-500">
                <div className="flex items-center text-xs">
                  <span>◀</span>
                  <span>▶</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description & Stats comparison cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="p-4 rounded-2xl bg-stone-950/70 border border-stone-800 text-stone-300 text-xs sm:text-sm">
              <div className="font-bold text-amber-400 mb-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span>リフォーム前（BEFOREの課題）</span>
              </div>
              <p className="text-stone-400 leading-relaxed">
                {activeScene.beforeDesc}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-stone-200 text-xs sm:text-sm">
              <div className="font-bold text-emerald-400 mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>リフォーム後（AFTERの劇的進化）</span>
              </div>
              <p className="text-emerald-100 leading-relaxed">
                {activeScene.afterDesc}
              </p>
            </div>
          </div>

          {/* Spec Comparison Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
            {activeScene.stats.map((s, i) => (
              <div key={i} className="p-3 rounded-xl bg-stone-950/50 border border-stone-800/80 text-xs">
                <div className="text-[11px] text-stone-400 font-bold mb-1.5">{s.label}</div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-stone-500 line-through truncate">{s.before}</span>
                  <ArrowRight className="w-3 h-3 text-emerald-400 shrink-0 mx-1" />
                  <span className="text-emerald-300 font-bold truncate">{s.after}</span>
                </div>
              </div>
            ))}
          </div>

          {/* いえカルテ連動・見積もり依頼CTAバー */}
          <div className="mt-6 pt-5 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 bg-stone-950/60 p-4 rounded-2xl border border-emerald-500/30">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                <BookmarkPlus className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-black text-white">
                  このリフォーム仕様を「マイいえカルテ」に保存して検討しませんか？
                </div>
                <div className="text-[11px] text-stone-400">
                  何枚でもストック可能。時期が来たら『これだ！』とワンタップで見積もり・現地調査依頼へつなげられます。
                </div>
              </div>
            </div>

            {onOpenModal && (
              <button
                type="button"
                onClick={onOpenModal}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-stone-950 font-black text-xs shadow-lg transition flex items-center justify-center gap-2 shrink-0"
              >
                <Camera className="w-4 h-4 text-stone-950" />
                <span>3Dパースを作成していえカルテに登録</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
