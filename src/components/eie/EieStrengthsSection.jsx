import React from 'react';

/**
 * EIE不動産 強みセクションコンポーネント
 * 責任: 専門機関(JFD)精密調査・低金利一括ローン・ワンストップ体制の3つの強みの解説
 */
export default function EieStrengthsSection() {
  return (
    <section className="py-20 bg-stone-100 border-t border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-full uppercase border border-emerald-200">
            OUR STRENGTH
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900 mt-3">
            普通の不動産仲介店には絶対に真似できない、EIEの3つの強み
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:border-emerald-300 transition">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black mb-4">
              01
            </div>
            <h3 className="text-base font-bold text-stone-900 mb-2">
              専門機関（JFD）精密調査 ＆ 専任担当者による構造・確認申請
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              一般的な不動産営業マンでは見抜けない敷地境界・法規・構造の盲点を、専門調査機関（JFD）の精密調査（測量・行政・法務局調査：約10万円）と自社の専任担当者が徹底解明。「この壁は抜けるか」「確認申請が通るか」を購入前に明確化します。
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:border-emerald-300 transition">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black mb-4">
              02
            </div>
            <h3 className="text-base font-bold text-stone-900 mb-2">
              物件代＋リノベ工事代を「低金利一括ローン」
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              通常、物件購入とリフォームは別々のローンになり金利が高くなります。EIEは武蔵野銀行・埼玉りそな・ネット銀行等と提携し、リノベ費用込みで超低金利な住宅ローンに一本化。月々の返済負担を極小化します。
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:border-emerald-300 transition">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black mb-4">
              03
            </div>
            <h3 className="text-base font-bold text-stone-900 mb-2">
              ワンストップで責任の所在が1つ
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              不動産屋とリフォーム工務店が別々だと「言った・言わない」のトラブルが多発します。EIEは物件契約から耐震設計・補助金申請・施工・アフターまで自社一貫責任で伴走します。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
