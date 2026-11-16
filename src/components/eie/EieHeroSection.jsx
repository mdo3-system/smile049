import React from 'react';
import { 
  Sparkles, 
  Camera, 
  ArrowRight, 
  Coins, 
  Banknote, 
  Check, 
  Home, 
  Warehouse 
} from 'lucide-react';
import EmotionalMangaViewer from '../EmotionalMangaViewer';

/**
 * EIE不動産 ヒーロー＆バリュープロポジションセクション
 * 責任: ファーストビュー、3大アクションボタン、1枚ストーリー漫画、3大比較（新築vs中古）、2大セット提案バナーの表示
 */
export default function EieHeroSection({ onOpenPlan3dModal }) {
  return (
    <section className="relative py-12 sm:py-16 bg-gradient-to-b from-emerald-50 via-white to-emerald-50/50 text-stone-900 text-center overflow-hidden border-b border-emerald-100">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-emerald-400/10 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="inline-flex flex-wrap justify-center items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/90 text-emerald-900 text-xs font-extrabold mb-5 border border-emerald-300 shadow-sm">
          <Sparkles className="w-4 h-4 text-emerald-700" />
          <span>【埼玉県西部エリア限定】鶴ヶ島・坂戸・川越・鳩山・越生・毛呂山・東松山・日高・飯能・所沢・狭山</span>
        </div>

        {/* ① 最重要タイトル：いま、中古住宅を買ってリフォームが正解！？ */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight mb-4 text-stone-900">
          いま、中古住宅を買って<br className="sm:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-600">
            リフォームが正解！？
          </span>
        </h1>

        {/* ② その下のサブタイトル：新築4,000万円で妥協しますか？【中古住宅＋リフォーム＋補助金】全部お任せ */}
        <div className="text-lg sm:text-2xl md:text-3xl font-black text-stone-900 max-w-3xl mx-auto mb-6 leading-snug">
          新築4,000万円で妥協しますか？<br />
          <span className="text-emerald-800 underline decoration-emerald-500 underline-offset-8">
            【中古住宅 ＋ リフォーム ＋ 補助金】全部お任せ
          </span>
        </div>

        <p className="text-xs sm:text-sm text-stone-700 max-w-3xl mx-auto mb-8 leading-relaxed font-medium">
          建築費高騰のいま、無理して新築建売を買う必要はありません。<br className="hidden sm:inline" />
          広い土地の中古戸建てを専任担当者が精密調査。新築以上の断熱・耐震へフルリノベし、国と県の補助金を最大受給。
          <strong className="text-emerald-900 font-extrabold bg-emerald-100/70 px-1 py-0.5 rounded mx-1">新築の3/4（約3,000万円）の総予算</strong>で、家族だけの理想の住まいをワンストップで叶えます。
        </p>

        {/* 3大アクションボタン（視認性抜群・明るいエメラルドグリーン×高コントラスト） */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mb-10">
          <button
            type="button"
            onClick={onOpenPlan3dModal}
            style={{ backgroundColor: '#059669', color: '#ffffff' }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl hover:bg-emerald-700 text-white font-black text-sm sm:text-base shadow-xl shadow-emerald-700/30 transition transform hover:-translate-y-0.5 border-2 border-emerald-400 cursor-pointer"
          >
            <Camera className="w-5 h-5 text-white" />
            <span className="text-white font-black">販売図面を撮影 ➔ 簡単ボタンで3Dリフォームパース生成</span>
            <ArrowRight className="w-5 h-5 text-white" />
          </button>

          <a
            href="#subsidies"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-900 font-extrabold text-sm shadow-md transition transform hover:-translate-y-0.5 border-2 border-emerald-400"
          >
            <Coins className="w-4 h-4 text-emerald-600" />
            <span>補助金自動診断（国・県・市町村）</span>
          </a>

          <a
            href="#mortgage"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl bg-white hover:bg-stone-50 text-stone-800 font-bold text-sm shadow-md transition border-2 border-stone-300"
          >
            <Banknote className="w-4 h-4 text-emerald-600" />
            <span>住宅ローン金利 ＆ おすすめ5選</span>
          </a>
        </div>

        {/* ③ エモーショナルマーケター目線で制作した1枚切り替え型ストーリー漫画 */}
        <EmotionalMangaViewer 
          onOpenModal={onOpenPlan3dModal} 
          defaultTab="renove"
        />

        {/* 3大比較バナー（新築注文・土地購入 vs EIE中古リノベ＋補助金） */}
        <div className="max-w-4xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
          <div className="p-6 bg-white rounded-3xl border-2 border-red-200 text-stone-800 shadow-md">
            <div className="text-xs font-bold text-red-600 mb-1 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <span>土地から買って新築する場合（埼玉平均）</span>
              </span>
              <span className="text-[10px] text-stone-500 font-mono">東京カンテイ等調査</span>
            </div>
            <div className="text-2xl font-black text-stone-900 mb-1">総額 約4,160万円</div>
            <div className="text-[11px] text-stone-800 font-mono mb-3 bg-red-50 px-2.5 py-1.5 rounded-lg border border-red-200">
              内訳：土地 1,500万 ＋ 建物 2,500万 ＋ 外構 160万
            </div>
            <ul className="text-xs space-y-2 text-stone-600 font-medium">
              <li className="flex items-start gap-1.5">
                <span className="text-red-500 font-bold shrink-0">✕</span>
                <span>大手ハウスメーカー注文住宅は5,000万円超に迫る高騰</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-red-500 font-bold shrink-0">✕</span>
                <span>月々11.5万〜13万円の高額ローンで家族の旅行や教育費を圧迫</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-red-500 font-bold shrink-0">✕</span>
                <span>新築固定資産税が毎年12万〜15万円重くのしかかり続ける</span>
              </li>
            </ul>
          </div>

          <div className="p-6 bg-gradient-to-br from-emerald-50 via-teal-50/40 to-white rounded-3xl border-2 border-emerald-500 text-stone-900 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-emerald-600 text-white text-[10px] font-black px-3.5 py-1 rounded-bl-xl shadow-md">
              EIEの圧倒的コスパ
            </div>
            <div className="text-xs font-black text-emerald-800 mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>中古戸建購入 ＋ 自由設計リノベ ＋ 補助金活用</span>
            </div>
            <div className="text-2xl font-black text-emerald-950 mb-1">
              総額 2,500万〜3,500万円
              <span className="text-xs text-emerald-700 font-bold ml-1.5">（平均 約3,000万）</span>
            </div>
            <div className="text-[11px] text-emerald-900 font-mono mb-3 bg-white px-2.5 py-1.5 rounded-lg border border-emerald-300">
              内訳：中古住宅 1,500〜2,000万 ＋ リノベ 1,000〜1,500万
            </div>
            <ul className="text-xs space-y-2 text-stone-800 font-medium">
              <li className="flex items-start gap-1.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>1,000万〜1,500万円ものリノベ費用を投入し、新築以上の無垢床・食洗機・吹抜けを贅沢に実現</span>
              </li>
              <li className="flex items-start gap-1.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>国・県の大型補助金（最大200万超）を専任担当者がフル代行申請</span>
              </li>
              <li className="flex items-start gap-1.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>建物評価額0円のため毎年の固定資産税は土地代のみ（年2〜3万円）</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 2大セット商品提案バナー（中古戸建て＋リノベ / 中古戸建て＋ガレージ） */}
        <div className="max-w-4xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
          <div className="p-6 bg-white rounded-3xl border-2 border-emerald-300 text-stone-800 shadow-md hover:border-emerald-500 transition">
            <div className="flex items-center gap-2 text-xs font-black text-emerald-800 mb-2">
              <Home className="w-4 h-4 text-emerald-600" />
              <span>セット提案 A</span>
            </div>
            <div className="text-xl font-black text-stone-900 mb-2">中古戸建て ＋ 性能向上フルリノベ</div>
            <p className="text-xs text-stone-600 leading-relaxed mb-3">
              物件探しと同時に専任担当者が耐震・断熱診断を行い、工事費用をまるごと超低金利な住宅ローンに一本化。新築以上の快適空間を実現します。
            </p>
            <button
              type="button"
              onClick={onOpenPlan3dModal}
              className="inline-flex items-center gap-2 text-xs font-black text-emerald-700 hover:text-emerald-900 transition cursor-pointer"
            >
              <span>3Dパースでリノベ空間を見てみる</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-6 bg-white rounded-3xl border-2 border-amber-300 text-stone-800 shadow-md hover:border-amber-500 transition">
            <div className="flex items-center gap-2 text-xs font-black text-amber-800 mb-2">
              <Warehouse className="w-4 h-4 text-amber-600" />
              <span>セット提案 B</span>
            </div>
            <div className="text-xl font-black text-stone-900 mb-2">中古戸建て ＋ ガレージ</div>
            <p className="text-xs text-stone-600 leading-relaxed mb-3">
              敷地が広い埼玉県西部の中古戸建てだからこそ叶う！母屋はピカピカにリノベし、庭に愛車やバイク、工房・趣味の木造ガレージを別棟建築。
            </p>
            <button
              type="button"
              onClick={onOpenPlan3dModal}
              className="inline-flex items-center gap-2 text-xs font-black text-amber-700 hover:text-amber-900 transition cursor-pointer"
            >
              <span>ガレージプランを相談してみる</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
