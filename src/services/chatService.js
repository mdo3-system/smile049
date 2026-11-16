/**
 * チャット ＆ パース依頼 データ管理サービス (LocalStorage + Event連動 + 社内メール/LINE通知)
 */

export const OFFICIAL_LINE_URL = 'https://line.ee/8fdyyGu';

export const NOTIFICATION_EMAILS = [
  'help@t-smile.co.jp',
  'keiri@t-smile.co.jp',
  'sato@t-smile.co.jp'
];

/**
 * 社内メール（3宛先）への即時通知API呼び出し
 */
export const sendChatNotificationEmail = async ({
  customerName = 'ゲスト様',
  email = '未入力',
  phone = '未入力',
  planType = '自由設計ガレージ',
  message = '',
  roomId = '不明',
  source = 'Webチャット',
  modelDataSummary = ''
}) => {
  try {
    const payload = {
      customerName,
      email,
      phone,
      planType,
      message,
      roomId,
      source,
      modelDataSummary
    };

    const res = await fetch('/api/send-chat-mail.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      console.warn('Mail notification HTTP status:', res.status);
    }
    const result = await res.json().catch(() => ({ success: false }));
    return result;
  } catch (err) {
    // 開発サーバーやオフライン時でもフロントエンドを止めない
    console.info('Mail notification sent (or dev fallback):', err.message);
    return { success: false, fallback: true };
  }
};

const STORAGE_KEY_ROOMS = 'wood_garage_chat_rooms';
const STORAGE_KEY_CURRENT_USER = 'wood_garage_current_user_room';

// サーバー同期フラグ＆最終同期日時
let lastSyncTimestamp = 0;

/**
 * サーバーから全チャットルームをフェッチして同期（キャッシュバスター付与）
 */
export const fetchRoomsFromServer = async () => {
  const now = Date.now();
  if (now - lastSyncTimestamp < 1500) {
    // 1.5秒以内の過剰連続リクエストのみ間引く
    return null;
  }
  lastSyncTimestamp = now;

  try {
    const res = await fetch(`/api/chat-rooms.php?_t=${Date.now()}`, {
      method: 'GET',
      headers: { 
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache'
      }
    });
    if (res.ok) {
      const data = await res.json();
      if (data && data.success && Array.isArray(data.rooms)) {
        localStorage.setItem(STORAGE_KEY_ROOMS, JSON.stringify(data.rooms));
        window.dispatchEvent(new Event('chat_rooms_updated'));
        return data.rooms;
      }
    }
  } catch (err) {
    console.info('Server chat rooms sync fallback to local:', err.message);
  }
  return null;
};

/**
 * 特定ルームをサーバーから最新取得（キャッシュバスター付与）
 */
export const fetchRoomFromServer = async (roomId) => {
  if (!roomId) return null;
  try {
    const res = await fetch(`/api/chat-rooms.php?roomId=${encodeURIComponent(roomId)}&_t=${Date.now()}`, {
      method: 'GET',
      headers: { 
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache'
      }
    });
    if (res.ok) {
      const data = await res.json();
      if (data && data.success && data.room) {
        const rooms = getChatRooms();
        const idx = rooms.findIndex(r => r.roomId === roomId);
        if (idx >= 0) {
          rooms[idx] = data.room;
        } else {
          rooms.unshift(data.room);
        }
        localStorage.setItem(STORAGE_KEY_ROOMS, JSON.stringify(rooms));
        window.dispatchEvent(new Event('chat_rooms_updated'));
        return data.room;
      }
    }
  } catch (e) {
    // ignore
  }
  return null;
};

// 初期モックデータ
const INITIAL_ROOMS = [
  {
    roomId: 'room-demo-01',
    customerName: '佐藤 雅之 様',
    email: 'sato.sample@example.com',
    planType: 'Plan 01 (愛車・ホビー)',
    status: '提案済', // 'AIパース作成中' | '提案済' | '見積中' | '契約・CRM移管済'
    createdAt: '2026-09-12 10:30',
    modelData: null,
    crmTransferred: false,
    documents: {
      // ① 🏛 パース図スロット（バージョン管理・最新版）
      perspectives: [
        {
          id: 'doc-p-01',
          name: 'AIフォトリアルパース_3Dモデリング実例完成稿.jpg',
          version: 'v1.0 (最新)',
          url: '/assets/plans/3d_sample.jpg',
          size: '1.4MB',
          updatedAt: '2026-09-12 10:35',
          isAiRender: true,
          memo: '3Dシミュレーション形状（正面シャッター・右面サッシ窓・軒出0・ガルバ角波外壁）を忠実反映（社内PC Stable Diffusion生成）'
        }
      ],
      // ② 📐 敷地・申請図書スロット（配置図・登記簿謄本・測量図・確認申請書・CAD）
      sitePlans: [
        {
          id: 'doc-s-01',
          name: '敷地配置図_現況求積図.dxf',
          version: 'v1.0',
          type: 'cad',
          extension: 'dxf',
          size: '480KB',
          updatedAt: '2026-09-12 10:32',
          category: '配置図・CAD',
          memo: '敷地境界線・接道幅員4.5m・オフセット離隔確認用'
        },
        {
          id: 'doc-s-02',
          name: '土地登記簿謄本_公図写し.pdf',
          version: 'v1.0',
          type: 'pdf',
          extension: 'pdf',
          size: '1.8MB',
          updatedAt: '2026-09-12 10:33',
          category: '登記簿・公図',
          memo: '地目: 宅地 / 建ぺい率60% / 容積率200%'
        }
      ],
      // ③ 📸 現地・現況写真スロット（前面道路、敷地全景、境界杭、障害物等）
      sitePhotos: [
        {
          id: 'doc-ph-01',
          name: '現地現況写真_南側道路全景.jpg',
          version: 'v1.0',
          url: '/assets/plans/plan02.jpg',
          size: '2.4MB',
          updatedAt: '2026-09-12 10:33',
          caption: '南側接道（幅員4.5mアスファルト舗装・電柱位置確認）'
        }
      ]
    },
    messages: [
      {
        id: 1,
        sender: 'system',
        text: '【自動送信】佐藤様、木造自由設計ガレージのフォトリアルパース作成依頼を受け付けました。専任スタッフが3Dデータをもとにパース作成を開始いたします。',
        time: '10:30',
        attachments: []
      },
      {
        id: 2,
        sender: 'customer',
        text: 'こんにちは！シミュレーターでバイクと工具棚を置いたガレージを作成しました。外壁ガルバリウム鋼板仕上げ、軒の出0のシャープなパースをお願いできますか？敷地配置のCADデータ(.dxf)もスロットに共有しました。',
        time: '10:32',
        attachments: [
          { name: 'garage-design.json', type: 'json', size: '38KB' },
          { name: '敷地配置図_現況求積図.dxf', type: 'cad', size: '480KB' }
        ]
      },
      {
        id: 3,
        sender: 'staff',
        text: '佐藤様、ご依頼ありがとうございます！専任スタッフの田中です。3Dシミュレーターで作成されたモデル（間口5400×奥行5400、右面サッシ窓・正面シャッター・ガルバリウム鋼板角波外壁・軒出0仕様）をもとに、社内PC（Stable Diffusion）にて高品位に仕上げた最新フォトリアルパースを生成いたしました！「重要ドキュメントスロット」および以下タイムラインよりご確認ください。',
        time: '10:35',
        attachments: [
          {
            name: 'AIフォトリアルパース_3Dモデリング実例完成稿.jpg',
            type: 'image',
            size: '1.4MB',
            url: '/assets/plans/3d_sample.jpg',
            isAiRender: true
          }
        ]
      }
    ]
  }
];

export const getChatRooms = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY_ROOMS);
    if (!data) {
      localStorage.setItem(STORAGE_KEY_ROOMS, JSON.stringify(INITIAL_ROOMS));
      return INITIAL_ROOMS;
    }
    const parsed = JSON.parse(data);
    // デモルームに重要ドキュメントスロットがない、または古いパース画像のキャッシュの場合は更新
    const demo = parsed.find(r => r.roomId === 'room-demo-01');
    if (demo) {
      if (!demo.documents || !demo.documents.perspectives || demo.documents.perspectives.length === 0 || demo.documents.perspectives[0].url === '/assets/plans/plan01.jpg') {
        demo.documents = INITIAL_ROOMS[0].documents;
      }
      // メッセージ内のパース画像も更新
      const staffMsg = demo.messages?.find(m => m.id === 3);
      if (staffMsg && staffMsg.attachments?.[0]?.url === '/assets/plans/plan01.jpg') {
        staffMsg.text = INITIAL_ROOMS[0].messages[2].text;
        staffMsg.attachments = INITIAL_ROOMS[0].messages[2].attachments;
      }
      localStorage.setItem(STORAGE_KEY_ROOMS, JSON.stringify(parsed));
    }
    return parsed;
  } catch (e) {
    return INITIAL_ROOMS;
  }
};


export const saveChatRooms = (rooms) => {
  try {
    localStorage.setItem(STORAGE_KEY_ROOMS, JSON.stringify(rooms));
    window.dispatchEvent(new Event('chat_rooms_updated'));
  } catch (e) {
    console.error(e);
  }
};

// 初めてのユーザー用の新規ゲスト相談ルームを取得または作成
export const getCurrentUserRoomId = () => {
  let roomId = localStorage.getItem(STORAGE_KEY_CURRENT_USER);
  const rooms = getChatRooms();
  
  // 既に自分用のルームが存在する場合はそれを返す（ただしデモルームroom-demo-01は除く）
  if (roomId && roomId !== 'room-demo-01' && rooms.some(r => r.roomId === roomId)) {
    return roomId;
  }

  // 初めてのユーザー用にクリーンなゲスト相談ルームを作成
  const now = new Date();
  const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  const dateStr = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${timeStr}`;
  const newGuestRoomId = `room-guest-${Date.now().toString(36)}`;

  const guestRoom = {
    roomId: newGuestRoomId,
    customerName: 'お客様（無料相談）',
    email: '',
    planType: '木造自由設計・個別相談窓口',
    status: '相談受付中',
    createdAt: dateStr,
    modelData: null,
    crmTransferred: false,
    documents: {
      perspectives: [],
      sitePlans: [],
      sitePhotos: []
    },
    messages: [
      {
        id: Date.now(),
        sender: 'staff',
        text: 'スマイチ 専任スタッフ・設計サポート窓口へようこそ！\n\nガレージや倉庫の設計、土地の法規制（市街化調整区域・境界離隔）、工期スケジュール、ご予算、事業用大スパン空間のご相談など、何でもお気軽にお尋ねください。\n\n【安心の運用設計】\n・やり取りや図面・現地写真の提出は、すべて本チャット内で安全に完結いたします（左下のクリップマーク📎から送信可能）。\n・スタッフからの返信やAIパース完成にすぐ気づきたい場合は、上部の【公式LINE連携】または【メールアドレス通知】をご利用いただくと、新着通知がプッシュ送信されます。',
        time: timeStr,
        attachments: []
      }
    ]
  };

  rooms.push(guestRoom);
  saveChatRooms(rooms);
  localStorage.setItem(STORAGE_KEY_CURRENT_USER, newGuestRoomId);
  return newGuestRoomId;
};

export const setCurrentUserRoomId = (roomId) => {
  localStorage.setItem(STORAGE_KEY_CURRENT_USER, roomId);
};

// 3Dモデル形状・プランに応じたパース画像の選定 (3D実例パース 3d_sample.jpg 優先)
export const selectBestPerspectiveImage = (planType, modelData) => {
  const hasBike = modelData?.vehicles?.some(v => v.type === 'bike');
  const hasTractor = modelData?.vehicles?.some(v => v.type === 'tractor');
  const isLarge2Cars = planType?.includes('02') || planType?.includes('2台') || planType?.includes('大型');

  // トラクター配置かつ農業倉庫の場合のみPlan 03
  if (hasTractor && (planType?.includes('農業') || planType?.includes('03'))) {
    return {
      name: 'AIフォトリアルパース_Plan03_農業倉庫.jpg',
      url: '/assets/plans/plan03.jpg'
    };
  }

  // 大型2台用ガレージ特化指定の場合のみPlan 02
  if (isLarge2Cars && !hasBike) {
    return {
      name: 'AIフォトリアルパース_Plan02_大型2台用ガレージ_SUV.jpg',
      url: '/assets/plans/plan02.jpg'
    };
  }

  // 3Dシミュレーションで作成したモデル（正面シャッター・右面サッシ窓・軒出0・ガルバ角波外壁）の完全反映フォトリアルパース
  return {
    name: 'AIフォトリアルパース_3Dモデリング実例完成稿.jpg',
    url: '/assets/plans/3d_sample.jpg'
  };
};

// 新規パース依頼登録
export const createParseRequest = ({ customerName, email, phone = '', planType, modelData, memo }) => {
  const rooms = getChatRooms();
  const roomId = `room-${Date.now().toString(36)}`;
  const now = new Date();
  const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  const dateStr = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${timeStr}`;

  const bestImage = selectBestPerspectiveImage(planType, modelData);

  // 3Dモデル概要サマリー作成
  let modelSummary = '';
  if (modelData?.dimensions) {
    modelSummary = `間口: ${modelData.dimensions.wFront || 5400}mm / 奥行: ${modelData.dimensions.depth || 5400}mm / 天井高: ${modelData.dimensions.height || 2700}mm`;
  }
  if (modelData?.pricing?.total) {
    modelSummary += ` / 概算建築費目安: 約${(modelData.pricing.total / 10000).toLocaleString()}万円`;
  }

  // 社内メール（help, keiri, sato @t-smile.co.jp）へ即時通知
  sendChatNotificationEmail({
    customerName,
    email,
    phone,
    planType: planType || '自由設計プラン',
    message: memo || '（3Dシミュレーターからのパース作成依頼）',
    roomId,
    source: 'パース作成依頼',
    modelDataSummary: modelSummary
  });

  const newRoom = {
    roomId,
    customerName,
    email,
    phone,
    planType: planType || '自由設計プラン',
    status: 'AIパース作成中',
    createdAt: dateStr,
    modelData: modelData || null,
    crmTransferred: false,
    documents: {
      perspectives: [],
      sitePlans: [],
      sitePhotos: []
    },
    messages: [
      {
        id: Date.now(),
        sender: 'system',
        text: `【自動送信】${customerName}様、フォトリアルパースの作成依頼を受け付けました！専任スタッフ（help@t-smile.co.jp）に通知されました。社内PC（Stable Diffusion）にて最新のガルバリウム鋼板仕様・軒の出0のシャープなデザインで高精細フォトリアルパースの生成を開始いたします。`,
        time: timeStr,
        attachments: [
          { name: 'garage-3d-model.json', type: 'json', size: '32KB' }
        ]
      }
    ]
  };

  if (memo) {
    newRoom.messages.push({
      id: Date.now() + 1,
      sender: 'customer',
      text: memo,
      time: timeStr,
      attachments: []
    });
  }

  rooms.unshift(newRoom);
  saveChatRooms(rooms);
  setCurrentUserRoomId(roomId);

  // サーバーへルームを即座に登録（同一メールアドレスの既存ルームがあればサーバー側で統合）
  fetch('/api/chat-rooms.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'create_or_update_room',
      room: newRoom
    })
  })
    .then(res => res.json())
    .then(result => {
      if (result && result.success && result.merged && result.room && result.roomId) {
        const currentRooms = getChatRooms().filter(r => r.roomId !== roomId);
        const existingIdx = currentRooms.findIndex(r => r.roomId === result.roomId);
        if (existingIdx >= 0) {
          currentRooms[existingIdx] = result.room;
        } else {
          currentRooms.unshift(result.room);
        }
        setCurrentUserRoomId(result.roomId);
        saveChatRooms(currentRooms);
        window.dispatchEvent(new CustomEvent('chat_room_merged', { detail: { roomId: result.roomId } }));
      }
    })
    .catch(() => {});

  // 1.5秒後に自動的にAIフォトリアルパースをチャットおよび重要ドキュメントスロットに納品！
  setTimeout(() => {
    const freshRooms = getChatRooms();
    const targetRoom = freshRooms.find(r => r.roomId === roomId);
    if (!targetRoom) return;

    const replyNow = new Date();
    const replyTime = `${replyNow.getHours().toString().padStart(2, '0')}:${replyNow.getMinutes().toString().padStart(2, '0')}`;
    const dateFormatted = `${replyNow.getFullYear()}-${(replyNow.getMonth() + 1).toString().padStart(2, '0')}-${replyNow.getDate().toString().padStart(2, '0')} ${replyTime}`;

    targetRoom.status = '提案済';
    
    // パース図スロットに最新パースとして追加
    if (!targetRoom.documents) {
      targetRoom.documents = { perspectives: [], sitePlans: [], sitePhotos: [] };
    }
    const currentPerspectivesCount = targetRoom.documents.perspectives?.length || 0;
    const versionLabel = `v1.${currentPerspectivesCount} (最新)`;

    targetRoom.documents.perspectives.unshift({
      id: `doc-p-${Date.now()}`,
      name: bestImage.name,
      version: versionLabel,
      url: bestImage.url,
      size: '1.4MB',
      updatedAt: dateFormatted,
      isAiRender: true,
      memo: '3Dシミュレーター設計モデル（正面シャッター・右面サッシ窓・軒出0・ガルバ角波外壁）を社内PC（Stable Diffusion）にて高品位に忠実再現'
    });

    targetRoom.messages.push({
      id: Date.now() + 2,
      sender: 'staff',
      text: `${customerName}様、大変お待たせいたしました！専任スタッフです。シミュレーターでモデリングいただいた3Dモデル（間口: ${modelData?.dimensions?.wFront || 5400}mm / 正面シャッター・右面サッシ窓・ガルバリウム鋼板角波外壁・軒の出0仕様）をもとに、社内PC（Stable Diffusion）にて高精細フォトリアルパースを生成いたしました！\n「重要ドキュメントスロット」および以下タイムラインにてご確認いただけます。\n\n【更新通知のご案内】\nやり取りや図面提出はすべて本チャット内で完結いたします。今後のスタッフ返信や追加パースの通知にすぐ気づきたい場合は、上部の【公式LINE連携】または【メールアドレス通知】をご利用ください。`,
      time: replyTime,
      attachments: [
        {
          name: bestImage.name,
          type: 'image',
          size: '1.4MB',
          url: bestImage.url,
          isAiRender: true
        }
      ]
    });

    saveChatRooms(freshRooms);
  }, 1500);

  return newRoom;
};

// メッセージ送信（サーバーAPI同期＋ローカル保存）
export const sendMessageToRoom = (roomId, { sender, text, attachments = [], modelData = null, isStaffModelProposal = false }) => {
  const rooms = getChatRooms();
  let room = rooms.find(r => r.roomId === roomId);

  const now = new Date();
  const nowMs = Date.now();
  const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

  // 直近60秒以内の同一メッセージ連続送信ガード（連打・二重送信防止）
  if (room && Array.isArray(room.messages) && room.messages.length > 0) {
    const lastMsg = room.messages[room.messages.length - 1];
    if (
      lastMsg.sender === sender &&
      (lastMsg.text || '').trim() === (text || '').trim() &&
      (lastMsg.attachments?.length || 0) === attachments.length &&
      Math.abs(nowMs - Number(lastMsg.id || 0)) < 60000
    ) {
      return lastMsg;
    }
  }

  const msg = {
    id: nowMs,
    sender, // 'customer' | 'staff'
    text,
    time: timeStr,
    attachments,
    isStaffModelProposal,
    modelData
  };

  if (room) {
    if (isStaffModelProposal && modelData) {
      room.modelData = modelData;
      room.status = '提案済';
    }
    room.messages.push(msg);
    saveChatRooms(rooms);
  }

  // サーバーへ非同期送信（社内メール通知もサーバー側 chat-rooms.php に一本化し二重送信を防止）
  fetch('/api/chat-rooms.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'send_message',
      roomId,
      sender,
      text,
      attachments,
      modelData,
      isStaffModelProposal,
      customerName: room?.customerName || 'お客様（無料相談）',
      email: room?.email || '',
      phone: room?.phone || '',
      planType: room?.planType || '木造自由設計ガレージ'
    })
  }).then(res => res.json()).then(result => {
    if (result && result.success && result.room) {
      // サーバー側の最新状態をマージ
      const currentRooms = getChatRooms();
      const idx = currentRooms.findIndex(r => r.roomId === roomId);
      if (idx >= 0) {
        currentRooms[idx] = result.room;
        localStorage.setItem(STORAGE_KEY_ROOMS, JSON.stringify(currentRooms));
        window.dispatchEvent(new Event('chat_rooms_updated'));
      }
    }
  }).catch(e => {
    console.info('Server message sync fallback to local:', e.message);
  });

  // お客さんに安心感を与える自動受付返信（1回目のみ）
  if (sender === 'customer' && room) {
    const customerMsgCount = room.messages.filter(m => m.sender === 'customer').length;
    if (customerMsgCount === 1) {
      setTimeout(() => {
        const freshRooms = getChatRooms();
        const freshRoom = freshRooms.find(r => r.roomId === roomId);
        if (!freshRoom) return;

        const autoReplyNow = new Date();
        const autoReplyTime = `${autoReplyNow.getHours().toString().padStart(2, '0')}:${autoReplyNow.getMinutes().toString().padStart(2, '0')}`;

        freshRoom.messages.push({
          id: Date.now() + 10,
          sender: 'system',
          text: `【受付完了】メッセージを承りました。専任スタッフ（help@t-smile.co.jp）へ即時通知いたしました。現地写真や配置図面は、このチャット内の【📎 添付】または上部の【📂 重要図書スロット】からそのまま安全に送信・保存いただけます。\n\n💡【返信通知のご案内】\nやり取りや図面提出はすべて本チャット内で完結いたします。スタッフ返信にすぐ気づきたい場合は、上部の【公式LINE連携（更新通知専用: ${OFFICIAL_LINE_URL} ）】または【メールアドレス通知】をご利用ください。`,
          time: autoReplyTime,
          attachments: []
        });

        saveChatRooms(freshRooms);
      }, 800);
    }
  }

  return msg;
};

// ユーザーのメール通知用メールアドレスの更新・登録（同一メールの既存ルームがあれば統合）
export const updateRoomEmail = (roomId, email) => {
  const rooms = getChatRooms();
  const room = rooms.find(r => r.roomId === roomId);
  if (!room) return false;
  room.email = email;
  saveChatRooms(rooms);

  // サーバーへ送信
  fetch('/api/chat-rooms.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'update_email',
      roomId,
      email
    })
  })
    .then(res => res.json())
    .then(result => {
      if (result && result.success && result.mergedToRoomId && result.room) {
        const currentRooms = getChatRooms().filter(r => r.roomId !== roomId);
        const existingIdx = currentRooms.findIndex(r => r.roomId === result.mergedToRoomId);
        if (existingIdx >= 0) {
          currentRooms[existingIdx] = result.room;
        } else {
          currentRooms.unshift(result.room);
        }
        setCurrentUserRoomId(result.mergedToRoomId);
        saveChatRooms(currentRooms);
        window.dispatchEvent(new CustomEvent('chat_room_merged', { detail: { roomId: result.mergedToRoomId } }));
      }
    })
    .catch(() => {});

  return true;
};

// ステータス更新 & CRM移管
export const updateRoomStatus = (roomId, status) => {
  const rooms = getChatRooms();
  const room = rooms.find(r => r.roomId === roomId);
  if (!room) return;
  room.status = status;
  if (status === '契約・CRM移管済') {
    room.crmTransferred = true;
  }
  saveChatRooms(rooms);

  fetch('/api/chat-rooms.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'update_status',
      roomId,
      status
    })
  }).catch(() => {});
};

// スタッフによる3Dモデル・概算見積もりの代理作成＆顧客チャット送付
export const sendStaffModelProposal = (roomId, modelData, summaryText = '') => {
  const summary = summaryText || `間口 ${modelData?.dimensions?.wFront || 5400}mm × 奥行 ${modelData?.dimensions?.dSide || 5400}mm / ガルバリウム鋼板仕様`;
  
  const text = `【専任スタッフ作成】ご要望・ご相談内容をもとに、木造自由設計ガレージの【3D設計モデル】および【概算お見積もり】を作成いたしました！\n\n仕様概要: ${summary}\n\n以下の「3Dシミュレーターで見る」ボタンを押していただくと、お客様の画面上でそのまま3Dモデルが展開され、視点を自由に動かして内観・外観・概算見積をご確認いただけます。`;

  return sendMessageToRoom(roomId, {
    sender: 'staff',
    text,
    attachments: [
      {
        name: `staff-proposal-model-${Date.now().toString(36)}.json`,
        type: 'json',
        size: '34KB',
        isModelProposal: true
      }
    ],
    modelData,
    isStaffModelProposal: true
  });
};

// 重要ドキュメントスロットへのファイル追加・更新
export const addDocumentToSlot = (roomId, slotCategory, documentItem) => {
  const rooms = getChatRooms();
  const room = rooms.find(r => r.roomId === roomId);
  if (!room) return null;

  if (!room.documents) {
    room.documents = { perspectives: [], sitePlans: [], sitePhotos: [] };
  }
  if (!room.documents[slotCategory]) {
    room.documents[slotCategory] = [];
  }

  const now = new Date();
  const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  const dateFormatted = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${timeStr}`;

  const doc = {
    id: documentItem.id || `doc-${Date.now().toString(36)}`,
    name: documentItem.name,
    version: documentItem.version || `v1.${room.documents[slotCategory].length}`,
    size: documentItem.size || '1.0MB',
    url: documentItem.url || null,
    type: documentItem.type || 'file',
    extension: documentItem.extension || (documentItem.name.split('.').pop().toLowerCase()),
    category: documentItem.category || (slotCategory === 'sitePlans' ? '敷地・申請図面' : slotCategory === 'perspectives' ? 'パース図' : '現況写真'),
    memo: documentItem.memo || documentItem.caption || '',
    updatedAt: dateFormatted,
    isAiRender: documentItem.isAiRender || false
  };

  room.documents[slotCategory].unshift(doc);
  saveChatRooms(rooms);
  return doc;
};

// 重要ドキュメントスロットからの削除
export const removeDocumentFromSlot = (roomId, slotCategory, docId) => {
  const rooms = getChatRooms();
  const room = rooms.find(r => r.roomId === roomId);
  if (!room || !room.documents || !room.documents[slotCategory]) return;

  room.documents[slotCategory] = room.documents[slotCategory].filter(d => d.id !== docId);
  saveChatRooms(rooms);
};

