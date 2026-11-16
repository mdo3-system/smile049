import React from 'react';

/**
 * EIE不動産 LP専用フッターコンポーネント
 * 責任: 宅建業者免許番号・建築士事務所登録等の法定表示およびコピーライトの表示
 */
export default function EieFooter() {
  return (
    <footer className="bg-emerald-950 text-emerald-100/80 py-12 text-xs text-center border-t border-emerald-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-3">
        <div className="font-bold text-white text-sm">EIE不動産 ｜ 株式会社 住ま居る 不動産事業部</div>
        <p className="text-emerald-200/70">
          埼玉県鶴ヶ島市町屋176番地5 ｜ 宅地建物取引業者免許：埼玉県知事(3)第23725号 ｜ 建築士事務所登録：埼玉県知事 第(5)10278号
        </p>
        <div className="text-emerald-300/60">© 2026 SMILE Co., Ltd. / EIE Real Estate. All Rights Reserved.</div>
      </div>
    </footer>
  );
}
