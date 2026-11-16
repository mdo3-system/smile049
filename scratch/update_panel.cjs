const fs = require('fs');
const path = require('path');

const targetPath = path.resolve('e:/Dropbox/■住ま居る/■住ま居る共有/スマイチ/Antigravity/src/components/SaishinAdsPortalPanel.jsx');
let content = fs.readFileSync(targetPath, 'utf8');

// 1. Remove old patterns B to F
const patternStartMarker = '{/* クリエイティブ 2: パターンB';
const carouselMarker = '{/* カルーセル広告用 5枚スライドコピーセット */}';

const startIndex = content.indexOf(patternStartMarker);
const endIndex = content.indexOf(carouselMarker);

if (startIndex !== -1 && endIndex !== -1) {
  // Find preceding whitespace
  const before = content.slice(0, content.lastIndexOf('\n', startIndex) + 1);
  const after = content.slice(content.lastIndexOf('\n', endIndex) + 1);
  content = before + after;
  console.log('Successfully removed old Pattern B-F block.');
} else {
  console.error('Could not find markers for Pattern B-F:', { startIndex, endIndex });
}

// 2. Add Operation Manual Modal before closing tags
const modalJsx = `
      {/* =========================================================================
          運用マニュアル・出稿解説モーダル（担当者向けガイド）
      ========================================================================= */}
      {isManualModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bg-stone-900 border border-stone-700 w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden">
            {/* モーダルヘッダー */}
            <div className="p-6 bg-stone-950 border-b border-stone-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    Meta広告運用・出稿操作 完全マニュアル
                  </h2>
                  <p className="text-xs text-stone-400">
                    ツールの目的・意図、長文/短文の使い分け、Meta広告マネージャでの登録手順
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsManualModalOpen(false)}
                className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* モーダル本文（スクロール可能） */}
            <div className="p-6 overflow-y-auto space-y-6 text-xs sm:text-sm text-stone-300">
              {/* セクション 1: このツールの目的と意図 */}
              <div className="p-5 bg-stone-950 rounded-2xl border border-stone-800 space-y-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-xs">1</span>
                  このツールは何のためのツールか？（目的と意図）
                </h3>
                <p className="leading-relaxed text-stone-300">
                  本ツールは、鳩山町の再生モデルハウス<strong>「彩の神（2,180万円・土地72坪・Qセルズ太陽光8.0kW搭載）」</strong>への
                  <strong>「内覧予約」「現地体感会」「特製ガイドブック請求」</strong>を、Meta（Facebook/Instagram）広告を通じて最小の広告費で最大効率に獲得するための専門運用ダッシュボードです。
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                  <div className="p-3 bg-stone-900 rounded-xl border border-stone-800">
                    <strong className="text-amber-400 block mb-1">① 住宅規約審査のクリア</strong>
                    <p className="text-stone-400 text-xs">Meta住宅規約（年齢・性別の絞り込み禁止）に対応し、コピーで自然に対象外を弾いて無駄クリックを防ぎます。</p>
                  </div>
                  <div className="p-3 bg-stone-900 rounded-xl border border-stone-800">
                    <strong className="text-amber-400 block mb-1">② ワンクリック出稿</strong>
                    <p className="text-stone-400 text-xs">6大ターゲット別に計算された原稿・見出し・URLが用意され、誰でも即座にコピペして出稿できます。</p>
                  </div>
                  <div className="p-3 bg-stone-900 rounded-xl border border-stone-800">
                    <strong className="text-amber-400 block mb-1">③ 成果のリアルタイム可視化</strong>
                    <p className="text-stone-400 text-xs">資料ダウンロード数や問合せ進捗を社内共有し、最も反響の出ている原稿に広告費を集中投下できます。</p>
                  </div>
                </div>
              </div>

              {/* セクション 2: なぜ「短文」と「長文」があるのか？（使い分け） */}
              <div className="p-5 bg-stone-950 rounded-2xl border border-stone-800 space-y-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-xs">2</span>
                  広告文の長さに関する疑問（短文・長文の使い分けの真実）
                </h3>
                <div className="p-4 bg-amber-950/20 border border-amber-900/40 rounded-xl text-amber-200 text-xs leading-relaxed">
                  <strong>担当者からの声：</strong>「テキストが長すぎないか？ 誰も読まないのではないか？」<br />
                  <strong>マーケティングの結論：</strong>高額不動産（2,180万円）では<strong>「短文＝クリック集客」「長文＝本気客の選別・成約獲得」</strong>という役割の違いがあります。各カードのトグルボタンでどちらも選べるようになっています。
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 bg-stone-900 rounded-xl border border-stone-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <strong className="text-white flex items-center gap-1.5 font-bold">
                        <Zap className="w-4 h-4 text-amber-400" /> ⚡ 短文版（約150〜250文字）
                      </strong>
                      <span className="text-[11px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">クリック率（CTR）重視</span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-xs text-stone-300">
                      <li><strong>メリット:</strong> スマホ画面で「もっと見る」を押さずに要点が伝わり、気軽にタップされやすい。</li>
                      <li><strong>最適メディア:</strong> Instagramフィード、ストーリーズ、スマートフォンを素早くスクロールする層。</li>
                      <li><strong>おすすめ活用法:</strong> 広告配信初期に広く認知を取りたいとき、画像（ビジュアル）に強い自信があるとき。</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-stone-900 rounded-xl border border-stone-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <strong className="text-white flex items-center gap-1.5 font-bold">
                        <AlignLeft className="w-4 h-4 text-emerald-400" /> 📖 長文版（約500〜700文字）
                      </strong>
                      <span className="text-[11px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">成約確度（CVR）重視</span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-xs text-stone-300">
                      <li><strong>メリット:</strong> 「なぜ新築より800万安いのか」「年間8,789kWh発電の根拠」を納得した<strong>本気度の高い50〜70代だけ</strong>がLPへ遷移。</li>
                      <li><strong>アルゴリズムの恩恵:</strong> 長文を立ち止まってスクロールした閲覧履歴をMetaのAIが高く評価し、類似の優良見込み客へ優先配信。</li>
                      <li><strong>冷やかし排除:</strong> 読む気のない若年層をふるい落とし、無駄なクリック課金（広告費の浪費）を自動防止。</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* セクション 3: Meta広告マネージャへの登録・出稿 4ステップ */}
              <div className="p-5 bg-stone-950 rounded-2xl border border-stone-800 space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-xs">3</span>
                  Meta広告マネージャへの登録方法（簡単4ステップ）
                </h3>
                
                <div className="space-y-3">
                  <div className="p-3.5 bg-stone-900 rounded-xl border border-stone-800">
                    <div className="font-bold text-white text-xs mb-1">
                      STEP 1: キャンペーンの作成（※住宅カテゴリ必須）
                    </div>
                    <p className="text-stone-400 text-xs leading-relaxed">
                      Meta広告マネージャで「+ 作成」をクリック。目的は<strong>「リード（見込み客の獲得）」</strong>または<strong>「トラフィック」</strong>を選択。
                      <strong>【最重要】</strong>「特別な広告カテゴリ」で必ず<strong>「住宅 (Housing)」</strong>をオンにしてください（オンにしないと審査で即却下されます）。
                    </p>
                  </div>

                  <div className="p-3.5 bg-stone-900 rounded-xl border border-stone-800">
                    <div className="font-bold text-white text-xs mb-1">
                      STEP 2: 広告セットの設定（配信地域）
                    </div>
                    <p className="text-stone-400 text-xs leading-relaxed">
                      地域設定で「埼玉県鳩山町」を中心に「半径約40km（川越・東松山・坂戸・鶴ヶ島）」を指定。
                      二拠点生活パターンFを出稿する場合は「東京都（23区・武蔵野市）」を追加します。
                      ※住宅カテゴリのため、年齢や性別の絞り込みは行わず全世代配信のままでOKです（広告文が自然に選別します）。
                    </p>
                  </div>

                  <div className="p-3.5 bg-stone-900 rounded-xl border border-stone-800">
                    <div className="font-bold text-white text-xs mb-1">
                      STEP 3: 広告クリエイティブの設定（本ツールからコピペ）
                    </div>
                    <div className="text-stone-400 text-xs space-y-1.5 pt-1">
                      <div>・<strong>プライマリテキスト:</strong> 本ツールの対象パターンの「本文をコピー」を押し、Metaの本文欄に貼り付け。</div>
                      <div>・<strong>見出し:</strong> 本ツールの「見出し」をコピーして、Metaの見出し欄に貼り付け。</div>
                      <div>・<strong>リンク先URL:</strong> 本ツールの「URLをコピー」を押し、WebサイトURL（https://lp.smile049.jp/saishin）に貼り付け。</div>
                      <div>・<strong>メディア:</strong> 推奨クリエイティブ欄に記載された写真や動画をアップロード。</div>
                    </div>
                  </div>

                  <div className="p-3.5 bg-stone-900 rounded-xl border border-stone-800">
                    <div className="font-bold text-white text-xs mb-1">
                      STEP 4: 公開・審査
                    </div>
                    <p className="text-stone-400 text-xs leading-relaxed">
                      右下の「公開」ボタンを押すと、Metaによる自動審査（通常数時間〜最長24時間）が開始され、審査完了後に自動配信されます。
                    </p>
                  </div>
                </div>
              </div>

              {/* セクション 4: 困ったときのQ&A */}
              <div className="p-5 bg-stone-950 rounded-2xl border border-stone-800 space-y-2">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-amber-500 text-stone-950 font-black flex items-center justify-center text-xs">4</span>
                  よくある質問（FAQ）
                </h3>
                <div className="space-y-2 text-xs">
                  <div className="p-3 bg-stone-900 rounded-xl">
                    <strong className="text-stone-200 block mb-0.5">Q. どのパターンから出稿すればよいですか？</strong>
                    <span className="text-stone-400">A. まずは最も訴求がストレートな<strong>「パターンA（新築対比・短文）」</strong>と<strong>「パターンC（光熱費実質ゼロ・短文）」</strong>の2本からテスト出稿し、CTRが高い方に予算を集中させるのがおすすめです。</span>
                  </div>
                  <div className="p-3 bg-stone-900 rounded-xl">
                    <strong className="text-stone-200 block mb-0.5">Q. 広告費は1日いくらから始められますか？</strong>
                    <span className="text-stone-400">A. 1日1,000円〜1,500円（月3万〜4.5万円程度）からテスト可能です。反響を見ながら徐々に増額できます。</span>
                  </div>
                </div>
              </div>
            </div>

            {/* モーダルフッター */}
            <div className="p-4 bg-stone-950 border-t border-stone-800 flex justify-end">
              <button
                onClick={() => setIsManualModalOpen(false)}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold transition shadow"
              >
                マニュアルを閉じて作業を続ける
              </button>
            </div>
          </div>
        </div>
      )}
`;

const closingTag = '      </div>\n    </div>\n  );\n}';
// Handle possible CRLF or LF
if (content.includes('      </div>\r\n    </div>\r\n  );\r\n}')) {
  content = content.replace('      </div>\r\n    </div>\r\n  );\r\n}', modalJsx + '\r\n      </div>\r\n    </div>\r\n  );\r\n}');
  console.log('Successfully added manual modal JSX (CRLF).');
} else if (content.includes('      </div>\n    </div>\n  );\n}')) {
  content = content.replace('      </div>\n    </div>\n  );\n}', modalJsx + '\n      </div>\n    </div>\n  );\n}');
  console.log('Successfully added manual modal JSX (LF).');
} else {
  console.error('Could not find closing tags in file.');
}

fs.writeFileSync(targetPath, content, 'utf8');
console.log('Finished updating SaishinAdsPortalPanel.jsx.');
