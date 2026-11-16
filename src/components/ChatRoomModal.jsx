import React, { useState, useEffect, useRef } from 'react';
import { 
  X, Send, Paperclip, Image as ImageIcon, FileText, CheckCheck, 
  Sparkles, Download, ArrowLeft, ArrowRight, User, Shield, Info, Maximize2, Layers, ExternalLink,
  Mail, Bell, Check, ChevronDown, ChevronUp, Box, Compass
} from 'lucide-react';
import { getChatRooms, sendMessageToRoom, getCurrentUserRoomId, OFFICIAL_LINE_URL, updateRoomEmail, fetchRoomFromServer } from '../services/chatService';
import { LineIcon } from './SnsIcons';
import DocumentSlotPanel from './DocumentSlotPanel';

export default function ChatRoomModal({ isOpen, onClose, initialRoomId, onOpenSimulatorWithModel }) {
  const [roomId, setRoomId] = useState(initialRoomId || getCurrentUserRoomId());
  const [rooms, setRooms] = useState(getChatRooms());
  const [inputText, setInputText] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [activeViewTab, setActiveViewTab] = useState('chat'); // 'chat' | 'documents'
  const [isEmailNotifyOpen, setIsEmailNotifyOpen] = useState(false);
  const [notifyEmailInput, setNotifyEmailInput] = useState('');
  const [isEmailSaved, setIsEmailSaved] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);


  useEffect(() => {
    if (initialRoomId) setRoomId(initialRoomId);
  }, [initialRoomId]);

  // モーダルが開いている間、3.5秒ごとにサーバー最新を自動同期（スタッフの返信を即座に受信）
  useEffect(() => {
    if (!isOpen || !roomId) return;
    fetchRoomFromServer(roomId);

    const timer = setInterval(() => {
      fetchRoomFromServer(roomId);
    }, 3500);

    return () => clearInterval(timer);
  }, [isOpen, roomId]);

  useEffect(() => {
    const handleUpdate = () => {
      setRooms(getChatRooms());
    };
    const handleMerged = (e) => {
      if (e?.detail?.roomId) {
        setRoomId(e.detail.roomId);
      }
      setRooms(getChatRooms());
    };
    window.addEventListener('chat_rooms_updated', handleUpdate);
    window.addEventListener('chat_room_merged', handleMerged);
    return () => {
      window.removeEventListener('chat_rooms_updated', handleUpdate);
      window.removeEventListener('chat_room_merged', handleMerged);
    };
  }, []);

  const currentRoom = rooms.find(r => r.roomId === roomId) || rooms[0];

  useEffect(() => {
    if (currentRoom?.email) {
      setNotifyEmailInput(currentRoom.email);
    }
  }, [currentRoom?.email]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, currentRoom?.messages]);

  if (!isOpen || !currentRoom) return null;

  const handleSaveEmail = (e) => {
    e?.preventDefault();
    if (!notifyEmailInput.trim()) return;
    const ok = updateRoomEmail(currentRoom.roomId, notifyEmailInput.trim());
    if (ok) {
      setIsEmailSaved(true);
      setTimeout(() => {
        setIsEmailSaved(false);
        setIsEmailNotifyOpen(false);
      }, 1500);
    }
  };

  const handleSend = (e) => {
    e?.preventDefault();
    if (isSending) return;
    if (!inputText.trim() && !selectedFile) return;

    setIsSending(true);
    const attachments = [];
    if (selectedFile) {
      attachments.push({
        name: selectedFile.name,
        type: selectedFile.type.startsWith('image/') ? 'image' : 'file',
        size: `${(selectedFile.size / 1024).toFixed(0)}KB`,
        url: URL.createObjectURL(selectedFile)
      });
    }

    sendMessageToRoom(currentRoom.roomId, {
      sender: 'customer',
      text: inputText,
      attachments
    });

    setInputText('');
    setSelectedFile(null);
    setTimeout(() => setIsSending(false), 600);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1050,
      padding: '0'
    }} onClick={onClose}>
      <div 
        className="chat-modal-window"
        style={{
          backgroundColor: '#ebeef1',
          width: '100%',
          maxWidth: 540,
          height: '100%',
          maxHeight: '92vh',
          borderRadius: 20,
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* チャットヘッダー (LINEライクなダークグリーン) */}
        <div style={{
          background: 'linear-gradient(135deg, #1b4332 0%, #2d6a4f 100%)',
          color: '#ffffff',
          padding: '14px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: '#ffffff',
              color: 'var(--color-primary-dark)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: 16
            }}>
              住
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <h3 style={{ fontSize: 16, margin: 0, fontWeight: 700 }}>
                  専任スタッフ・設計サポート窓口
                </h3>
                <span style={{ fontSize: 10, background: 'rgba(255,255,255,0.25)', padding: '2px 6px', borderRadius: 10 }}>
                  公式
                </span>
              </div>
              <div style={{ fontSize: 11, opacity: 0.85, display: 'flex', alignItems: 'center', gap: 4 }}>
                <span>{currentRoom.customerName} 専用ルーム</span>
                <span>•</span>
                <span style={{ color: '#a7f3d0' }}>{currentRoom.status}</span>
              </div>
            </div>
          </div>

          <button onClick={onClose} style={{ color: '#fff', opacity: 0.85, padding: 4 }}>
            <X size={22} />
          </button>
        </div>

        {/* サブステータスバー */}
        <div style={{
          background: '#ffffff',
          padding: '8px 16px',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 12,
          color: '#64748b'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Shield size={14} color="var(--color-primary)" />
            <span>プラン: <strong>{currentRoom.planType}</strong></span>
          </div>
          <div style={{ fontSize: 11, color: '#16a34a', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
            <span>●</span>
            <span>社内メール通知連携中</span>
          </div>
        </div>

        {/* 🔔 通知受け取り案内バナー（運用ベストプラクティス：やり取りはチャット完結＋通知はLINE/メール） */}
        <div style={{
          background: '#f0fdf4',
          borderBottom: '1px solid #bbf7d0',
          padding: '8px 14px',
          fontSize: 11.5,
          color: '#166534',
          boxShadow: 'inset 0 -1px 0 rgba(0,0,0,0.03)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
              <Bell size={14} color="#15803d" />
              <span>パース完成やスタッフ返信の通知設定</span>
            </div>
            <span style={{ fontSize: 10, color: '#15803d', background: '#dcfce7', padding: '1px 6px', borderRadius: 4, fontWeight: 600 }}>
              更新通知専用
            </span>
          </div>
          
          <div style={{ fontSize: 11, color: '#334155', lineHeight: 1.4, marginBottom: 6 }}>
            やり取りや図面・写真の提出は<strong>すべて本チャット内で完結</strong>します。返信にすぐ気づきたい場合は、<strong>公式LINE</strong>または<strong>メール通知</strong>をご利用ください。
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
            {/* 公式LINE通知ボタン */}
            <a
              href={OFFICIAL_LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: '#06C755',
                color: '#ffffff',
                padding: '4px 10px',
                borderRadius: 16,
                fontSize: 11,
                fontWeight: 700,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                boxShadow: '0 1px 3px rgba(6, 199, 85, 0.3)'
              }}
              title="公式LINEを友だち追加して新着通知を受け取る"
            >
              <LineIcon size={13} color="#ffffff" />
              <span>公式LINEで通知を受け取る</span>
              <ExternalLink size={10} />
            </a>

            {/* メール通知設定ボタン / トグル */}
            <button
              type="button"
              onClick={() => setIsEmailNotifyOpen(!isEmailNotifyOpen)}
              style={{
                background: currentRoom?.email ? '#e0f2fe' : '#ffffff',
                color: currentRoom?.email ? '#0369a1' : '#334155',
                border: '1px solid #cbd5e1',
                padding: '4px 10px',
                borderRadius: 16,
                fontSize: 11,
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5
              }}
            >
              <Mail size={13} color={currentRoom?.email ? '#0369a1' : '#64748b'} />
              <span>{currentRoom?.email ? `通知メール登録済 (${currentRoom.email.slice(0, 12)}...)` : 'メールで通知を受け取る'}</span>
              {isEmailNotifyOpen ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
            </button>
          </div>

          {/* メールアドレス入力ドロップダウン */}
          {isEmailNotifyOpen && (
            <form onSubmit={handleSaveEmail} style={{
              marginTop: 6,
              background: '#ffffff',
              padding: '6px 10px',
              borderRadius: 8,
              border: '1px solid #94a3b8',
              display: 'flex',
              alignItems: 'center',
              gap: 6
            }}>
              <input
                type="email"
                required
                placeholder="返信通知用メールアドレス"
                value={notifyEmailInput}
                onChange={(e) => setNotifyEmailInput(e.target.value)}
                style={{
                  flex: 1,
                  padding: '5px 8px',
                  borderRadius: 6,
                  border: '1px solid #cbd5e1',
                  fontSize: 11.5,
                  outline: 'none'
                }}
              />
              <button
                type="submit"
                style={{
                  background: isEmailSaved ? '#16a34a' : 'var(--color-primary)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: 6,
                  padding: '5px 12px',
                  fontSize: 11,
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  whiteSpace: 'nowrap'
                }}
              >
                {isEmailSaved ? <><Check size={12} /><span>登録完了</span></> : <span>通知先として保存</span>}
              </button>
            </form>
          )}
        </div>

        {/* タイムライン vs 重要図書スロット タブ切替 */}
        <div style={{
          display: 'flex',
          background: '#f8fafc',
          borderBottom: '1px solid #cbd5e1',
          padding: '0 12px'
        }}>
          <button
            type="button"
            onClick={() => setActiveViewTab('chat')}
            style={{
              flex: 1,
              padding: '10px 12px',
              fontSize: 13,
              fontWeight: activeViewTab === 'chat' ? 700 : 500,
              color: activeViewTab === 'chat' ? 'var(--color-primary-dark)' : '#64748b',
              borderBottom: activeViewTab === 'chat' ? '3px solid var(--color-primary)' : '3px solid transparent',
              background: 'none',
              borderTop: 'none',
              borderLeft: 'none',
              borderRight: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6
            }}
          >
            <span>💬 トークタイムライン</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveViewTab('documents')}
            style={{
              flex: 1,
              padding: '10px 12px',
              fontSize: 13,
              fontWeight: activeViewTab === 'documents' ? 700 : 500,
              color: activeViewTab === 'documents' ? 'var(--color-primary-dark)' : '#64748b',
              borderBottom: activeViewTab === 'documents' ? '3px solid var(--color-primary)' : '3px solid transparent',
              background: 'none',
              borderTop: 'none',
              borderLeft: 'none',
              borderRight: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6
            }}
          >
            <Layers size={14} />
            <span>📂 重要図書スロット ({
              (currentRoom.documents?.perspectives?.length || 0) +
              (currentRoom.documents?.sitePlans?.length || 0) +
              (currentRoom.documents?.sitePhotos?.length || 0)
            })</span>
          </button>
        </div>

        {activeViewTab === 'documents' ? (
          <div style={{ flex: 1, padding: 16, overflowY: 'auto', background: '#f1f5f9' }}>
            <DocumentSlotPanel
              room={currentRoom}
              isStaff={false}
              onPreviewImage={(url) => setPreviewImage(url)}
            />
          </div>
        ) : (
          <>
            {/* メッセージエリア */}
            <div style={{
              flex: 1,
              padding: '16px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              background: '#e4e8ec'
            }}>

          {currentRoom.messages.map((msg) => {
            const isMe = msg.sender === 'customer';
            const isSystem = msg.sender === 'system';

            if (isSystem) {
              return (
                <div key={msg.id} style={{
                  background: 'rgba(255, 255, 255, 0.85)',
                  border: '1px solid #cbd5e1',
                  borderRadius: 12,
                  padding: '10px 14px',
                  fontSize: 12,
                  color: '#475569',
                  lineHeight: 1.6,
                  textAlign: 'center',
                  margin: '4px 20px'
                }}>
                  <div style={{ fontWeight: 700, color: 'var(--color-primary-dark)', marginBottom: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                    <Sparkles size={14} color="var(--color-primary)" />
                    <span>システム通知</span>
                  </div>
                  {msg.text}
                </div>
              );
            }

            return (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: isMe ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  alignSelf: isMe ? 'flex-end' : 'flex-start'
                }}
              >
                {!isMe && (
                  <div style={{ fontSize: 11, color: '#64748b', marginBottom: 3, marginLeft: 6, fontWeight: 700 }}>
                    住ま居る 専任スタッフ
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, flexDirection: isMe ? 'row-reverse' : 'row' }}>
                  {/* メッセージバブル */}
                  <div style={{
                    background: isMe ? '#86efac' : '#ffffff',
                    color: isMe ? '#052e16' : '#1e293b',
                    padding: '10px 14px',
                    borderRadius: 16,
                    borderTopRightRadius: isMe ? 2 : 16,
                    borderTopLeftRadius: isMe ? 16 : 2,
                    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
                    fontSize: 13.5,
                    lineHeight: 1.6,
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word'
                  }}>
                    {msg.text}

                    {/* 専任スタッフが代理作成した3Dモデル提案バッジ＆3Dシミュレーター起動ボタン */}
                    {(msg.isStaffModelProposal || msg.modelData) && (
                      <div style={{
                        marginTop: 10,
                        background: '#f0fdf4',
                        border: '1.5px solid #22c55e',
                        borderRadius: 10,
                        padding: '10px 12px'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 12.5, color: '#15803d', marginBottom: 4 }}>
                          <Box size={16} color="#15803d" />
                          <span>専任スタッフ作成 3D設計モデル ＆ 概算見積もり</span>
                        </div>
                        <div style={{ fontSize: 11.5, color: '#334155', marginBottom: 8, lineHeight: 1.4 }}>
                          スタッフが代理設計した寸法・外壁・愛車配置がそのまま反映されています。
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            if (onOpenSimulatorWithModel) {
                              onOpenSimulatorWithModel(msg.modelData);
                            } else {
                              localStorage.setItem('wood_garage_loaded_customer_model', JSON.stringify(msg.modelData));
                              onClose();
                              window.location.hash = '#simulator';
                              window.location.reload();
                            }
                          }}
                          style={{
                            width: '100%',
                            background: 'linear-gradient(135deg, #15803d 0%, #166534 100%)',
                            color: '#ffffff',
                            border: 'none',
                            borderRadius: 8,
                            padding: '9px 14px',
                            fontSize: 12.5,
                            fontWeight: 800,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 6,
                            boxShadow: '0 2px 6px rgba(22, 101, 52, 0.3)'
                          }}
                        >
                          <Compass size={15} />
                          <span>📐 3Dシミュレーターでこのモデルを見る（概算見積もり確認）</span>
                        </button>
                      </div>
                    )}

                    {/* 添付ファイル */}
                    {msg.attachments && msg.attachments.length > 0 && (
                      <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {msg.attachments.map((att, aIdx) => {
                          const isImg = att.type === 'image' || att.isAiRender;
                          return (
                            <div
                              key={aIdx}
                              style={{
                                background: isMe ? 'rgba(255,255,255,0.85)' : '#f8fafc',
                                border: '1px solid #cbd5e1',
                                borderRadius: 10,
                                overflow: 'hidden',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 6
                              }}
                            >
                              {/* 画像の場合はインラインプレビュー表示 */}
                              {isImg && att.url && (
                                <div 
                                  onClick={() => setPreviewImage(att.url)}
                                  style={{ 
                                    cursor: 'pointer', 
                                    position: 'relative',
                                    overflow: 'hidden',
                                    maxHeight: 220,
                                    background: '#0f172a'
                                  }}
                                >
                                  <img 
                                    src={att.url} 
                                    alt={att.name} 
                                    style={{ 
                                      width: '100%', 
                                      height: 'auto', 
                                      display: 'block',
                                      objectFit: 'cover',
                                      transition: 'transform 0.2s ease'
                                    }} 
                                  />
                                  <div style={{
                                    position: 'absolute',
                                    bottom: 6,
                                    right: 6,
                                    background: 'rgba(15, 23, 42, 0.75)',
                                    color: '#ffffff',
                                    padding: '3px 8px',
                                    borderRadius: 6,
                                    fontSize: 11,
                                    fontWeight: 700,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 4
                                  }}>
                                    <Maximize2 size={12} />
                                    <span>拡大・保存</span>
                                  </div>
                                </div>
                              )}

                              <div style={{ padding: '6px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6, overflow: 'hidden' }}>
                                  {isImg ? (
                                    <ImageIcon size={16} color="var(--color-primary)" />
                                  ) : (
                                    <FileText size={16} color="var(--color-wood)" />
                                  )}
                                  <span style={{ fontWeight: 600, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                                    {att.name}
                                  </span>
                                  {att.size && <small style={{ color: '#94a3b8' }}>({att.size})</small>}
                                </div>

                                {!isImg && att.url && (
                                  <button
                                    onClick={() => setPreviewImage(att.url)}
                                    style={{
                                      padding: '3px 8px',
                                      borderRadius: 4,
                                      background: 'var(--color-primary)',
                                      color: '#fff',
                                      fontSize: 11,
                                      fontWeight: 700
                                    }}
                                  >
                                    表示
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* 送信時間 ＆ 既読 */}
                  <div style={{ fontSize: 10, color: '#94a3b8', display: 'flex', flexDirection: 'column', alignItems: isMe ? 'flex-end' : 'flex-start' }}>
                    {isMe && <span style={{ color: 'var(--color-primary)', fontSize: 9 }}>既読</span>}
                    <span>{msg.time}</span>
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* 添付選択プレビュー */}
        {selectedFile && (
          <div style={{
            background: '#ffffff',
            padding: '8px 16px',
            borderTop: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 12,
            color: '#334155'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Paperclip size={14} color="var(--color-primary)" />
              <span>選択中: <strong>{selectedFile.name}</strong> ({(selectedFile.size / 1024).toFixed(0)}KB)</span>
            </div>
            <button onClick={() => setSelectedFile(null)} style={{ color: '#ef4444', fontWeight: 700 }}>
              取消
            </button>
          </div>
        )}

        {/* 💡 ワンタップ相談チップ（3D操作が苦手な方の代理作図依頼等） */}
        <div style={{
          background: '#f8fafc',
          padding: '6px 12px',
          borderTop: '1px solid #e2e8f0',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          overflowX: 'auto',
          whiteSpace: 'nowrap'
        }}>
          <span style={{ fontSize: 10.5, color: '#64748b', fontWeight: 700, flexShrink: 0 }}>
            ワンタップ相談:
          </span>
          <button
            type="button"
            onClick={() => setInputText('3Dシミュレーションの操作がよくわからないので、希望サイズに合わせて代理で作図・概算見積もりを作成してもらえますか？')}
            style={{
              background: '#e0f2fe',
              color: '#0369a1',
              border: '1px solid #bae6fd',
              borderRadius: 14,
              padding: '3px 10px',
              fontSize: 11,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              flexShrink: 0
            }}
            title="スタッフに代理で3Dモデルと概算見積もりを作成してもらう"
          >
            <Compass size={12} />
            <span>📐 3Dシミュレーションの代理作図を依頼</span>
          </button>
          <button
            type="button"
            onClick={() => setInputText('敷地の写真や手書き間取り図を送りますので、建てられるガレージのサイズと概算費用を教えてください。')}
            style={{
              background: '#f0fdf4',
              color: '#15803d',
              border: '1px solid #bbf7d0',
              borderRadius: 14,
              padding: '3px 10px',
              fontSize: 11,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              flexShrink: 0
            }}
          >
            <Paperclip size={12} />
            <span>📸 図面・写真を見てもらって相談</span>
          </button>
        </div>

        {/* 入力エリア（スマホ下部セーフエリア対応） */}
        <form onSubmit={handleSend} style={{
          background: '#ffffff',
          paddingTop: 10,
          paddingLeft: 14,
          paddingRight: 14,
          paddingBottom: 'calc(10px + env(safe-area-inset-bottom, 0px))',
          borderTop: '1px solid #cbd5e1',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          flexShrink: 0
        }}>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*,.pdf,.json,.dxf,.dwg,.jww,.fcbz"
            style={{ display: 'none' }}
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              background: '#f1f5f9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#475569',
              transition: 'background 0.2s'
            }}
            title="敷地図面やCAD、写真を添付"
          >
            <Paperclip size={18} />
          </button>

          <input
            type="text"
            placeholder="メッセージを入力（敷地の写真・CAD図面も送れます）"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            style={{
              flex: 1,
              padding: '10px 14px',
              borderRadius: 20,
              border: '1px solid #cbd5e1',
              fontSize: 14,
              outline: 'none',
              background: '#f8fafc'
            }}
          />

          <button
            type="submit"
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: (inputText.trim() || selectedFile) ? 'var(--color-primary)' : '#cbd5e1',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
              cursor: (inputText.trim() || selectedFile) ? 'pointer' : 'default'
            }}
            disabled={!inputText.trim() && !selectedFile}
          >
            <Send size={18} />
          </button>
        </form>
        </>
        )}
      </div>


      {/* 高解像度画像プレビューモーダル */}
      {previewImage && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.9)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000,
          padding: 20
        }} onClick={() => setPreviewImage(null)}>
          <div style={{ position: 'relative', maxWidth: '90%', maxHeight: '90%' }} onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setPreviewImage(null)}
              style={{
                position: 'absolute',
                top: -40,
                right: 0,
                color: '#fff',
                background: 'none',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              <X size={28} />
            </button>
            <img src={previewImage} alt="AIパースプレビュー" style={{ maxWidth: '100%', maxHeight: '80vh', borderRadius: 8 }} />
            <div style={{ textAlign: 'center', marginTop: 12 }}>
              <a
                href={previewImage}
                download="ai-garage-perspective.png"
                className="btn-accent"
                style={{ display: 'inline-flex', padding: '10px 20px', fontSize: 14 }}
              >
                <Download size={16} />
                <span>画像をダウンロード保存</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
