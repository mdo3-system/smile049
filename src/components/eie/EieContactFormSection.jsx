import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * EIE不動産 お問い合わせ・無料相談フォームセクション
 * 責任: ご相談フォームの入力・相談種別切替・送信状態の管理およびUIの表示
 */
export default function EieContactFormSection() {
  const [inquiryType, setInquiryType] = useState('used-renove');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      alert('無料相談・物件調査同行のご相談を受け付けました。専任担当者・不動産専門スタッフよりご連絡差し上げます。');
      setFormSubmitted(false);
    }, 1000);
  };

  return (
    <section id="contact-form" className="py-20 bg-gradient-to-b from-white via-emerald-50/40 to-emerald-50/80 text-stone-900 relative border-t border-emerald-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3.5 py-1.5 rounded-full border border-emerald-300">
          FREE CONSULTATION
        </span>
        <h2 className="text-2xl sm:text-3xl font-black mt-3 mb-4 text-stone-900">
          中古物件探し ＆ 専門調査・専任担当者の無料相談
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 mb-8 leading-relaxed">
          「気になっている中古物件がある」「新築と迷っている」「リフォーム＋補助金の自己負担額を知りたい」など、お気軽にご相談ください。
        </p>

        <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-emerald-200 text-left space-y-4 shadow-xl">
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">ご相談内容</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => setInquiryType('used-renove')}
                className={`p-3 rounded-xl border text-left font-bold transition cursor-pointer ${inquiryType === 'used-renove' ? 'bg-emerald-600 border-emerald-500 text-white shadow-sm' : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'}`}
              >
                中古住宅購入＋リノベ相談
              </button>
              <button
                type="button"
                onClick={() => setInquiryType('inspection')}
                className={`p-3 rounded-xl border text-left font-bold transition cursor-pointer ${inquiryType === 'inspection' ? 'bg-emerald-600 border-emerald-500 text-white shadow-sm' : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'}`}
              >
                気になっている物件の耐震・調査同行
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">お名前 *</label>
              <input
                type="text"
                required
                placeholder="山田 太郎"
                className="w-full p-3 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 text-xs outline-none focus:border-emerald-500 focus:bg-white transition"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">お電話番号 *</label>
              <input
                type="tel"
                required
                placeholder="090-1234-5678"
                className="w-full p-3 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 text-xs outline-none focus:border-emerald-500 focus:bg-white transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">メールアドレス *</label>
            <input
              type="email"
              required
              placeholder="example@mail.com"
              className="w-full p-3 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 text-xs outline-none focus:border-emerald-500 focus:bg-white transition"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1">ご希望のエリア・ご予算など（任意）</label>
            <textarea
              rows={3}
              placeholder="例：川越・鶴ヶ島エリアで総額3,000万円以内。ミーレ食洗機と庭のある中古戸建てを探しています。"
              className="w-full p-3 rounded-xl bg-stone-50 border border-stone-300 text-stone-900 text-xs outline-none focus:border-emerald-500 focus:bg-white transition"
            />
          </div>

          <button
            type="submit"
            disabled={formSubmitted}
            className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm transition shadow-lg shadow-emerald-700/20 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{formSubmitted ? '送信中...' : '専任担当者・不動産専門スタッフに無料相談する'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
