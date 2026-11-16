import React from 'react';
import { Sparkles, Camera, ArrowRight } from 'lucide-react';

/**
 * EIE不動産 セカンドコンタクト・内覧同行CTAセクション
 * 責任: チラシ/マイソク図面からの3Dパース生成および物件現地内覧同行（ファーストミーティング）の訴求・CTA
 */
export default function EieInspectionCtaSection({ onOpenPlan3dModal }) {
  return (
    <section className="py-14 bg-emerald-950 text-white border-y-2 border-emerald-700 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="p-8 sm:p-10 rounded-3xl bg-emerald-900/90 border-2 border-emerald-400 shadow-2xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950 border border-emerald-400 text-emerald-300 text-xs font-black tracking-wide">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>物件探し中の方へ｜理想の住まいを可視化するファーストミーティング</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                気になる中古物件のチラシ・図面から<br className="hidden sm:inline" />
                <span className="text-emerald-300">
                  3Dパース生成 ➔「購入＋リノベ総額見積もり」へ！
                </span>
              </h2>
              <p className="text-emerald-50 text-xs sm:text-sm leading-relaxed">
                SUUMOやチラシで見つけた気になる物件。「古いけどどんな部屋に生まれ変わる？」「総額いくらで買える？」を解決。
                図面を撮影してUPするだけで、理想の空間イメージを3D生成してカルテに保存できます。
              </p>
              <div className="p-4 rounded-2xl bg-emerald-950 border border-emerald-500/70 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-800 text-emerald-200 flex items-center justify-center shrink-0 mt-0.5 font-black text-base">
                  🤝
                </div>
                <div className="text-xs sm:text-sm text-emerald-50 leading-relaxed">
                  <strong className="text-emerald-300 font-extrabold text-sm block mb-1">
                    セカンドコンタクト ＆ 物件内覧同行（ファーストミーティング）：
                  </strong>
                  気に入った3Dパースと一緒に、希望日時（第1〜第3希望）を選択して送信するだけ。専任担当者が物件の現地内覧に同行し、構造・断熱診断とリノベ込み総額住宅ローンの資金計画をご案内します。
                </div>
              </div>
            </div>

            {/* 右側CTA */}
            <div className="w-full lg:w-auto shrink-0 flex flex-col items-center gap-3 bg-emerald-950 p-6 rounded-2xl border-2 border-emerald-400 shadow-xl">
              <button
                type="button"
                onClick={onOpenPlan3dModal}
                className="w-full sm:w-auto px-8 py-5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-black text-base sm:text-lg shadow-2xl transition transform hover:scale-105 flex items-center justify-center gap-3 border-2 border-emerald-300 text-center cursor-pointer"
              >
                <Camera className="w-6 h-6 text-emerald-950 shrink-0" />
                <span className="tracking-wide">販売図面から3Dパース＆内覧同行を依頼</span>
                <ArrowRight className="w-5 h-5 text-emerald-950 shrink-0" />
              </button>
              <div className="text-center text-xs sm:text-sm text-emerald-100 font-bold bg-emerald-900 px-4 py-2 rounded-xl border border-emerald-600 mt-1">
                ※ 他社掲載物件のマイソクチラシでも無料でご利用いただけます
              </div>
              <div className="text-[11px] text-emerald-300">
                図面のスマホ撮影・スクリーンショットもそのまま対応
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
