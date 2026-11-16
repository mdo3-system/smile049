import React from 'react';
import { Check } from 'lucide-react';

/**
 * EIE不動産 妻目線（家事・収納ストレス解放）4大リノベ提案セクション
 * 責任: 4大リノベ提案（勝手口ストッカー、玄関土間、基礎断熱、ミーレ食洗機）のSVG図解・吹き出し・解説カードの表示
 */
export default function EieWifePerspectiveSection() {
  return (
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-full uppercase border border-emerald-200">
              FOR FAMILY & LIFESTYLE
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900 mt-3">
              妻側目線で考える「家事・収納ストレスからの完全解放」
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm mt-2 max-w-2xl mx-auto">
              ガレージ＝男の趣味だけではありません。さっきの30代夫婦が実践した「毎日の家事・収納ストレスをゼロにする4大リノベ」をイラスト漫画で徹底解説！
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* 特徴 1: 死んだ勝手口の敷地境界ストッカー化 */}
            <div className="bg-white rounded-3xl border-2 border-emerald-200 hover:border-emerald-400 hover:shadow-xl transition overflow-hidden flex flex-col justify-between">
              <div>
                {/* 30代夫婦漫画コマ 1 */}
                <div className="p-4 bg-emerald-50/60 border-b border-emerald-100">
                  <div className="aspect-[16/9] w-full rounded-2xl bg-white border border-emerald-200 shadow-inner overflow-hidden mb-3">
                    <svg viewBox="0 0 320 180" className="w-full h-full">
                      <rect width="320" height="180" fill="#f0fdf4" />
                      {/* 勝手口 ➔ パントリー図解 */}
                      <rect x="25" y="25" width="125" height="130" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                      <text x="87" y="45" fill="#64748b" fontSize="9" fontWeight="bold" textAnchor="middle">【Before】使わない勝手口</text>
                      <rect x="50" y="55" width="35" height="85" fill="#cbd5e1" stroke="#64748b" />
                      <text x="67" y="105" fill="#475569" fontSize="8" textAnchor="middle">冬寒い</text>
                      <text x="110" y="100" fill="#dc2626" fontSize="16">➔</text>

                      <rect x="170" y="25" width="130" height="130" rx="8" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
                      <text x="235" y="45" fill="#047857" fontSize="9.5" fontWeight="black" textAnchor="middle">【After】敷地いっぱいパントリー</text>
                      {/* 棚 */}
                      <rect x="180" y="55" width="45" height="85" fill="#dcfce7" stroke="#34d399" />
                      <line x1="180" y1="75" x2="225" y2="75" stroke="#059669" strokeWidth="1.5" />
                      <line x1="180" y1="95" x2="225" y2="95" stroke="#059669" strokeWidth="1.5" />
                      <line x1="180" y1="115" x2="225" y2="115" stroke="#059669" strokeWidth="1.5" />
                      <text x="202" y="70" fill="#065f46" fontSize="7" textAnchor="middle">食品ストック</text>
                      <text x="202" y="90" fill="#065f46" fontSize="7" textAnchor="middle">飲料ケース</text>
                      <text x="202" y="110" fill="#065f46" fontSize="7" textAnchor="middle">ゴミ箱隠し</text>
                      
                      {/* ママの笑顔 */}
                      <circle cx="265" cy="85" r="16" fill="#fed7aa" stroke="#f43f5e" strokeWidth="1.5" />
                      <path d="M 255 76 Q 265 65 275 76 Z" fill="#78350f" />
                      <circle cx="277" cy="74" r="6" fill="#78350f" />
                      <circle cx="261" cy="85" r="1.5" fill="#0f172a" />
                      <circle cx="269" cy="85" r="1.5" fill="#0f172a" />
                      <path d="M 262 92 Q 265 96 268 92" stroke="#dc2626" strokeWidth="1.2" fill="none" />
                      <rect x="235" y="112" width="75" height="28" rx="6" fill="#ec4899" />
                      <text x="272" y="125" fill="#ffffff" fontSize="7.5" fontWeight="bold" textAnchor="middle">「キッチンが常に</text>
                      <text x="272" y="135" fill="#ffffff" fontSize="7.5" fontWeight="bold" textAnchor="middle">ピカピカに片付く！」</text>
                    </svg>
                  </div>
                  
                  {/* 会話フキダシ */}
                  <div className="space-y-1.5 text-xs">
                    <div className="p-2 rounded-xl bg-rose-50 border border-rose-200 text-stone-900 flex items-start gap-1.5">
                      <span className="font-bold text-rose-700 shrink-0">ママ：</span>
                      <span>「築古の勝手口ってすきま風で寒いだけで使ってなかったの。そこを解体して敷地いっぱいまで増築したら、水や段ボールが全部すっきり隠せる大容量パントリーになったわ！」</span>
                    </div>
                    <div className="p-2 rounded-xl bg-blue-50 border border-blue-200 text-stone-900 flex items-start gap-1.5">
                      <span className="font-bold text-blue-700 shrink-0">パパ：</span>
                      <span>「ゴミ袋も外から見えないし、まとめ買いしても置き場所に困らないから最高だね！」</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-700 flex items-center justify-center text-xs font-black">1</span>
                    <h3 className="text-lg font-black text-stone-900">
                      死んだ勝手口を「敷地境界いっぱいストッカー」へ
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-3">
                    【主に行っている工事】使われていない古い勝手口サッシを撤去し、隣地境界ギリギリまで約1.5帖分のパントリー＆屋外ストッカーを拡張増築。
                  </p>
                  <ul className="text-xs text-stone-700 space-y-1">
                    <li className="flex items-center gap-1.5 text-emerald-800 font-bold">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>飲料ケース、ホットプレート、非常食の保管場所を一撃確保</span>
                    </li>
                    <li className="flex items-center gap-1.5 text-emerald-800 font-bold">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>キッチン勝手口からのすきま風と底冷えを完全に遮断</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 特徴 2: 玄関土間拡張 */}
            <div className="bg-white rounded-3xl border-2 border-emerald-200 hover:border-emerald-400 hover:shadow-xl transition overflow-hidden flex flex-col justify-between">
              <div>
                {/* 30代夫婦漫画コマ 2 */}
                <div className="p-4 bg-emerald-50/60 border-b border-emerald-100">
                  <div className="aspect-[16/9] w-full rounded-2xl bg-white border border-emerald-200 shadow-inner overflow-hidden mb-3">
                    <svg viewBox="0 0 320 180" className="w-full h-full">
                      <rect width="320" height="180" fill="#f0fdf4" />
                      {/* 玄関土間図解 */}
                      <rect x="25" y="25" width="125" height="130" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                      <text x="87" y="45" fill="#64748b" fontSize="9" fontWeight="bold" textAnchor="middle">【Before】靴であふれる玄関</text>
                      <rect x="40" y="70" width="95" height="60" fill="#f1f5f9" stroke="#94a3b8" />
                      <text x="87" y="105" fill="#ef4444" fontSize="8" textAnchor="middle">ベビーカーが入らない！</text>
                      <text x="110" y="100" fill="#dc2626" fontSize="16">➔</text>

                      <rect x="170" y="25" width="130" height="130" rx="8" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
                      <text x="235" y="45" fill="#047857" fontSize="9.5" fontWeight="black" textAnchor="middle">【After】広々シューズイン土間</text>
                      <rect x="180" y="55" width="60" height="85" fill="#ccfbf1" stroke="#0d9488" />
                      <text x="210" y="80" fill="#0f766e" fontSize="7.5" fontWeight="bold" textAnchor="middle">ベビーカー</text>
                      <text x="210" y="98" fill="#0f766e" fontSize="7.5" fontWeight="bold" textAnchor="middle">三輪車・泥靴</text>
                      <text x="210" y="116" fill="#0f766e" fontSize="7.5" fontWeight="bold" textAnchor="middle">ゴルフ・キャンプ</text>

                      {/* パパ＆男の子 */}
                      <circle cx="268" cy="80" r="15" fill="#fed7aa" stroke="#2563eb" strokeWidth="1.5" />
                      <path d="M 258 72 Q 268 62 278 72 Z" fill="#1e293b" />
                      <circle cx="264" cy="80" r="1.5" fill="#0f172a" />
                      <circle cx="272" cy="80" r="1.5" fill="#0f172a" />
                      <path d="M 265 86 Q 268 90 271 86" stroke="#2563eb" strokeWidth="1.2" fill="none" />
                      <rect x="245" y="108" width="65" height="30" rx="6" fill="#2563eb" />
                      <text x="277" y="121" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle">「泥付きギアも</text>
                      <text x="277" y="132" fill="#ffffff" fontSize="7" fontWeight="bold" textAnchor="middle">そのまま置ける！」</text>
                    </svg>
                  </div>

                  {/* 会話フキダシ */}
                  <div className="space-y-1.5 text-xs">
                    <div className="p-2 rounded-xl bg-rose-50 border border-rose-200 text-stone-900 flex items-start gap-1.5">
                      <span className="font-bold text-rose-700 shrink-0">ママ：</span>
                      <span>「雨の日や公園帰りに、泥付きのベビーカーをわざわざ畳んで家の中に入れるストレスがゼロ！玄関がいつもホテルみたいにスッキリ！」</span>
                    </div>
                    <div className="p-2 rounded-xl bg-blue-50 border border-blue-200 text-stone-900 flex items-start gap-1.5">
                      <span className="font-bold text-blue-700 shrink-0">パパ：</span>
                      <span>「僕のキャンプ用品や洗車グッズもそのまま収納できるから、休日のお出かけがすごく身軽になったよ！」</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-700 flex items-center justify-center text-xs font-black">2</span>
                    <h3 className="text-lg font-black text-stone-900">
                      ベビーカーもキャンプ用品もそのまま「玄関土間拡張」
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-3">
                    【主に行っている工事】既存の狭い玄関の壁を構造計算の上で一部開口し、隣接スペースを取り込んでシューズインクローゼット（SIC）付きの大型土間へリノベーション。
                  </p>
                  <ul className="text-xs text-stone-700 space-y-1">
                    <li className="flex items-center gap-1.5 text-emerald-800 font-bold">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>ベビーカー・三輪車・外遊び用具を畳まずそのまま格納</span>
                    </li>
                    <li className="flex items-center gap-1.5 text-emerald-800 font-bold">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>家族用動線と来客用動線を分離して、玄関の靴散乱を完全防止</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 特徴 3: 基礎外断熱＋床暖房＋内窓インプラス */}
            <div className="bg-white rounded-3xl border-2 border-emerald-300 hover:border-emerald-500 hover:shadow-xl transition overflow-hidden flex flex-col justify-between relative">
              <div className="absolute top-0 right-0 bg-emerald-600 text-white text-[10px] font-black px-3.5 py-1 rounded-bl-2xl shadow z-10">
                標準仕様
              </div>
              <div>
                {/* 30代夫婦漫画コマ 3 */}
                <div className="p-4 bg-emerald-50/60 border-b border-emerald-100">
                  <div className="aspect-[16/9] w-full rounded-2xl bg-white border border-emerald-200 shadow-inner overflow-hidden mb-3">
                    <svg viewBox="0 0 320 180" className="w-full h-full">
                      <rect width="320" height="180" fill="#fefce8" />
                      {/* 断熱＋床暖房図解 */}
                      <rect x="25" y="25" width="125" height="130" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                      <text x="87" y="45" fill="#64748b" fontSize="9" fontWeight="bold" textAnchor="middle">【Before】冬の朝は室温7℃</text>
                      <text x="87" y="75" fill="#0284c7" fontSize="18" fontWeight="black" textAnchor="middle">❄ 結露びっしょり</text>
                      <text x="87" y="105" fill="#ef4444" fontSize="8" textAnchor="middle">足元が冷え切って辛い…</text>
                      <text x="110" y="100" fill="#dc2626" fontSize="16">➔</text>

                      <rect x="170" y="25" width="130" height="130" rx="8" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
                      <text x="235" y="45" fill="#047857" fontSize="9.5" fontWeight="black" textAnchor="middle">【After】基礎断熱＋床暖＋内窓</text>
                      <rect x="180" y="55" width="110" height="85" rx="6" fill="#fef2f2" stroke="#f87171" />
                      <text x="235" y="75" fill="#dc2626" fontSize="13" fontWeight="black" textAnchor="middle">♨ 素足でポカポカ</text>
                      <text x="235" y="93" fill="#b91c1c" fontSize="8" textAnchor="middle">温水床暖房で底冷えゼロ</text>
                      <text x="235" y="112" fill="#047857" fontSize="8" fontWeight="bold" textAnchor="middle">全窓にLIXIL内窓インプラス</text>
                      <text x="235" y="128" fill="#065f46" fontSize="7.5" textAnchor="middle">「冬の朝食作りが超快適！」</text>
                    </svg>
                  </div>

                  {/* 会話フキダシ */}
                  <div className="space-y-1.5 text-xs">
                    <div className="p-2 rounded-xl bg-rose-50 border border-rose-200 text-stone-900 flex items-start gap-1.5">
                      <span className="font-bold text-rose-700 shrink-0">ママ：</span>
                      <span>「中古住宅って『冬寒い』イメージだったけど、早朝のお弁当作りもスリッパなしで素足のまま立てる！冷え性の私には夢のようです！」</span>
                    </div>
                    <div className="p-2 rounded-xl bg-blue-50 border border-blue-200 text-stone-900 flex items-start gap-1.5">
                      <span className="font-bold text-blue-700 shrink-0">パパ：</span>
                      <span>「床下に基礎外断熱を入れて、窓を全部二重窓インプラスにしたから結露もゼロ。光熱費も新築以上に安いよ！」</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 rounded-lg bg-red-500/20 text-red-700 flex items-center justify-center text-xs font-black">3</span>
                    <h3 className="text-lg font-black text-stone-900">
                      真冬の朝もスリッパなしでキッチンへ（基礎外断熱 ＋ 床暖房 ＋ 内窓インプラス）
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed mb-3">
                    【主に行っている工事】床下の基礎外周に高密度断熱材を施工し、キッチン・LDK床下に温水配管を敷設。さらに家中のすべての窓へ樹脂製二重窓（LIXILインプラス）を標準設置。
                  </p>
                  <ul className="text-xs text-stone-700 space-y-1">
                    <li className="flex items-center gap-1.5 text-emerald-800 font-bold">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>床下からの冷気流入と隙間風を根本シャットアウト</span>
                    </li>
                    <li className="flex items-center gap-1.5 text-emerald-800 font-bold">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>窓の結露掃除が一生不要＆防音性能で外の騒音も激減</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 特徴 4: ミーレ海外食洗機＆住設NET最安値保証 */}
            <div className="bg-white rounded-3xl border-2 border-emerald-300 hover:border-emerald-500 hover:shadow-xl transition overflow-hidden flex flex-col justify-between relative">
              <div className="absolute top-0 right-0 bg-teal-600 text-white text-[10px] font-black px-3.5 py-1 rounded-bl-2xl shadow z-10">
                NET最安値保証
              </div>
              <div>
                {/* 30代夫婦漫画コマ 4 */}
                <div className="p-4 bg-emerald-50/60 border-b border-emerald-100">
                  <div className="aspect-[16/9] w-full rounded-2xl bg-white border border-emerald-200 shadow-inner overflow-hidden mb-3">
                    <svg viewBox="0 0 320 180" className="w-full h-full">
                      <rect width="320" height="180" fill="#ecfeff" />
                      {/* 食洗機図解 */}
                      <rect x="25" y="25" width="125" height="130" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                      <text x="87" y="45" fill="#64748b" fontSize="9" fontWeight="bold" textAnchor="middle">【Before】手洗いに毎晩40分</text>
                      <text x="87" y="80" fill="#ea580c" fontSize="11" fontWeight="bold" textAnchor="middle">手荒れ・お鍋が入らない</text>
                      <text x="87" y="105" fill="#64748b" fontSize="8" textAnchor="middle">食後のリラックス時間が消滅</text>
                      <text x="110" y="100" fill="#dc2626" fontSize="16">➔</text>

                      <rect x="170" y="25" width="130" height="130" rx="8" fill="#ffffff" stroke="#0d9488" strokeWidth="2" />
                      <text x="235" y="45" fill="#0f766e" fontSize="9.5" fontWeight="black" textAnchor="middle">【After】ミーレ大容量食洗機</text>
                      <rect x="185" y="55" width="100" height="85" rx="6" fill="#ccfbf1" stroke="#14b8a6" />
                      <text x="235" y="75" fill="#0f766e" fontSize="12" fontWeight="black" textAnchor="middle">✨ お鍋もフライパンも</text>
                      <text x="235" y="93" fill="#047857" fontSize="8.5" fontWeight="bold" textAnchor="middle">1日1回 まとめて全自動洗浄！</text>
                      <text x="235" y="115" fill="#0284c7" fontSize="8" textAnchor="middle">★ NET最安値同額で設置保証</text>
                      <text x="235" y="130" fill="#065f46" fontSize="7.5" fontWeight="bold" textAnchor="middle">夜は家族で映画タイムに！</text>
                    </svg>
                  </div>

                  {/* 会話フキダシ */}
                  <div className="space-y-1.5 text-xs">
                    <div className="p-2 rounded-xl bg-rose-50 border border-rose-200 text-stone-900 flex items-start gap-1.5">
                      <span className="font-bold text-rose-700 shrink-0">ママ：</span>
                      <span>「フライパンもお鍋も夕食の食器も、全部まとめてポンと入れてスイッチ押すだけ！手洗いから完全に解放されて、毎晩子どもと絵本を読む時間ができました！」</span>
                    </div>
                    <div className="p-2 rounded-xl bg-blue-50 border border-blue-200 text-stone-900 flex items-start gap-1.5">
                      <span className="font-bold text-blue-700 shrink-0">パパ：</span>
                      <span>「ネットで一番安い価格の画面を見せたら、その最安値と同額でミーレを取り付けてくれたよ！中間マージンなしの自社施工だからできる神対応だね！」</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 rounded-lg bg-teal-500/20 text-teal-700 flex items-center justify-center text-xs font-black">4</span>
                    <h3 className="text-lg font-black text-stone-900">
                      ミーレ（Miele）等海外住設も対応 ＆ NET最安値での設置保証
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed mb-3">
                    【主に行っている工事】海外製60cm大型フロントオープン食洗機（Miele、Bosch）の給排水・200V専用電気配線を自社施工でビルトイン組込。お好きな住設をNET最安値と同額で設置保証。
                  </p>
                  <div className="p-2.5 rounded-xl bg-emerald-100/70 border border-emerald-300 text-xs font-bold text-emerald-950">
                    ★ タカラスタンダード、LIXIL、TOTO、クリナップ等、お好きなメーカーの機器をネット広告価格にて設置いたします。
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

  );
}
