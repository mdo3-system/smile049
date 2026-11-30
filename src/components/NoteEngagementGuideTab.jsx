import React, { useState } from 'react';
import {
  Heart,
  UserPlus,
  MessageCircle,
  Copy,
  Check,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Wand2,
  RotateCcw
} from 'lucide-react';
import { NoteIcon } from './SnsIcons';

/**
 * 貼り付けられたコメント内容を解析し、最適な返信文を自動生成する
 */
function buildSmartCommentReply({ comment, senderName, replyType, platform }) {
  const trimmed = (comment || '').trim();
  const namePrefix = senderName?.trim() ? `${senderName.trim()}さん、` : '';

  // 自動判定ロジック
  let detectedType = replyType;
  if (replyType === 'auto') {
    if (/いくら|価格|値段|費用|金額|見積|予算|万円|高|安/.test(trimmed)) {
      detectedType = 'price';
    } else if (/狭い|狭小|変形|台形|旗竿|敷地|土地|サイズ|寸法|大きさ|確認申請|10㎡|法規|建ぺい|基礎|建つ|収まる/.test(trimmed)) {
      detectedType = 'site';
    } else if (/相談|問い合わせ|お願い|依頼|連絡|聞きたい|教えて/.test(trimmed)) {
      detectedType = 'consult';
    } else if (/車|バイク|ハーレー|ポルシェ|旧車|ガレージ|工具|DIY|秘密基地|整備|農機|トラクター/.test(trimmed)) {
      detectedType = 'hobby';
    } else {
      detectedType = 'thanks';
    }
  }

  // 相手コメント内の注目キーワードに応じた一言共感フレーズ
  let topicHook = '';
  if (/ポルシェ|GT-R|旧車|愛車|車/.test(trimmed)) {
    topicHook = '愛車と過ごすガレージ空間は本当に憧れますよね🚗✨ ';
  } else if (/バイク|ハーレー|単車|ツーリング/.test(trimmed)) {
    topicHook = '大切なバイクを天候や盗難から守る秘密基地、最高ですよね🏍️✨ ';
  } else if (/変形|狭小|狭い|台形|角/.test(trimmed)) {
    topicHook = '既製品の規格サイズでは難しい敷地条件こそ、木造自由設計の出番です📐 ';
  } else if (/確認申請|10㎡|法規|建ぺい/.test(trimmed)) {
    topicHook = '建築確認申請や法規まわりの手続きは分かりにくく不安になりますよね。 ';
  } else if (/農機|トラクター|倉庫|物置|収納/.test(trimmed)) {
    topicHook = '道具や資材をしっかり守れる実用的な収納空間は毎日の作業効率が変わりますよね！ ';
  } else if (/DIY|木造|杉|OSB|断熱/.test(trimmed)) {
    topicHook = '木造ならではの温かみとカスタマイズ性の高さは、長く使うほど良さを実感いただけます！ ';
  }

  const platformCta =
    platform === 'instagram'
      ? 'プロフィールのリンク（https://smile049.jp/）から、登録不要の無料3Dシミュレーターもすぐお試しいただけます👇'
      : platform === 'x'
        ? '登録不要の無料3Dシミュレーター（ https://smile049.jp/ ）でサイズや概算もすぐ試せますのでぜひ！'
        : '登録不要で使える「無料3Dガレージシミュレーター（ https://smile049.jp/ ）」で、サイズや仕様を変えながらリアルタイムの概算もご確認いただけます👇';

  switch (detectedType) {
    case 'price':
      return `${namePrefix}コメント・ご質問ありがとうございます！木造自由設計ガレージ「スマイチ」です😊

${topicHook}ガレージの建築費用は、サイズ（間口・奥行）や基礎・屋根・外壁の仕様によって変わりますが、${platformCta}

「実際の敷地に合わせた正確な金額を知りたい」という場合は、サイト内の無料チャット相談から敷地の写真やメモをお送りいただければ、専任スタッフが無料でお見積り・プランをご案内いたします✨`;

    case 'site':
      return `${namePrefix}コメントありがとうございます！専任スタッフです😊

${topicHook}スマイチの木造自由設計なら、台形や隅欠き・狭小地などにもミリ単位でぴったり合わせて設計でき、10㎡超の確認申請や構造計算までワンストップで対応可能です。

まずは「無料3Dシミュレーター（ https://smile049.jp/ ）」でサイズ感を試していただくか、サイト内の無料チャット相談から敷地の写真・配置図をお送りいただければ、建築士目線で建築可否やプランを無料でお答えします！🙌`;

    case 'consult':
      return `${namePrefix}嬉しいお声がけ・ご相談ありがとうございます！木造自由設計ガレージ「スマイチ」です😊

${topicHook}具体的なご要望や敷地の条件がございましたら、公式サイト（ https://smile049.jp/ ）内の「無料チャット相談」または「公式LINE」からいつでもお気軽にメッセージをお送りください。

敷地の写真や手書きメモを添付いただくだけでも、専任スタッフが無料プラン作成・概算お見積りまでスムーズに対応いたします✨`;

    case 'hobby':
      return `${namePrefix}コメントありがとうございます！🙌

${topicHook}「自分の好きなものを詰め込める空間」があると毎日の楽しみがぐっと広がりますよね。
これからも実例や設計アイデアを発信していきますので、ぜひまた遊びに来てください😊

もしサイズ感などをイメージしてみたくなったら、無料3Dシミュレーター（ https://smile049.jp/ ）も覗いてみてくださいね！`;

    case 'thanks':
    default:
      return `${namePrefix}温かいコメントありがとうございます！とても励みになります😊

${topicHook}「規格サイズに土地を合わせるのではなく、敷地に合わせて自由に描く」をコンセプトに、これからもリアルな設計ストーリーや役立つ情報をお届けしていきます✨

お時間のあるときに、無料3Dシミュレーター（ https://smile049.jp/ ）もぜひ触って遊んでみてくださいね！`;
  }
}

/**
 * note・SNS「スキ・フォロー・コメント」対応マニュアル＆返信テンプレート集
 * StoryStudioPanel のガイドモーダル内タブとして表示される
 */
const RESPONSE_TEMPLATES = [
  {
    id: 'note_like_auto',
    category: 'auto',
    badge: 'note設定用（スキのお礼）',
    badgeColor: '#e11d48',
    badgeBg: '#fff1f2',
    title: '① スキ❤️のお礼メッセージ（note「リアクション設定」に1回登録）',
    description:
      '読者が記事に「スキ❤️」を押した瞬間に自動表示されるポップアップメッセージです。記事ごとに変えることもできます。',
    text: `スキ❤️ありがとうございます！とても励みになります😊

「この敷地に建つかな？」「いくらくらいだろう？」と気になったら、登録不要で3D作成＆即時見積もりができる無料シミュレーターもぜひ遊んでみてください👇
https://smile049.jp/`
  },
  {
    id: 'note_follow_auto',
    category: 'auto',
    badge: 'note設定用（フォローのお礼）',
    badgeColor: '#059669',
    badgeBg: '#ecfdf5',
    title: '② フォローのお礼メッセージ（note「リアクション設定」に1回登録）',
    description:
      'アカウントがフォローされた瞬間に自動表示されるメッセージです。連載のテーマと公式サイトへの導線を伝えます。',
    text: `フォローありがとうございます！✨
木造自由設計ガレージ・倉庫「スマイチ」です。

狭小地・変形地にぴったり収まるガレージや、愛車と暮らす秘密基地の設計ストーリーをお届けしています。
お時間のあるときに、無料3Dガレージシミュレーターもぜひ触ってみてください！
https://smile049.jp/`
  },
  {
    id: 'note_comment_thanks',
    category: 'comment',
    badge: 'コメント返信（感想・共感）',
    badgeColor: '#0284c7',
    badgeBg: '#f0f9ff',
    title: '③ 記事への感想・共感コメントへの返信（一般読者向け）',
    description:
      '「素敵ですね」「こういうガレージ憧れます」などの温かい感想をもらったときの基本返信です。売り込み感を出さず親近感を高めます。',
    text: `嬉しいコメントありがとうございます！😊
既製品だと「あと数センチ入らない…」と諦めがちですが、木造自由設計なら敷地に合わせてミリ単位で形にできるのが強みです。

また次回も実例や設計の工夫をお届けしますので、ぜひお気軽に覗きに来てくださいね！✨`
  },
  {
    id: 'note_comment_price',
    category: 'comment',
    badge: 'コメント返信（見込み客・質問）',
    badgeColor: '#d97706',
    badgeBg: '#fffbeb',
    title: '④ 価格・サイズ・建築条件などの質問コメントへの返信（最重要・当日中対応）',
    description:
      '「いくらくらいかかりますか？」「うちの変形地でも建ちますか？」などの見込み客からのコメント用。3Dシミュレーターと無料相談へ自然に誘導します。',
    text: `ご質問ありがとうございます！専任スタッフです😊

ガレージの仕様や屋根・外壁・基礎条件によって価格が変わりますが、登録不要の「3Dシミュレーター（https://smile049.jp/）」上でサイズを動かすだけでリアルタイムの概算見積もりがすぐに出せます！

もし「実際の土地に収まるか見てほしい」という場合は、公式サイト内の無料相談チャット（または公式LINE）から敷地の写真や図面をお送りいただければ、建築士目線で無料プラン作成も承っておりますのでお気軽にご活用ください✨`
  },
  {
    id: 'note_comment_creator',
    category: 'comment',
    badge: 'コメント返信（同業・DIY・車好き）',
    badgeColor: '#7c3aed',
    badgeBg: '#f5f3ff',
    title: '⑤ 車・バイク好き／DIY・建築仲間からのコメントへの返信',
    description:
      '趣味仲間や地域アカウントとの交流を深め、アカウントのファン・拡散力を育てるための返信テンプレートです。',
    text: `コメントありがとうございます！🙌
車やバイク好きの方にとって、ガレージの空間づくりは本当にワクワクしますよね！

これからも「あったらいいな」を形にする設計アイデアを発信していきますので、ぜひまた情報交換させてください😊`
  },
  {
    id: 'sns_dm_welcome',
    category: 'other_sns',
    badge: 'Instagram / X 兼用（DM・リプ）',
    badgeColor: '#db2777',
    badgeBg: '#fdf2f8',
    title: '⑥ Instagram・X での質問コメント／DM 一次返信テンプレート',
    description:
      'Instagramのコメント・DMや、Xのリプライで問い合わせや反応をもらった際の汎用返信テンプレートです。',
    text: `コメント（メッセージ）ありがとうございます！木造自由設計ガレージ「スマイチ」です😊

サイズや仕様ごとの概算費用は、登録不要の無料3Dシミュレーターで今すぐご確認いただけます👇
https://smile049.jp/

お土地の写真や「こんな使い方をしたい！」というご要望がありましたら、サイト内の無料チャット相談からいつでもお気軽にお声がけください✨`
  }
];

export default function NoteEngagementGuideTab({ copiedKey, copyToClipboard }) {
  const [filterCategory, setFilterCategory] = useState('all');
  const [receivedComment, setReceivedComment] = useState('');
  const [senderName, setSenderName] = useState('');
  const [replyType, setReplyType] = useState('auto');
  const [platform, setPlatform] = useState('note');
  const [generatedReply, setGeneratedReply] = useState('');

  const updateGeneratedReply = (nextComment, nextName, nextType, nextPlatform) => {
    if (!nextComment.trim()) {
      setGeneratedReply('');
      return;
    }
    setGeneratedReply(
      buildSmartCommentReply({
        comment: nextComment,
        senderName: nextName,
        replyType: nextType,
        platform: nextPlatform
      })
    );
  };

  const handleCommentChange = (val) => {
    setReceivedComment(val);
    updateGeneratedReply(val, senderName, replyType, platform);
  };

  const handleSenderNameChange = (val) => {
    setSenderName(val);
    updateGeneratedReply(receivedComment, val, replyType, platform);
  };

  const handleReplyTypeChange = (val) => {
    setReplyType(val);
    updateGeneratedReply(receivedComment, senderName, val, platform);
  };

  const handlePlatformChange = (val) => {
    setPlatform(val);
    updateGeneratedReply(receivedComment, senderName, replyType, val);
  };

  const handleResetGenerator = () => {
    setReceivedComment('');
    setSenderName('');
    setReplyType('auto');
    setGeneratedReply('');
  };

  const visibleTemplates =
    filterCategory === 'all'
      ? RESPONSE_TEMPLATES
      : RESPONSE_TEMPLATES.filter((t) => t.category === filterCategory);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* ヘッダー説明バナー */}
      <div
        style={{
          background: 'linear-gradient(135deg, #ecfdf5 0%, #f0f9ff 100%)',
          border: '1px solid #a7f3d0',
          borderRadius: 10,
          padding: 16
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <NoteIcon size={18} color="#059669" />
          <h4 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: '#065f46' }}>
            note「スキ❤️・フォロー・コメント」対応マニュアル ＆ 返信作成ツール
          </h4>
        </div>
        <p style={{ margin: 0, fontSize: 12.5, color: '#047857', lineHeight: 1.65 }}>
          ※ note公式には外部アプリからの「スキ・フォロー自動検知／自動返信API」は提供されていません。
          そのため、下の<strong>①コメント返信ジェネレーター</strong>で返信文をすぐ作成し、<strong>②公式自動お礼設定＋対応ルール</strong>で運用を標準化します。
        </p>
      </div>

      {/* ★ 新機能: コメント貼り付け ➡ 返信文作成ジェネレーター */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: 12,
          padding: 18,
          border: '2px solid #3b82f6',
          boxShadow: '0 4px 12px rgba(59, 130, 246, 0.08)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Wand2 size={18} color="#2563eb" />
            <span style={{ fontSize: 14.5, fontWeight: 800, color: '#0f172a' }}>
              コメントコピペ ➡ 返信文かんたん作成ツール
            </span>
          </div>
          {receivedComment && (
            <button
              onClick={handleResetGenerator}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                padding: '4px 10px',
                fontSize: 11.5,
                fontWeight: 700,
                borderRadius: 6,
                border: '1px solid #cbd5e1',
                background: '#f8fafc',
                color: '#475569',
                cursor: 'pointer'
              }}
            >
              <RotateCcw size={12} />
              <span>クリア</span>
            </button>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
          {/* 左側：相手コメント入力 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#1e293b', marginBottom: 4 }}>
                ① 相手から届いたコメントを貼り付け（Ctrl+V）
              </label>
              <textarea
                rows={4}
                placeholder="例：変形地なのですが、車1台とバイク2台が入るガレージだといくらくらいかかりますか？"
                value={receivedComment}
                onChange={(e) => handleCommentChange(e.target.value)}
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  padding: '10px 12px',
                  fontSize: 12.5,
                  borderRadius: 8,
                  border: '1px solid #94a3b8',
                  background: '#f8fafc',
                  lineHeight: 1.55,
                  resize: 'vertical'
                }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <div>
                <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, color: '#475569', marginBottom: 3 }}>
                  相手のお名前（任意）
                </label>
                <input
                  type="text"
                  placeholder="例：佐藤"
                  value={senderName}
                  onChange={(e) => handleSenderNameChange(e.target.value)}
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    padding: '6px 10px',
                    fontSize: 12,
                    borderRadius: 6,
                    border: '1px solid #cbd5e1'
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, color: '#475569', marginBottom: 3 }}>
                  返信先のSNS
                </label>
                <select
                  value={platform}
                  onChange={(e) => handlePlatformChange(e.target.value)}
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    padding: '6px 8px',
                    fontSize: 12,
                    borderRadius: 6,
                    border: '1px solid #cbd5e1',
                    background: '#fff'
                  }}
                >
                  <option value="note">note（コメント欄）</option>
                  <option value="instagram">Instagram（コメント/DM）</option>
                  <option value="x">X（リプライ）</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 11.5, fontWeight: 700, color: '#475569', marginBottom: 3 }}>
                ② 返信の方向性（自動判定 / 手動切り替え）
              </label>
              <select
                value={replyType}
                onChange={(e) => handleReplyTypeChange(e.target.value)}
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  padding: '7px 10px',
                  fontSize: 12,
                  borderRadius: 6,
                  border: '1px solid #cbd5e1',
                  background: '#fff'
                }}
              >
                <option value="auto">✨ 自動判定（コメント内のキーワードから自動作成）</option>
                <option value="price">💰 価格・費用・見積りの質問への返信</option>
                <option value="site">📐 敷地・変形地・サイズ・確認申請の質問への返信</option>
                <option value="consult">📩 相談希望・問い合わせへの返信</option>
                <option value="hobby">🚗 車・バイク・DIY仲間への共感返信</option>
                <option value="thanks">😊 感想・応援コメントへのお礼返信</option>
              </select>
            </div>
          </div>

          {/* 右側：生成された返信文＋ワンクリックコピー */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#1e293b' }}>
                ③ 作成された返信文（そのまま編集・調整も可能）
              </label>
              <button
                disabled={!generatedReply.trim()}
                onClick={() => copyToClipboard(generatedReply, 'custom_comment_reply')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 14px',
                  fontSize: 12,
                  fontWeight: 700,
                  borderRadius: 6,
                  border: 'none',
                  background: !generatedReply.trim()
                    ? '#cbd5e1'
                    : copiedKey === 'custom_comment_reply'
                      ? '#16a34a'
                      : '#2563eb',
                  color: '#fff',
                  cursor: generatedReply.trim() ? 'pointer' : 'not-allowed'
                }}
              >
                {copiedKey === 'custom_comment_reply' ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedKey === 'custom_comment_reply' ? 'コピーしました！' : '返信文をコピー'}</span>
              </button>
            </div>

            <textarea
              rows={9}
              placeholder="左側に相手のコメントを貼り付けると、ここに返信文が自動作成されます。作成後に文章を微調整してから「返信文をコピー」を押して貼り付けてください。"
              value={generatedReply}
              onChange={(e) => setGeneratedReply(e.target.value)}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '10px 12px',
                fontSize: 12.5,
                borderRadius: 8,
                border: generatedReply ? '1px solid #3b82f6' : '1px dashed #cbd5e1',
                background: generatedReply ? '#f0f9ff' : '#f8fafc',
                color: '#0f172a',
                lineHeight: 1.6,
                resize: 'vertical',
                flex: 1
              }}
            />
          </div>
        </div>
      </div>

      {/* STEP 1: 3大リアクション別の運用ルール */}
      <div>
        <div style={{ fontSize: 13.5, fontWeight: 800, color: '#0f172a', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Sparkles size={16} color="#0284c7" />
          <span>1. リアクション別の対応ルール（迷ったらここを確認）</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 12 }}>
          {/* スキされたとき */}
          <div style={{ background: '#fff', borderRadius: 10, padding: 14, border: '1px solid #fecdd3' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8, color: '#e11d48', fontWeight: 800, fontSize: 13 }}>
              <Heart size={16} />
              <span>「スキ❤️」されたとき</span>
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12, color: '#334155', lineHeight: 1.7 }}>
              <li>
                <strong>事前設定：</strong>下の「① スキのお礼メッセージ」をnote設定に登録しておくと、押された瞬間に自動表示されます。
              </li>
              <li>
                <strong>手動アクション：</strong>通知一覧で相手を確認し、車・バイク・住宅・DIY・埼玉関連の個人ユーザーなら<strong>相手の最新記事を1本読んで「スキ❤️」を返す</strong>（プロフィール流入率UP）。
              </li>
              <li>
                <strong>スルー対象：</strong>副業・情報商材・露骨な宣伝アカウントは反応不要です。
              </li>
            </ul>
          </div>

          {/* フォローされたとき */}
          <div style={{ background: '#fff', borderRadius: 10, padding: 14, border: '1px solid #a7f3d0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8, color: '#059669', fontWeight: 800, fontSize: 13 }}>
              <UserPlus size={16} />
              <span>「フォロー」されたとき</span>
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12, color: '#334155', lineHeight: 1.7 }}>
              <li style={{ display: 'list-item' }}>
                <span style={{ color: '#059669', fontWeight: 700 }}>⭕ フォローバック推奨：</span>
                車・バイク好き、住宅検討者、建築/DIY、農業、埼玉・関東の地域ユーザー。
              </li>
              <li>
                <span style={{ color: '#dc2626', fontWeight: 700 }}>❌ フォロバしない：</span>
                暗号資産・稼ぐ系・スパム・相互フォロー目的のみのアカウント（公式アカウントの信頼性維持のため）。
              </li>
            </ul>
          </div>

          {/* コメントされたとき */}
          <div style={{ background: '#fff', borderRadius: 10, padding: 14, border: '1px solid #bae6fd' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8, color: '#0284c7', fontWeight: 800, fontSize: 13 }}>
              <MessageCircle size={16} />
              <span>「コメント」されたとき</span>
            </div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12, color: '#334155', lineHeight: 1.7 }}>
              <li>
                <strong>返信目安：</strong>24時間以内（価格や土地条件の質問は<strong>当日中・最優先</strong>）。
              </li>
              <li>
                <strong>基本姿勢：</strong>コメント欄で営業トークをせず、「3Dシミュレーターで試せること」「無料チャットで図面相談できること」を優しく案内します。
              </li>
              <li>
                <strong>仕上げ：</strong>返信と同時に相手のコメントにも「スキ❤️」を押すと好印象です。
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* STEP 2: note公式の自動お礼メッセージ設定ガイド */}
      <div style={{ background: '#f8fafc', borderRadius: 10, padding: 16, border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
          <div style={{ fontSize: 13.5, fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 6 }}>
            <CheckCircle2 size={16} color="#10b981" />
            <span>2. note公式「リアクションお礼」自動表示の設定場所（初回1回のみ）</span>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <a
              href="https://note.com/settings/reaction"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 11.5,
                fontWeight: 700,
                padding: '6px 12px',
                borderRadius: 6,
                background: '#10b981',
                color: '#fff',
                textDecoration: 'none'
              }}
            >
              <span>noteリアクション設定を開く</span>
              <ExternalLink size={12} />
            </a>
            <a
              href="https://note.com/notifications"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 11.5,
                fontWeight: 700,
                padding: '6px 12px',
                borderRadius: 6,
                background: '#0f172a',
                color: '#fff',
                textDecoration: 'none'
              }}
            >
              <span>note通知一覧を確認する</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
        <ol style={{ margin: 0, paddingLeft: 20, fontSize: 12, color: '#334155', lineHeight: 1.75 }}>
          <li>上の【<strong>noteリアクション設定を開く</strong>】ボタンをクリックします（noteにログインした状態で開きます）。</li>
          <li>「<strong>スキのお礼</strong>」と「<strong>フォローのお礼</strong>」欄に、下のテンプレート①・②をコピーして貼り付け、保存します。</li>
          <li>以降、読者がスキやフォローをするたびに、お礼メッセージとスマイチ公式サイトURLが自動でポップアップ表示されます。</li>
        </ol>
      </div>

      {/* STEP 3: コピーしてそのまま使えるテンプレート集 */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <div style={{ fontSize: 13.5, fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Copy size={16} color="#2563eb" />
            <span>3. ワンクリックで使える お礼・返信テンプレート集</span>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {[
              { id: 'all', label: 'すべて' },
              { id: 'auto', label: 'note自動お礼設定' },
              { id: 'comment', label: 'コメント返信' },
              { id: 'other_sns', label: 'Instagram / X 兼用' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilterCategory(cat.id)}
                style={{
                  padding: '4px 10px',
                  fontSize: 11.5,
                  fontWeight: 700,
                  borderRadius: 6,
                  border: filterCategory === cat.id ? '1px solid #2563eb' : '1px solid #cbd5e1',
                  background: filterCategory === cat.id ? '#eff6ff' : '#fff',
                  color: filterCategory === cat.id ? '#1d4ed8' : '#475569',
                  cursor: 'pointer'
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {visibleTemplates.map((tpl) => {
            const isCopied = copiedKey === tpl.id;
            return (
              <div
                key={tpl.id}
                style={{
                  background: '#fff',
                  borderRadius: 10,
                  padding: 14,
                  border: '1px solid #cbd5e1',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.03)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
                  <div>
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: 10.5,
                        fontWeight: 800,
                        padding: '2px 8px',
                        borderRadius: 4,
                        background: tpl.badgeBg,
                        color: tpl.badgeColor,
                        marginBottom: 4
                      }}
                    >
                      {tpl.badge}
                    </span>
                    <div style={{ fontSize: 13, fontWeight: 800, color: '#0f172a' }}>{tpl.title}</div>
                  </div>
                  <button
                    onClick={() => copyToClipboard(tpl.text, tpl.id)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      padding: '6px 12px',
                      fontSize: 11.5,
                      fontWeight: 700,
                      borderRadius: 6,
                      border: 'none',
                      background: isCopied ? '#16a34a' : '#2563eb',
                      color: '#fff',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {isCopied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{isCopied ? 'コピー済' : '文面をコピー'}</span>
                  </button>
                </div>

                <p style={{ margin: '0 0 8px', fontSize: 11.5, color: '#64748b' }}>{tpl.description}</p>

                <pre
                  style={{
                    margin: 0,
                    padding: '10px 12px',
                    background: '#f8fafc',
                    borderRadius: 6,
                    border: '1px solid #e2e8f0',
                    fontSize: 12,
                    color: '#1e293b',
                    whiteSpace: 'pre-wrap',
                    fontFamily: 'inherit',
                    lineHeight: 1.6
                  }}
                >
                  {tpl.text}
                </pre>
              </div>
            );
          })}
        </div>
      </div>

      {/* 注意事項 */}
      <div
        style={{
          background: '#fffbeb',
          border: '1px solid #fde68a',
          borderRadius: 8,
          padding: 12,
          display: 'flex',
          alignItems: 'flex-start',
          gap: 8,
          fontSize: 11.5,
          color: '#92400e',
          lineHeight: 1.6
        }}
      >
        <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>トラブル防止の注意点：</strong>
          コメント欄では「〇〇万円で確定です」等の確定金額や法規判断を断言せず、必ず「敷地・仕様により変動するため3Dシミュレーター／無料相談での確認」をご案内してください。
        </div>
      </div>
    </div>
  );
}
