/**
 * src/services/houseKarteService.js
 * 
 * 「マイいえカルテ」会員管理 ＆ パース保存 ＆ 夫婦・家族LINE共有 ＆ 国税庁API学区限定DM連携
 */

const STORAGE_KEY_USER = 'smile049_karte_user';
const STORAGE_KEY_KARTE_ITEMS = 'smile049_karte_items';

// 埼玉県西部の主要学区データ（小学校・中学校）
export const SAITAMA_WEST_SCHOOL_DISTRICTS = [
  { city: '鶴ヶ島市', districts: ['鶴ヶ島第一小学校区', '鶴ヶ島第二小学校区', '新町小学校区', '杉下小学校区', '藤小学校区', '南小学校区 (南中)', '栄小学校区'] },
  { city: '坂戸市', districts: ['坂戸小学校区 (坂戸中)', '坂戸中央小学校区', '千代田小学校区 (千代田中)', '片柳小学校区', '三芳野小学校区', '勝呂小学校区', '入西小学校区', '浅羽野小学校区'] },
  { city: '川越市', districts: ['川越第一小学校区 (川越第一中)', '中央小学校区', '仙波小学校区', '霞ヶ関小学校区', '霞ヶ関南小学校区 (川越西中)', '霞ヶ関東小学校区', '大東東小学校区', '南古谷小学校区'] },
  { city: '比企郡鳩山町', districts: ['鳩山小学校区 (鳩山中)', '亀井小学校区'] },
  { city: '入間郡毛呂山町', districts: ['毛呂山小学校区 (毛呂山中)', '川角小学校区 (川角中)', '泉野小学校区'] },
  { city: '入間郡越生町', districts: ['越生小学校区 (越生中)', '梅園小学校区'] },
  { city: '東松山市', districts: ['松山第一小学校区 (松山中)', '松山第二小学校区', '新明小学校区', '青野小学校区', '高坂小学校区 (白山中)'] },
  { city: '日高市', districts: ['高麗川小学校区 (高麗川中)', '高萩小学校区 (高萩中)', '高麗小学校区'] },
  { city: '狭山市', districts: ['狭山台小学校区', '入間川小学校区', '入間川東小学校区', '柏原小学校区'] }
];

export const houseKarteService = {
  // 登録ユーザー情報の取得
  getUser() {
    try {
      const data = localStorage.getItem(STORAGE_KEY_USER);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Failed to load user', e);
      return null;
    }
  },

  // ユーザー登録・更新（無料会員・何度でも使い放題・家族共有ID自動付与）
  saveUser(userData) {
    try {
      const familyCode = userData.familyShareCode || 'SM-' + Math.random().toString(36).substring(2, 8).toUpperCase();
      const fullData = {
        ...userData,
        familyShareCode: familyCode,
        registeredAt: userData.registeredAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        plan: 'free_unlimited'
      };
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(fullData));
      return fullData;
    } catch (e) {
      console.error('Failed to save user', e);
      return null;
    }
  },

  // いえカルテ（生成パース一覧）取得
  getKarteItems() {
    try {
      const data = localStorage.getItem(STORAGE_KEY_KARTE_ITEMS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Failed to load karte items', e);
      return [];
    }
  },

  // いえカルテにパースを保存
  saveKarteItem(item) {
    try {
      const items = this.getKarteItems();
      const newItem = {
        id: 'karte_' + Date.now(),
        createdAt: new Date().toISOString(),
        sceneId: item.sceneId,
        sceneName: item.sceneName,
        categoryName: item.categoryName,
        imageUrl: item.imageUrl,
        source3dUrl: item.source3dUrl || null,
        prompt: item.prompt,
        controlnet: item.controlnet,
        denoising: item.denoising,
        floor: item.floor || '1F',
        planName: item.planName || 'マイホーム計画',
        notes: item.notes || ''
      };
      items.unshift(newItem);
      localStorage.setItem(STORAGE_KEY_KARTE_ITEMS, JSON.stringify(items));
      return newItem;
    } catch (e) {
      console.error('Failed to save karte item', e);
      return null;
    }
  },

  // いえカルテから削除
  deleteKarteItem(itemId) {
    try {
      const items = this.getKarteItems().filter(i => i.id !== itemId);
      localStorage.setItem(STORAGE_KEY_KARTE_ITEMS, JSON.stringify(items));
      return true;
    } catch (e) {
      console.error('Failed to delete karte item', e);
      return false;
    }
  },

  // LINE家族共有用 URLの生成
  generateLineShareUrl(user, currentItem = null) {
    const origin = window.location.origin;
    const shareCode = user?.familyShareCode || 'FAMILY';
    const area = user?.preferredArea || '埼玉西部';
    const school = user?.schoolDistrict ? `【学区:${user.schoolDistrict}】` : '';
    
    let text = `【マイいえカルテ共有】\n家族で作ったリノベ＆ガレージ完成予想パースを共有します！\n希望エリア: ${area} ${school}\n家族共有コード: ${shareCode}\n`;
    if (currentItem) {
      text += `最新パース: ${currentItem.sceneName}\n`;
    }
    text += `確認・編集はこちら: ${origin}/eie?family_code=${shareCode}`;

    return `https://line.me/R/msg/text/?${encodeURIComponent(text)}`;
  },

  // 国税庁法人番号API連携 ＆ 学区限定近隣不動産業者DM紹介依頼データの準備
  generateNtaAgencyDmRequest(user) {
    if (!user) return null;
    const targetArea = user.preferredArea || '鶴ヶ島市';
    const school = user.schoolDistrict || '指定なし（市内全域）';

    return {
      requestId: 'dm_req_' + Date.now(),
      targetArea,
      schoolDistrict: school,
      cityCode: targetArea.includes('鶴ヶ島') ? '11241' : targetArea.includes('川越') ? '11201' : '11200',
      ntaApiEndpoint: 'https://api.houjin-bangou.nta.go.jp/4/name',
      searchIndustry: '不動産仲介業・宅地建物取引業',
      userPreferenceSummary: {
        budget: user.budget || '2,500万円前後',
        propertyType: user.propertyType || '中古戸建て購入＋リノベセット',
        schoolDistrictConstraint: school,
        garageRequirement: user.garageRequirement || '必要（1〜2台用）',
        memo: user.notes || ''
      },
      status: 'ready_for_dm_dispatch',
      createdDate: new Date().toLocaleDateString('ja-JP')
    };
  },

  // 見積もり・現地調査依頼の取得
  getEstimateRequests() {
    try {
      const data = localStorage.getItem('smile049_estimate_requests');
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Failed to load estimate requests', e);
      return [];
    }
  },

  // 見積もり・現地調査依頼の保存（パース画像・図面・現況写真・希望日時2〜3候補）
  saveEstimateRequest(requestData) {
    try {
      const requests = this.getEstimateRequests();
      const newRequest = {
        id: 'est_' + Date.now(),
        createdAt: new Date().toISOString(),
        status: 'pending_confirmation', // 専任アドバイザー確認中
        ...requestData
      };
      requests.unshift(newRequest);
      localStorage.setItem('smile049_estimate_requests', JSON.stringify(requests));
      return newRequest;
    } catch (e) {
      console.error('Failed to save estimate request', e);
      return null;
    }
  }
};
