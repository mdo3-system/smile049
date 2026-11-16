import React from 'react';
import { Camera, Coins, Banknote, Phone, ArrowRight } from 'lucide-react';

/**
 * EIE不動産 LP専用ヘッダーコンポーネント
 * 責任: ナビゲーションバーおよび主要CTAリンクの表示
 */
export default function EieHeader({ onNavigate, onOpenPlan3dModal }) {
  return (
    <header 
      style={{ backgroundColor: 'rgba(6, 78, 59, 0.98)' }}
      className="sticky top-0 z-50 backdrop-blur border-b border-emerald-700/60 text-white shadow-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center font-black text-white text-sm shadow-md">
            E
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold tracking-wider text-base md:text-lg text-white">EIE不動産</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-800/80 text-emerald-100 border border-emerald-400 font-bold">
                中古戸建購入＋高断熱リノベ専門店
              </span>
            </div>
            <p className="text-[10px] text-emerald-100/90 hidden sm:block">専門調査機関(JFD)×専任担当者のワンストップ仲介 / 埼玉県西部・多摩地域</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenPlan3dModal}
            className="flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-lg bg-white text-emerald-900 hover:bg-emerald-50 font-black shadow-md transition border border-emerald-200 cursor-pointer"
          >
            <Camera className="w-3.5 h-3.5 text-emerald-700" />
            <span>図面3DパースAI</span>
          </button>
          <a
            href="#subsidies"
            className="hidden sm:flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-emerald-800/80 text-emerald-100 border border-emerald-500/60 hover:bg-emerald-700 hover:text-white transition font-bold"
          >
            <Coins className="w-3.5 h-3.5 text-emerald-300" />
            <span>補助金ナビ</span>
          </a>
          <a
            href="#mortgage"
            className="hidden lg:flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-emerald-800/80 text-emerald-100 border border-emerald-500/60 hover:bg-emerald-700 hover:text-white transition font-bold"
          >
            <Banknote className="w-3.5 h-3.5 text-emerald-300" />
            <span>住宅ローン金利</span>
          </a>
          <a
            href="tel:049-271-2350"
            className="hidden md:flex items-center gap-1.5 text-xs text-white hover:text-emerald-200 transition font-mono font-bold"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-300" />
            <span>049-271-2350</span>
          </a>
          <button
            onClick={() => onNavigate && onNavigate('saishin')}
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-400 text-stone-900 transition flex items-center gap-1 shadow-md font-black cursor-pointer"
          >
            <span>再進の家 モデルハウス</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
