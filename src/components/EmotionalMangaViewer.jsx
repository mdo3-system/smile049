import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight, Camera, Check, Heart, Smile, Home, Car, Wrench, ShieldCheck } from 'lucide-react';

/**
 * 明るいグリーン基調・家族がワクワクする「1枚切り替え型ストーリー漫画」
 * テーマ:
 * 1. 【リフォーム編】「スマホでワクワク3Dパースづくり！家族みんなで楽しむリフォーム物語（3D生成➔依頼➔面談➔調査➔見積もり➔契約➔工事➔完成）」
 * 2. 【不動産×リノベ編】「いま、中古住宅を買ってリフォームが正解！？ 新築4,000万で妥協しかけた家族の逆転劇」
 * 3. 【中古戸建×ガレージ編】「中古戸建て＋ガレージ！男の夢と家族の笑顔が両立する理想の暮らし」
 */
export default function EmotionalMangaViewer({ onOpenModal, defaultTab = 'reformFun' }) {
  const [activeStory, setActiveStory] = useState(defaultTab);
  const [currentFrame, setCurrentFrame] = useState(0);

  // ストーリー 1: リフォーム事業編（子どもが巣立った50代夫婦：将来への不安からワクワク3Dパース＆高断熱リフォーム）
  const reformFunStory = [
    {
      title: "第1話：『子どもが巣立ち、静かになった我が家…冬の寒さと老後がちょっと不安』",
      tag: "将来への不安・気づき",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      sceneBg: "from-emerald-50 to-teal-50",
      dialogues: [
        { role: "wife50", name: "妻(50代)", text: "子供たちが独立して2階の部屋はずっと空いたまま…。冬のお風呂は底冷えしてヒートショックが怖いし、定年後の光熱費も心配ね。" },
        { role: "husband50", name: "夫(50代)", text: "築30年、あちこちガタがきているけど、建て替えるのは予算的にも大変だし…これからの二人の暮らし、どうしようか。" },
        { role: "narrator", name: "スマイチ", text: "子どもが巣立った後の「余った部屋と寒さの悩み」。いま、50代からの減築・断熱ワンフロアリフォームが注目されています。" },
      ],
      highlight: "「子どもが巣立った後の我が家…寒さと老後の不安を解消したい！」",
      illustrationSvg: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <defs>
            <linearGradient id="rfGrad1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f0fdf4" />
              <stop offset="100%" stopColor="#dcfce7" />
            </linearGradient>
          </defs>
          <rect width="400" height="240" fill="url(#rfGrad1)" rx="12" />
          
          {/* 夫婦のイラスト（50代・若々しくも少し不安そうな表情） */}
          <g transform="translate(45, 50)">
            {/* 夫50代 */}
            <circle cx="50" cy="50" r="30" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
            {/* 髪（短髪・品のあるグレー混じり黒） */}
            <path d="M 22 45 Q 50 15 78 45 Q 65 25 35 28 Z" fill="#475569" />
            {/* 眉・目（少し心配顔） */}
            <path d="M 36 43 Q 44 47 48 43" stroke="#334155" strokeWidth="2" fill="none" />
            <path d="M 54 43 Q 58 47 66 43" stroke="#334155" strokeWidth="2" fill="none" />
            <circle cx="42" cy="52" r="3" fill="#1e293b" />
            <circle cx="60" cy="52" r="3" fill="#1e293b" />
            {/* 口（思案顔） */}
            <path d="M 46 66 Q 51 63 56 66" stroke="#b45309" strokeWidth="2" fill="none" />
            {/* 体（落ち着いた緑ニット） */}
            <path d="M 15 110 C 20 85 80 85 85 110" fill="#047857" />
            <text x="50" y="125" fill="#065f46" fontSize="10" fontWeight="bold" textAnchor="middle">夫 (55歳)</text>

            {/* 妻50代 */}
            <circle cx="120" cy="55" r="28" fill="#fde68a" stroke="#ea580c" strokeWidth="2" />
            {/* 髪（ボブヘア） */}
            <path d="M 94 55 Q 120 20 146 55 Q 148 75 142 80 Q 138 60 135 60 Q 105 60 102 80 Z" fill="#52525b" />
            {/* 目・眉 */}
            <path d="M 108 48 Q 115 45 118 48" stroke="#334155" strokeWidth="1.8" fill="none" />
            <path d="M 124 48 Q 127 45 134 48" stroke="#334155" strokeWidth="1.8" fill="none" />
            <circle cx="113" cy="56" r="2.8" fill="#1e293b" />
            <circle cx="129" cy="56" r="2.8" fill="#1e293b" />
            {/* 口 */}
            <ellipse cx="121" cy="68" rx="4" ry="2" fill="#e11d48" />
            {/* 体（上品なカーディガン） */}
            <path d="M 90 110 C 95 88 145 88 150 110" fill="#0284c7" />
            <text x="120" y="125" fill="#0369a1" fontSize="10" fontWeight="bold" textAnchor="middle">妻 (53歳)</text>
          </g>

          {/* 悩みボード */}
          <rect x="220" y="35" width="160" height="170" rx="12" fill="#ffffff" stroke="#059669" strokeWidth="2" />
          <text x="300" y="62" fill="#065f46" fontSize="11" fontWeight="black" textAnchor="middle">🏚 子どもが巣立った我が家</text>
          <line x1="235" y1="72" x2="365" y2="72" stroke="#e2e8f0" strokeWidth="1.5" />
          
          <g transform="translate(235, 85)">
            <text x="0" y="12" fill="#dc2626" fontSize="10" fontWeight="bold">❄ 冬のお風呂が底冷え・極寒</text>
            <text x="0" y="26" fill="#64748b" fontSize="8.5">（ヒートショックの危険）</text>

            <text x="0" y="50" fill="#d97706" fontSize="10" fontWeight="bold">🚪 2階の子ども部屋が物置化</text>
            <text x="0" y="64" fill="#64748b" fontSize="8.5">（階段の上り下りが億劫に）</text>

            <text x="0" y="88" fill="#0284c7" fontSize="10" fontWeight="bold">💡 定年後の光熱費高騰が不安</text>
            <text x="0" y="102" fill="#64748b" fontSize="8.5">（すきま風で暖房が効かない）</text>
          </g>
        </svg>
      )
    },
    {
      title: "第2話：『スマホでパシャリ！3Dパース生成「えっ、ワンフロアでこんなに素敵になるの！？」』",
      tag: "ワクワク発見！",
      badgeColor: "bg-teal-100 text-teal-800 border-teal-300",
      sceneBg: "from-teal-50 to-emerald-50",
      dialogues: [
        { role: "wife50", name: "妻(50代)", text: "パパ見て！スマイチのサイトで図面を撮ったら、使わない2階をコンパクトにして1階だけで暮らせるワンフロア3Dパースができたわ！" },
        { role: "husband50", name: "夫(50代)", text: "おおっ！寒かったタイル風呂が最新の高断熱ユニットバスになってる！LDKもホテルみたいに明るくて広々だ！ボタン1つで何度も作れるのが楽しいね！" },
        { role: "narrator", name: "3DパースAI", text: "面倒な打ち合わせ前に、ご自宅で理想の生活空間を何度でも楽しくシミュレーションできます！" },
      ],
      highlight: "「スマホでポチッと！第二の人生を楽しむ理想の間取りが3Dで見えた！」",
      illustrationSvg: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <defs>
            <linearGradient id="rfGrad2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f0fdf4" />
              <stop offset="100%" stopColor="#ccfbf1" />
            </linearGradient>
          </defs>
          <rect width="400" height="240" fill="url(#rfGrad2)" rx="12" />

          {/* スマホ画面 */}
          <rect x="35" y="30" width="115" height="180" rx="14" fill="#ffffff" stroke="#059669" strokeWidth="2.5" />
          <rect x="45" y="45" width="95" height="60" rx="4" fill="#e6fffa" />
          <text x="92" y="72" fill="#047857" fontSize="10" fontWeight="bold" textAnchor="middle">📸 自宅図面を撮影</text>
          <text x="92" y="88" fill="#0d9488" fontSize="8" textAnchor="middle">「ポチッとボタン押すだけ」</text>
          <rect x="48" y="115" width="89" height="30" rx="6" fill="#059669" />
          <text x="92" y="134" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">✨ 3Dワンフロア生成</text>
          <text x="92" y="170" fill="#065f46" fontSize="8.5" fontWeight="bold" textAnchor="middle">何度でも無料お試し！</text>

          {/* 3Dパースが出現 */}
          <rect x="180" y="30" width="195" height="180" rx="12" fill="#ffffff" stroke="#10b981" strokeWidth="2.5" />
          <polygon points="195,130 275,95 355,130 275,165" fill="#a7f3d0" />
          <polygon points="275,55 355,90 355,130 275,95" fill="#34d399" />
          <polygon points="195,90 275,55 275,95 195,130" fill="#059669" />
          
          <rect x="205" y="150" width="145" height="42" rx="8" fill="#064e3b" />
          <text x="277" y="167" fill="#fef08a" fontSize="10" fontWeight="black" textAnchor="middle">✨ 高断熱UB ＆ 贅沢大空間LDK</text>
          <text x="277" y="182" fill="#ffffff" fontSize="8" textAnchor="middle">「これからの二人暮らしにピッタリ！」</text>
          
          <text x="155" y="65" fill="#f59e0b" fontSize="24">✦</text>
          <text x="360" y="35" fill="#f59e0b" fontSize="18">★</text>
        </svg>
      )
    },
    {
      title: "第3話：『高断熱UB＆広々LDKで第二の人生が快適！補助金も使えて安心の笑顔に』",
      tag: "大満足・笑顔の完成",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      sceneBg: "from-emerald-50 to-green-100",
      dialogues: [
        { role: "wife50", name: "妻(50代)", text: "リフォーム完了！お風呂は入った瞬間から足元ポカポカで、魔法びん浴槽でお湯も冷めない！お掃除も一拭きで感動！" },
        { role: "husband50", name: "夫(50代)", text: "専任担当者さんが配管から点検してくれて、国の補助金も100万円近く引いてもらえたから費用も大満足。これからの二人の時間が本当に楽しみだ！" },
        { role: "narrator", name: "スマイチ", text: "自社大工・専任技術者施工だから安心。快適な住まいで、夫婦の第二の豊かな暮らしが始まります。" },
      ],
      highlight: "「冬暖かく夏涼しいワンフロア生活！夫婦の笑顔があふれる大満足リフォーム完成！」",
      illustrationSvg: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <defs>
            <linearGradient id="rfGrad3" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ecfdf5" />
              <stop offset="100%" stopColor="#bbf7d0" />
            </linearGradient>
          </defs>
          <rect width="400" height="240" fill="url(#rfGrad3)" rx="12" />

          {/* 笑顔の夫婦 */}
          <g transform="translate(40, 45)">
            {/* 夫・満面の笑顔 */}
            <circle cx="50" cy="50" r="30" fill="#fde68a" stroke="#059669" strokeWidth="2" />
            <path d="M 22 45 Q 50 15 78 45 Q 65 25 35 28 Z" fill="#475569" />
            {/* 笑い目 ^^ */}
            <path d="M 38 48 Q 44 42 50 48" stroke="#065f46" strokeWidth="2.5" fill="none" />
            <path d="M 54 48 Q 60 42 66 48" stroke="#065f46" strokeWidth="2.5" fill="none" />
            {/* 笑顔の口 */}
            <path d="M 42 62 Q 52 75 62 62 Z" fill="#dc2626" />
            <path d="M 15 110 C 20 85 80 85 85 110" fill="#059669" />

            {/* 妻・満面の笑顔 */}
            <circle cx="125" cy="52" r="28" fill="#fde68a" stroke="#059669" strokeWidth="2" />
            <path d="M 99 52 Q 125 18 151 52 Q 153 72 147 77 Q 143 58 140 58 Q 110 58 107 77 Z" fill="#52525b" />
            {/* 笑い目 ^^ */}
            <path d="M 112 48 Q 118 42 124 48" stroke="#065f46" strokeWidth="2.5" fill="none" />
            <path d="M 128 48 Q 134 42 140 48" stroke="#065f46" strokeWidth="2.5" fill="none" />
            {/* 笑顔の口 */}
            <path d="M 116 63 Q 126 76 136 63 Z" fill="#dc2626" />
            <path d="M 95 110 C 100 88 150 88 155 110" fill="#0d9488" />
          </g>

          {/* 解決・大満足ボード */}
          <rect x="205" y="30" width="175" height="180" rx="12" fill="#ffffff" stroke="#10b981" strokeWidth="2.5" />
          <text x="292" y="58" fill="#047857" fontSize="12" fontWeight="black" textAnchor="middle">🎉 第二の人生が極上に！</text>
          
          <rect x="215" y="70" width="155" height="35" rx="6" fill="#ecfdf5" stroke="#a7f3d0" strokeWidth="1" />
          <text x="292" y="86" fill="#065f46" fontSize="9.5" fontWeight="bold" textAnchor="middle">♨ 高断熱ほっカラリ床UB</text>
          <text x="292" y="99" fill="#047857" fontSize="8" textAnchor="middle">ヒートショックの心配ゼロ！</text>

          <rect x="215" y="112" width="155" height="35" rx="6" fill="#fefce8" stroke="#fef08a" strokeWidth="1" />
          <text x="292" y="128" fill="#854d0e" fontSize="9.5" fontWeight="bold" textAnchor="middle">💰 国の補助金 最大100万円超</text>
          <text x="292" y="141" fill="#b45309" fontSize="8" textAnchor="middle">窓断熱＋給湯器で即時値引き！</text>

          <rect x="215" y="154" width="155" height="45" rx="6" fill="#059669" />
          <text x="292" y="173" fill="#ffffff" fontSize="10" fontWeight="black" textAnchor="middle">自社社員大工の丁寧施工</text>
          <text x="292" y="188" fill="#a7f3d0" fontSize="8" textAnchor="middle">安心の30年長期点検サポート</text>
        </svg>
      )
    }
  ];

  // ストーリー 2: 不動産×リノベ編（30代夫婦と子ども1人、一次取得層の爽やか逆転劇）
  const renoveStory = [
    {
      title: "第1話：『新築4,000万円…この予算じゃ妥協するしかないの？』",
      tag: "一次取得の悩み",
      badgeColor: "bg-red-100 text-red-800 border-red-300",
      sceneBg: "from-stone-50 to-slate-100",
      dialogues: [
        { role: "wife30", name: "ママ(32歳)", text: "新築建売を見に行ったけど…4,000万円超えなのに駅から遠くて庭も狭いし。一生に一度の買い物なのに妥協するしかないのかな…" },
        { role: "husband30", name: "パパ(34歳)", text: "月々12万円の住宅ローンに追われたら、子どもの教育費も家族旅行も諦めなきゃいけない。若いうちからそんな無理な生活は嫌だよ！" },
        { role: "child", name: "ぼく(5歳)", text: "パパ、お庭でプールしたい！車もいっぱい停められるお家がいいな〜！" },
      ],
      highlight: "「新築4,000万円で妥協するなんて絶対嫌！家族の理想の暮らしを諦めたくない！」",
      illustrationSvg: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <defs>
            <linearGradient id="rnGrad1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
          </defs>
          <rect width="400" height="240" fill="url(#rnGrad1)" rx="12" />
          
          {/* 30代爽やか夫婦＆男の子 */}
          <g transform="translate(35, 45)">
            {/* パパ（30代・若々しいシャツ姿） */}
            <circle cx="45" cy="45" r="26" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
            {/* 爽やかな黒髪ショート */}
            <path d="M 22 40 Q 45 15 68 40 Q 60 22 30 25 Z" fill="#1e293b" />
            <path d="M 33 40 Q 40 43 44 40" stroke="#334155" strokeWidth="1.8" fill="none" />
            <path d="M 48 40 Q 52 43 59 40" stroke="#334155" strokeWidth="1.8" fill="none" />
            <circle cx="38" cy="47" r="2.8" fill="#0f172a" />
            <circle cx="53" cy="47" r="2.8" fill="#0f172a" />
            <path d="M 41 58 Q 46 55 51 58" stroke="#b45309" strokeWidth="1.8" fill="none" />
            <path d="M 18 100 C 22 75 72 75 76 100" fill="#2563eb" />
            <text x="45" y="115" fill="#1e40af" fontSize="9.5" fontWeight="bold" textAnchor="middle">パパ (34歳)</text>

            {/* ママ（30代・明るく爽やかなポニーテール） */}
            <circle cx="110" cy="48" r="25" fill="#fed7aa" stroke="#f43f5e" strokeWidth="2" />
            {/* 髪 */}
            <path d="M 87 48 Q 110 20 133 48 Q 135 65 130 70 Q 126 52 124 52 Q 98 52 95 70 Z" fill="#78350f" />
            <circle cx="132" cy="40" r="10" fill="#78350f" /> {/* ポニーテール */}
            <path d="M 99 43 Q 105 40 108 43" stroke="#334155" strokeWidth="1.6" fill="none" />
            <path d="M 114 43 Q 117 40 123 43" stroke="#334155" strokeWidth="1.6" fill="none" />
            <circle cx="103" cy="49" r="2.5" fill="#0f172a" />
            <circle cx="118" cy="49" r="2.5" fill="#0f172a" />
            <path d="M 106 60 Q 111 57 116 60" stroke="#be123c" strokeWidth="1.8" fill="none" />
            <path d="M 85 100 C 90 78 132 78 137 100" fill="#ec4899" />
            <text x="110" y="115" fill="#be185d" fontSize="9.5" fontWeight="bold" textAnchor="middle">ママ (32歳)</text>

            {/* 男の子（5歳） */}
            <circle cx="78" cy="115" r="18" fill="#fde68a" stroke="#d97706" strokeWidth="1.5" />
            <path d="M 62 110 Q 78 92 94 110 Z" fill="#0f172a" />
            <circle cx="73" cy="116" r="2" fill="#0f172a" />
            <circle cx="83" cy="116" r="2" fill="#0f172a" />
            <path d="M 74 124 Q 78 128 82 124" stroke="#d97706" strokeWidth="1.5" fill="none" />
            <path d="M 63 155 C 66 138 90 138 93 155" fill="#eab308" />
            <text x="78" y="167" fill="#854d0e" fontSize="8" fontWeight="bold" textAnchor="middle">長男 (5歳)</text>
          </g>

          {/* 新築建売の壁 */}
          <rect x="220" y="35" width="160" height="170" rx="12" fill="#ffffff" stroke="#ef4444" strokeWidth="2" />
          <text x="300" y="60" fill="#dc2626" fontSize="11" fontWeight="black" textAnchor="middle">⚠️ 新築建売 4,160万円</text>
          <line x1="235" y1="70" x2="365" y2="70" stroke="#fee2e2" strokeWidth="1.5" />

          <g transform="translate(235, 82)">
            <text x="0" y="14" fill="#ef4444" fontSize="11" fontWeight="bold">月々返済 約 12.8 万円</text>
            <text x="0" y="28" fill="#64748b" fontSize="8.5">（35年間 家計を極限まで圧迫）</text>

            <text x="0" y="52" fill="#78716c" fontSize="9.5" fontWeight="bold">✕ 庭が狭く駐車場は1台のみ</text>
            <text x="0" y="74" fill="#78716c" fontSize="9.5" fontWeight="bold">✕ 画一的な建材でワクワク感ゼロ</text>
            <text x="0" y="96" fill="#dc2626" fontSize="9.5" fontWeight="bold">✕ 固定資産税 年15万円〜高額</text>
          </g>
        </svg>
      )
    },
    {
      title: "第2話：『中古戸建て＋リノベを3Dパースで発見！「広い庭と北欧風LDKが目の前に！」』",
      tag: "軽快な大発見！",
      badgeColor: "bg-teal-100 text-teal-800 border-teal-300",
      sceneBg: "from-teal-50 to-emerald-50",
      dialogues: [
        { role: "husband30", name: "パパ(34歳)", text: "ねえ見て！スマイチで中古戸建てのチラシ図面を撮影したら…うわっ！ボタン1つで22帖の北欧風大空間LDKになった！" },
        { role: "wife30", name: "ママ(32歳)", text: "すごーい！アイランドキッチンにミーレ食洗機、憧れのパントリーまで！敷地も60坪あるから車3台停めても庭でBBQができる！" },
        { role: "child", name: "ぼく(5歳)", text: "わーい！ぼくの部屋もあるし、お庭でワンちゃんも飼えるね！" },
      ],
      highlight: "「販売図面を撮るだけ！3Dパースで中古住宅が理想の邸宅へ一瞬で変身！」",
      illustrationSvg: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <defs>
            <linearGradient id="rnGrad2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ecfdf5" />
              <stop offset="100%" stopColor="#ccfbf1" />
            </linearGradient>
          </defs>
          <rect width="400" height="240" fill="url(#rnGrad2)" rx="12" />

          {/* スマホ画面 */}
          <rect x="35" y="30" width="115" height="180" rx="14" fill="#ffffff" stroke="#0d9488" strokeWidth="2.5" />
          <rect x="45" y="45" width="95" height="60" rx="4" fill="#f0fdfa" />
          <text x="92" y="70" fill="#0f766e" fontSize="9.5" fontWeight="bold" textAnchor="middle">📄 中古戸建てチラシ</text>
          <text x="92" y="85" fill="#14b8a6" fontSize="8" textAnchor="middle">土地60坪 1,600万円</text>
          <rect x="48" y="115" width="89" height="30" rx="6" fill="#0d9488" />
          <text x="92" y="134" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle">✨ 3Dパース生成</text>
          <text x="92" y="170" fill="#0f766e" fontSize="8" fontWeight="bold" textAnchor="middle">家族でワクワク大興奮！</text>

          {/* 3Dパース完成 */}
          <rect x="180" y="30" width="195" height="180" rx="12" fill="#ffffff" stroke="#059669" strokeWidth="2.5" />
          <polygon points="195,130 275,95 355,130 275,165" fill="#6ee7b7" />
          <polygon points="275,55 355,90 355,130 275,95" fill="#10b981" />
          <polygon points="195,90 275,55 275,95 195,130" fill="#047857" />

          <rect x="200" y="150" width="155" height="42" rx="8" fill="#065f46" />
          <text x="277" y="167" fill="#fef08a" fontSize="10" fontWeight="black" textAnchor="middle">✨ 22帖LDK ＆ 庭付き ＆ 駐車3台</text>
          <text x="277" y="182" fill="#a7f3d0" fontSize="8" textAnchor="middle">新築を遥かに超える贅沢空間！</text>

          <text x="155" y="65" fill="#f59e0b" fontSize="24">✦</text>
          <text x="360" y="35" fill="#f59e0b" fontSize="18">★</text>
        </svg>
      )
    },
    {
      title: "第3話：『新築以上の性能で3,000万円以下！家族の笑顔と将来のゆとりを手に入れた！』",
      tag: "大逆転・最高の決断",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      sceneBg: "from-emerald-50 to-green-100",
      dialogues: [
        { role: "planner", name: "専任担当者", text: "『柱・基礎を精密調査し耐震等級3相当へ補強、断熱もHEAT20 G2基準へ向上。国の大型補助金も適用して総額2,800万円台です！』" },
        { role: "husband30", name: "パパ(34歳)", text: "『新築より1,300万円も安くて、月々返済は7.9万円！浮いたお金で家族旅行も教育資金もバッチリ蓄えられる！』" },
        { role: "wife30", name: "ママ(32歳)", text: "『自然素材の無垢床も食洗機も全部叶って、妥協した新築を買わなくて本当に大正解でした！』" },
      ],
      highlight: "「妥協した新築に4,000万円払わなくて本当によかった！家族みんなの夢が叶った！」",
      illustrationSvg: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <defs>
            <linearGradient id="rnGrad3" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ecfdf5" />
              <stop offset="100%" stopColor="#bbf7d0" />
            </linearGradient>
          </defs>
          <rect width="400" height="240" fill="url(#rnGrad3)" rx="12" />

          {/* 爽やかな30代家族の歓喜 */}
          <g transform="translate(30, 40)">
            {/* パパ・笑顔 */}
            <circle cx="45" cy="45" r="26" fill="#fed7aa" stroke="#059669" strokeWidth="2" />
            <path d="M 22 40 Q 45 15 68 40 Q 60 22 30 25 Z" fill="#1e293b" />
            <path d="M 33 43 Q 40 37 47 43" stroke="#065f46" strokeWidth="2" fill="none" />
            <path d="M 48 43 Q 55 37 62 43" stroke="#065f46" strokeWidth="2" fill="none" />
            <path d="M 38 56 Q 47 68 56 56 Z" fill="#dc2626" />
            <path d="M 18 100 C 22 75 72 75 76 100" fill="#2563eb" />

            {/* ママ・笑顔 */}
            <circle cx="110" cy="48" r="25" fill="#fed7aa" stroke="#059669" strokeWidth="2" />
            <path d="M 87 48 Q 110 20 133 48 Q 135 65 130 70 Q 126 52 124 52 Q 98 52 95 70 Z" fill="#78350f" />
            <circle cx="132" cy="40" r="10" fill="#78350f" />
            <path d="M 99 44 Q 105 38 111 44" stroke="#065f46" strokeWidth="2" fill="none" />
            <path d="M 114 44 Q 120 38 126 44" stroke="#065f46" strokeWidth="2" fill="none" />
            <path d="M 104 58 Q 112 69 120 58 Z" fill="#dc2626" />
            <path d="M 85 100 C 90 78 132 78 137 100" fill="#ec4899" />

            {/* 男の子・両手あげて大喜び */}
            <circle cx="78" cy="115" r="18" fill="#fde68a" stroke="#059669" strokeWidth="1.5" />
            <path d="M 62 110 Q 78 92 94 110 Z" fill="#0f172a" />
            <path d="M 70 114 Q 74 110 78 114" stroke="#065f46" strokeWidth="1.5" fill="none" />
            <path d="M 80 114 Q 84 110 88 114" stroke="#065f46" strokeWidth="1.5" fill="none" />
            <path d="M 74 122 Q 79 128 84 122 Z" fill="#dc2626" />
            <path d="M 63 155 C 66 138 90 138 93 155" fill="#eab308" />
          </g>

          {/* 比較逆転ボード */}
          <rect x="200" y="30" width="180" height="180" rx="12" fill="#ffffff" stroke="#10b981" strokeWidth="2.5" />
          <text x="290" y="55" fill="#047857" fontSize="12" fontWeight="black" textAnchor="middle">🎉 スマイチ中古＋リノベで大勝利！</text>
          
          <rect x="210" y="68" width="160" height="38" rx="6" fill="#fef2f2" stroke="#fecaca" strokeWidth="1" />
          <text x="290" y="83" fill="#991b1b" fontSize="8.5" textAnchor="middle">新築建売を買った場合</text>
          <text x="290" y="98" fill="#dc2626" fontSize="12" fontWeight="black" textAnchor="middle">4,160万円（月々12.8万）</text>

          <rect x="210" y="112" width="160" height="48" rx="6" fill="#ecfdf5" stroke="#34d399" strokeWidth="1.5" />
          <text x="290" y="128" fill="#065f46" fontSize="9" fontWeight="bold" textAnchor="middle">★ スマイチ中古＋フルリノベ</text>
          <text x="290" y="146" fill="#047857" fontSize="15" fontWeight="black" textAnchor="middle">約 2,800万円（月々7.9万）</text>

          <rect x="210" y="166" width="160" height="32" rx="6" fill="#059669" />
          <text x="290" y="186" fill="#fef08a" fontSize="10.5" fontWeight="black" textAnchor="middle">差額 1,360万円の家計ゆとり！</text>
        </svg>
      )
    }
  ];

  // ストーリー 3: ガレージ編
  const garageStory = [
    {
      title: "第1話：『男の夢のガレージ…でも家族の理解が得られない？』",
      tag: "趣味と家計の葛藤",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-300",
      dialogues: [
        { role: "husband", name: "パパ", text: "いつかバイクや車をいじる木造ガレージを持ちたい…でも新築でガレージハウスを建てると5,000万円超えでとても無理…" },
        { role: "wife", name: "ママ", text: "趣味もいいけど、子供の部屋やキレイなキッチンが最優先でしょ！ガレージなんて贅沢すぎるわ。" },
      ],
      highlight: "「家族を犠牲にせず、憧れのガレージを手に入れる方法はないのか…？」",
      illustrationSvg: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <rect width="400" height="240" fill="#fffbeb" rx="12" />
          <rect x="220" y="45" width="140" height="155" rx="10" fill="#ffffff" stroke="#f59e0b" strokeWidth="2" />
          <text x="290" y="75" fill="#b45309" fontSize="11" fontWeight="bold" textAnchor="middle">新築ガレージハウス</text>
          <text x="290" y="105" fill="#ef4444" fontSize="16" fontWeight="bold" textAnchor="middle">5,000 万円超</text>
          <text x="290" y="130" fill="#78716c" fontSize="9" textAnchor="middle">月々 15.5 万円…</text>
        </svg>
      )
    },
    {
      title: "第2話：『敷地の広い中古戸建て ＋ スマイチ木造ガレージで奇跡の解決！』",
      tag: "感動の解決策",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      dialogues: [
        { role: "planner", name: "専任担当者", text: "『埼玉西部の土地が60坪〜80坪ある中古戸建てなら、広い庭に木造ガレージを建てても総額3,000万円以内に収まりますよ！』" },
        { role: "wife", name: "ママ", text: "『えっ！母屋はピカピカにリノベして食洗機もお風呂も新品で、パパのガレージも別棟で建てられるの！？』" },
        { role: "husband", name: "パパ", text: "『しかも総予算は新築建売より安い！ガレージでBBQもできるし、雨の日の子供の遊び場にもなる！』" },
      ],
      highlight: "「中古戸建て＋ガレージなら、ママの美邸とパパの夢が両立できる！」",
      illustrationSvg: (
        <svg viewBox="0 0 400 240" className="w-full h-full">
          <rect width="400" height="240" fill="#ecfdf5" rx="12" />
          <rect x="40" y="70" width="150" height="120" rx="6" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
          <text x="115" y="105" fill="#047857" fontSize="11" fontWeight="bold" textAnchor="middle">🏡 フルリノベ母屋</text>
          <text x="115" y="125" fill="#059669" fontSize="8" textAnchor="middle">水回り新品＋高断熱仕様</text>

          <rect x="220" y="85" width="140" height="105" rx="6" fill="#ffffff" stroke="#f59e0b" strokeWidth="2" />
          <text x="290" y="115" fill="#b45309" fontSize="11" fontWeight="bold" textAnchor="middle">🏎️ スマイチ木造ガレージ</text>
          <text x="290" y="135" fill="#d97706" fontSize="8" textAnchor="middle">愛車・DIY・子供の遊び場</text>
        </svg>
      )
    }
  ];

  let currentStoryList = reformFunStory;
  if (activeStory === 'renove') currentStoryList = renoveStory;
  if (activeStory === 'garage') currentStoryList = garageStory;

  const frame = currentStoryList[currentFrame] || currentStoryList[0];

  const handleNext = () => {
    if (currentFrame < currentStoryList.length - 1) {
      setCurrentFrame(currentFrame + 1);
    } else {
      setCurrentFrame(0);
    }
  };

  const handlePrev = () => {
    if (currentFrame > 0) {
      setCurrentFrame(currentFrame - 1);
    } else {
      setCurrentFrame(currentStoryList.length - 1);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-8">
      {/* タブ切り替え（明るいグリーン基調） */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-black text-emerald-800 tracking-wider uppercase">
            30秒でわかる！ワクワク体験ストーリー漫画
          </span>
        </div>

        <div className="inline-flex rounded-2xl p-1 bg-white border-2 border-emerald-300 shadow-sm">
          <button
            type="button"
            onClick={() => { setActiveStory('reformFun'); setCurrentFrame(0); }}
            style={activeStory === 'reformFun' ? { backgroundColor: '#059669', color: '#ffffff' } : { color: '#065f46' }}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 cursor-pointer ${
              activeStory === 'reformFun'
                ? 'shadow-md'
                : 'hover:bg-emerald-50'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>【リフォーム編】3Dパースでワクワク体験</span>
          </button>
          <button
            type="button"
            onClick={() => { setActiveStory('renove'); setCurrentFrame(0); }}
            style={activeStory === 'renove' ? { backgroundColor: '#059669', color: '#ffffff' } : { color: '#065f46' }}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 cursor-pointer ${
              activeStory === 'renove'
                ? 'shadow-md'
                : 'hover:bg-emerald-50'
            }`}
          >
            <Home className="w-3.5 h-3.5" />
            <span>【不動産編】中古＋リノベ逆転劇</span>
          </button>
          <button
            type="button"
            onClick={() => { setActiveStory('garage'); setCurrentFrame(0); }}
            style={activeStory === 'garage' ? { backgroundColor: '#d97706', color: '#ffffff' } : { color: '#92400e' }}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 cursor-pointer ${
              activeStory === 'garage'
                ? 'shadow-md'
                : 'hover:bg-amber-50'
            }`}
          >
            <Car className="w-3.5 h-3.5" />
            <span>【ガレージ編】趣味と家族</span>
          </button>
        </div>
      </div>

      {/* メイン漫画フレームカード（明るいグリーン基調・高コントラスト白背景仕様） */}
      <div className="relative rounded-3xl bg-white border-2 border-emerald-400 shadow-xl overflow-hidden">
        {/* フレーム上部ヘッダー */}
        <div className="px-5 py-3.5 bg-emerald-50/80 border-b border-emerald-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className={`px-2.5 py-1 rounded-full text-[11px] font-black border ${frame.badgeColor}`}>
              {frame.tag}
            </span>
            <h3 className="text-sm sm:text-base font-black text-stone-900">
              {frame.title}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-stone-500 font-mono font-bold">
            <span className="text-emerald-700">{currentFrame + 1}</span>
            <span>/</span>
            <span>{currentStoryList.length}</span>
          </div>
        </div>

        {/* コマ本文エリア（イラスト＋エモーショナルセリフ） */}
        <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-white">
          {/* 左側：SVGイラストレーション */}
          <div className="md:col-span-6 rounded-2xl overflow-hidden border border-emerald-200 bg-emerald-50/30 aspect-[5/3] shadow-inner flex items-center justify-center">
            {frame.illustrationSvg}
          </div>

          {/* 右側：心に刺さる会話・セリフフキダシ */}
          <div className="md:col-span-6 space-y-3">
            <div className="text-xs font-black text-emerald-800 bg-emerald-100/70 px-3.5 py-2 rounded-xl border border-emerald-300">
              💡 {frame.highlight}
            </div>

            <div className="space-y-2.5">
              {frame.dialogues.map((d, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-2xl text-xs sm:text-sm leading-relaxed border ${
                    d.role === 'wife' || d.role === 'wife50' || d.role === 'wife30'
                      ? 'bg-rose-50 border-rose-200 text-stone-900'
                      : d.role === 'husband' || d.role === 'husband50' || d.role === 'husband30'
                      ? 'bg-blue-50 border-blue-200 text-stone-900'
                      : d.role === 'child'
                      ? 'bg-amber-50 border-amber-200 text-stone-900'
                      : d.role === 'planner'
                      ? 'bg-emerald-50 border-emerald-300 text-stone-900 font-medium'
                      : 'bg-emerald-950/5 border-emerald-200 text-stone-800'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1 font-black text-[11px] text-stone-900">
                    <span className="w-2 h-2 rounded-full bg-emerald-600" />
                    <span>{d.name}：</span>
                  </div>
                  <div>{d.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 下部ナビゲーションバー（前後切り替え ＆ CTA直行） */}
        <div className="px-5 py-4 bg-emerald-50/70 border-t border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* ステップインジケータードット */}
          <div className="flex items-center gap-2">
            {currentStoryList.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentFrame(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === currentFrame ? 'w-8 bg-emerald-600' : 'w-2.5 bg-stone-300 hover:bg-stone-400'
                }`}
                title={`第${idx + 1}話を表示`}
              />
            ))}
          </div>

          {/* 前へ・次へボタン */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="px-4 py-2 rounded-xl bg-white hover:bg-stone-100 text-stone-700 text-xs font-bold border border-stone-300 flex items-center gap-1.5 shadow-sm"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>前のシーン</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md flex items-center gap-1.5"
            >
              <span>次のシーン</span>
              <ChevronRight className="w-4 h-4 text-white" />
            </button>

            {/* このストーリーのまま3Dパースへ直行するCTAボタン */}
            {onOpenModal && (
              <button
                type="button"
                onClick={onOpenModal}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-black shadow-lg shadow-emerald-600/30 flex items-center gap-2 border border-emerald-400"
              >
                <Camera className="w-4 h-4 text-white" />
                <span>図面をUPして3Dパース体験</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
