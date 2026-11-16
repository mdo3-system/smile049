<?php
/**
 * スマイチ (smile049.jp)
 * チャットルーム ＆ メッセージ サーバー同期 API
 * 
 * エックスサーバー上で顧客端末と社内管理画面のデータをリアルタイム同期
 */

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$DATA_DIR = __DIR__ . '/data';
if (!is_dir($DATA_DIR)) {
    @mkdir($DATA_DIR, 0755, true);
}
$DATA_FILE = $DATA_DIR . '/chat_rooms.json';

// 初期デモデータ
$INITIAL_ROOMS = [
    [
        'roomId' => 'room-demo-01',
        'customerName' => '佐藤 雅之 様',
        'email' => 'sato.sample@example.com',
        'phone' => '090-0000-0000',
        'planType' => 'Plan 01 (愛車・ホビー)',
        'status' => '提案済',
        'createdAt' => '2026-09-12 10:30',
        'modelData' => null,
        'crmTransferred' => false,
        'documents' => [
            'perspectives' => [
                [
                    'id' => 'doc-p-01',
                    'name' => 'AIフォトリアルパース_3Dモデリング実例完成稿.jpg',
                    'version' => 'v1.0 (最新)',
                    'url' => '/assets/plans/3d_sample.jpg',
                    'size' => '1.4MB',
                    'updatedAt' => '2026-09-12 10:35',
                    'isAiRender' => true,
                    'memo' => '3Dシミュレーション形状（正面シャッター・右面サッシ窓・軒出0・ガルバ角波外壁）を忠実反映（社内PC Stable Diffusion生成）'
                ]
            ],
            'sitePlans' => [
                [
                    'id' => 'doc-s-01',
                    'name' => '敷地配置図_現況求積図.dxf',
                    'version' => 'v1.0',
                    'type' => 'cad',
                    'extension' => 'dxf',
                    'size' => '480KB',
                    'updatedAt' => '2026-09-12 10:32',
                    'category' => '配置図・CAD',
                    'memo' => '敷地境界線・接道幅員4.5m・オフセット離隔確認用'
                ]
            ],
            'sitePhotos' => [
                [
                    'id' => 'doc-ph-01',
                    'name' => '現地現況写真_南側道路全景.jpg',
                    'version' => 'v1.0',
                    'url' => '/assets/plans/plan02.jpg',
                    'size' => '2.4MB',
                    'updatedAt' => '2026-09-12 10:33',
                    'caption' => '南側接道（幅員4.5mアスファルト舗装・電柱位置確認）'
                ]
            ]
        ],
        'messages' => [
            [
                'id' => 1,
                'sender' => 'system',
                'text' => '【自動送信】佐藤様、木造自由設計ガレージのフォトリアルパース作成依頼を受け付けました。専任スタッフが3Dデータをもとにパース作成を開始いたします。',
                'time' => '10:30',
                'attachments' => []
            ],
            [
                'id' => 2,
                'sender' => 'customer',
                'text' => 'こんにちは！シミュレーターでバイクと工具棚を置いたガレージを作成しました。外壁ガルバリウム鋼板仕上げ、軒の出0のシャープなパースをお願いできますか？敷地配置のCADデータ(.dxf)もスロットに共有しました。',
                'time' => '10:32',
                'attachments' => [
                    ['name' => 'garage-design.json', 'type' => 'json', 'size' => '38KB'],
                    ['name' => '敷地配置図_現況求積図.dxf', 'type' => 'cad', 'size' => '480KB']
                ]
            ],
            [
                'id' => 3,
                'sender' => 'staff',
                'text' => '佐藤様、ご依頼ありがとうございます！専任スタッフの田中です。3Dシミュレーターで作成されたモデルをもとに最新フォトリアルパースを生成いたしました！スロットよりご確認ください。',
                'time' => '10:35',
                'attachments' => [
                    [
                        'name' => 'AIフォトリアルパース_3Dモデリング実例完成稿.jpg',
                        'type' => 'image',
                        'size' => '1.4MB',
                        'url' => '/assets/plans/3d_sample.jpg',
                        'isAiRender' => true
                    ]
                ]
            ]
        ]
    ]
];

// ファイル読み込み（排他ロック対応）
function loadRoomsData($filePath, $defaultRooms) {
    if (!file_exists($filePath)) {
        saveRoomsData($filePath, $defaultRooms);
        return $defaultRooms;
    }
    $fp = fopen($filePath, 'r');
    if (!$fp) return $defaultRooms;
    flock($fp, LOCK_SH);
    $content = stream_get_contents($fp);
    flock($fp, LOCK_UN);
    fclose($fp);

    $json = json_decode($content, true);
    if (!is_array($json)) {
        return $defaultRooms;
    }
    return $json;
}

// ファイル保存（排他ロック対応）
function saveRoomsData($filePath, $rooms) {
    $fp = fopen($filePath, 'c+');
    if (!$fp) return false;
    flock($fp, LOCK_EX);
    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($rooms, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
    fflush($fp);
    flock($fp, LOCK_UN);
    fclose($fp);
    @chmod($filePath, 0666);
    return true;
}

// 社内メール送信ヘルパー
function notifyStaffByMail($customerName, $email, $phone, $planType, $message, $roomId, $source = 'Webチャット') {
    $recipients = ['help@t-smile.co.jp', 'keiri@t-smile.co.jp', 'sato@t-smile.co.jp'];
    $to = implode(', ', $recipients);
    $subject = "【スマイチWeb】{$customerName}様から{$source}が届きました (Room: {$roomId})";
    
    $now = date('Y-m-d H:i:s');
    $body = "【スマイチ Webチャット・相談着信通知】\n\n"
          . "■ 顧客情報\n"
          . "・お名前: {$customerName} 様\n"
          . "・メール: {$email}\n"
          . "・電話番号: {$phone}\n"
          . "・プラン: {$planType}\n"
          . "・ルームID: {$roomId}\n"
          . "・着信経路: {$source}\n"
          . "・受付日時: {$now}\n\n"
          . "■ 送信内容 / メッセージ\n"
          . "----------------------------------------\n"
          . "{$message}\n"
          . "----------------------------------------\n\n"
          . "■ 管理画面URL（ログインして返信・パース作成が可能です）\n"
          . "https://smile049.jp/#staff-admin\n"
          . "（共通パスコード: smile049）\n\n"
          . "※本メールはスマイチWebシステムからの自動送信です。";

    $headers = [
        'From' => 'スマイチ自動通知 <noreply@smile049.jp>',
        'Reply-To' => ($email !== '未入力' && filter_var($email, FILTER_VALIDATE_EMAIL)) ? $email : 'help@t-smile.co.jp',
        'X-Mailer' => 'PHP/' . phpversion(),
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => '8bit'
    ];
    $headerStr = '';
    foreach ($headers as $k => $v) {
        $headerStr .= "{$k}: {$v}\r\n";
    }
    mb_language('Japanese');
    mb_internal_encoding('UTF-8');
    @mb_send_mail($to, $subject, $body, $headerStr);
}

// お客様宛メール送信ヘルパー（スタッフ返信時）
function notifyCustomerByMail($customerEmail, $customerName, $message, $roomId) {
    if (empty($customerEmail) || $customerEmail === '未入力' || !filter_var($customerEmail, FILTER_VALIDATE_EMAIL)) {
        return;
    }
    $to = $customerEmail;
    $subject = "【スマイチ】専任スタッフより新着メッセージ・パースが届きました";
    
    $chatUrl = "https://smile049.jp/#chat-room?roomId=" . urlencode($roomId);
    $body = "{$customerName} 様\n\n"
          . "いつもスマイチをご利用いただき、誠にありがとうございます。\n"
          . "木造自由設計ガレージ 専任スタッフより、専用チャットに新着メッセージが届きました。\n\n"
          . "■ スタッフからのメッセージ\n"
          . "----------------------------------------\n"
          . "{$message}\n"
          . "----------------------------------------\n\n"
          . "▼ 以下のリンクより、3Dモデル・パース・お見積もりの確認やご返信が可能です\n"
          . "{$chatUrl}\n\n"
          . "※やり取りや図面・写真の提出は、すべて上記専用チャット内で安全に完結いたします。\n"
          . "※本メールに心当たりがない場合は、お手数ですが破棄をお願い申し上げます。\n\n"
          . "----------------------------------------\n"
          . "株式会社 住ま居る / スマイチ設計サポート窓口\n"
          . "公式サイト: https://smile049.jp/\n"
          . "お問い合わせ: help@t-smile.co.jp\n"
          . "公式LINE: https://line.ee/8fdyyGu\n"
          . "----------------------------------------";

    $headers = [
        'From' => 'スマイチ専任スタッフ <help@t-smile.co.jp>',
        'Reply-To' => 'help@t-smile.co.jp',
        'X-Mailer' => 'PHP/' . phpversion(),
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => '8bit'
    ];
    $headerStr = '';
    foreach ($headers as $k => $v) {
        $headerStr .= "{$k}: {$v}\r\n";
    }
    mb_language('Japanese');
    mb_internal_encoding('UTF-8');
    @mb_send_mail($to, $subject, $body, $headerStr);
}

$rooms = loadRoomsData($DATA_FILE, $INITIAL_ROOMS);

// ==================== GET 要求処理 ====================
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $reqRoomId = trim($_GET['roomId'] ?? '');
    if ($reqRoomId !== '') {
        foreach ($rooms as $r) {
            if ($r['roomId'] === $reqRoomId) {
                echo json_encode(['success' => true, 'room' => $r], JSON_UNESCAPED_UNICODE);
                exit;
            }
        }
        echo json_encode(['success' => false, 'error' => 'Room not found'], JSON_UNESCAPED_UNICODE);
        exit;
    }
    // 全件取得
    echo json_encode(['success' => true, 'rooms' => $rooms], JSON_UNESCAPED_UNICODE);
    exit;
}

// ==================== POST 要求処理 ====================
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $raw = file_get_contents('php://input');
    $payload = json_decode($raw, true);
    if (!$payload) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Invalid JSON']);
        exit;
    }

    $action = $payload['action'] ?? 'save_room';
    $roomId = trim($payload['roomId'] ?? '');

    if ($action === 'create_or_update_room') {
        $newRoom = $payload['room'] ?? null;
        if (!$newRoom || empty($newRoom['roomId'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'Invalid room data']);
            exit;
        }

        $foundIndex = -1;
        foreach ($rooms as $idx => $r) {
            if ($r['roomId'] === $newRoom['roomId']) {
                $foundIndex = $idx;
                break;
            }
        }

        // roomId が一致しない場合でも、同一メールアドレスの既存ルームがあれば統合（名寄せ）
        $mergedByEmail = false;
        $newEmail = strtolower(trim($newRoom['email'] ?? ''));
        if ($foundIndex < 0 && $newEmail !== '' && $newEmail !== '未入力') {
            foreach ($rooms as $idx => $r) {
                $rEmail = strtolower(trim($r['email'] ?? ''));
                if ($rEmail !== '' && $rEmail === $newEmail) {
                    $foundIndex = $idx;
                    $mergedByEmail = true;
                    break;
                }
            }
        }

        if ($foundIndex >= 0) {
            $existing = $rooms[$foundIndex];
            if ($mergedByEmail) {
                // 既存ルームへ新規メッセージと最新モデル情報を追記・統合
                $existingMsgs = $existing['messages'] ?? [];
                $incomingMsgs = $newRoom['messages'] ?? [];
                foreach ($incomingMsgs as $im) {
                    $existingMsgs[] = $im;
                }
                $rooms[$foundIndex]['messages'] = $existingMsgs;
                if (!empty($newRoom['customerName']) && strpos($newRoom['customerName'], 'お客様（無料相談）') === false) {
                    $rooms[$foundIndex]['customerName'] = $newRoom['customerName'];
                }
                if (!empty($newRoom['phone'])) {
                    $rooms[$foundIndex]['phone'] = $newRoom['phone'];
                }
                if (!empty($newRoom['modelData'])) {
                    $rooms[$foundIndex]['modelData'] = $newRoom['modelData'];
                }
                if (!empty($newRoom['planType'])) {
                    $rooms[$foundIndex]['planType'] = $newRoom['planType'];
                }
            } else {
                // 同一roomIdの更新
                $rooms[$foundIndex] = array_merge($existing, $newRoom);
            }
            $resultRoomId = $rooms[$foundIndex]['roomId'];
        } else {
            // 新規ルームを先頭に追加
            array_unshift($rooms, $newRoom);
            $resultRoomId = $newRoom['roomId'];
        }

        saveRoomsData($DATA_FILE, $rooms);
        echo json_encode([
            'success' => true,
            'roomId' => $resultRoomId,
            'merged' => $mergedByEmail,
            'room' => $rooms[$foundIndex >= 0 ? $foundIndex : 0]
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    if ($action === 'send_message') {
        if (empty($roomId)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'roomId is required']);
            exit;
        }

        $sender = $payload['sender'] ?? 'customer';
        $text = trim($payload['text'] ?? '');
        $attachments = $payload['attachments'] ?? [];
        $modelData = $payload['modelData'] ?? null;
        $isStaffModelProposal = !empty($payload['isStaffModelProposal']);

        $targetIndex = -1;
        foreach ($rooms as $idx => $r) {
            if ($r['roomId'] === $roomId) {
                $targetIndex = $idx;
                break;
            }
        }

        // もしルームがまだサーバーになければ初期生成
        if ($targetIndex < 0) {
            $nowTime = date('H:i');
            $newGuest = [
                'roomId' => $roomId,
                'customerName' => $payload['customerName'] ?? 'お客様（無料相談）',
                'email' => $payload['email'] ?? '',
                'phone' => $payload['phone'] ?? '',
                'planType' => $payload['planType'] ?? '木造自由設計・個別相談窓口',
                'status' => '相談受付中',
                'createdAt' => date('Y-m-d H:i'),
                'modelData' => $modelData,
                'crmTransferred' => false,
                'documents' => [
                    'perspectives' => [],
                    'sitePlans' => [],
                    'sitePhotos' => []
                ],
                'messages' => []
            ];
            array_unshift($rooms, $newGuest);
            $targetIndex = 0;
        }

        $now = date('H:i');
        $msgId = (int)(microtime(true) * 1000);

        // 重複送信ガード（同一ルーム内で直近60秒以内に同じ送信者・同じ文面・同じ添付数の場合はスキップ）
        $existingMessages = $rooms[$targetIndex]['messages'] ?? [];
        if (!empty($existingMessages)) {
            $lastMsg = end($existingMessages);
            $lastId = (int)($lastMsg['id'] ?? 0);
            $lastSender = $lastMsg['sender'] ?? '';
            $lastText = trim($lastMsg['text'] ?? '');
            $lastAttachCount = count($lastMsg['attachments'] ?? []);
            if ($lastSender === $sender && $lastText === $text && $lastAttachCount === count($attachments) && ($msgId - $lastId) < 60000) {
                echo json_encode([
                    'success' => true,
                    'duplicate' => true,
                    'message' => $lastMsg,
                    'room' => $rooms[$targetIndex]
                ], JSON_UNESCAPED_UNICODE);
                exit;
            }
        }

        $newMsg = [
            'id' => $msgId,
            'sender' => $sender,
            'text' => $text,
            'time' => $now,
            'attachments' => $attachments
        ];

        // スタッフからの3Dモデル代理提案フラグ
        if ($isStaffModelProposal && $modelData) {
            $newMsg['isStaffModelProposal'] = true;
            $newMsg['modelData'] = $modelData;
            $rooms[$targetIndex]['modelData'] = $modelData;
            $rooms[$targetIndex]['status'] = '提案済';
        }

        $rooms[$targetIndex]['messages'][] = $newMsg;

        // 顧客からの投稿時は社内メール通知
        if ($sender === 'customer') {
            $cName = $rooms[$targetIndex]['customerName'] ?? 'ゲスト様';
            $cEmail = $rooms[$targetIndex]['email'] ?? '未入力';
            $cPhone = $rooms[$targetIndex]['phone'] ?? '未入力';
            $cPlan = $rooms[$targetIndex]['planType'] ?? '自由設計ガレージ';
            
            $attachText = '';
            if (!empty($attachments)) {
                $names = array_map(function($a) { return $a['name'] ?? ''; }, $attachments);
                $attachText = "\n【添付ファイル】: " . implode(', ', $names);
            }
            notifyStaffByMail($cName, $cEmail, $cPhone, $cPlan, $text . $attachText, $roomId, 'Webチャット相談');
        }

        // スタッフからの返信時、顧客メールがあれば顧客宛に通知
        if ($sender === 'staff') {
            $cEmail = $rooms[$targetIndex]['email'] ?? '';
            $cName = $rooms[$targetIndex]['customerName'] ?? 'お客様';
            if (!empty($cEmail) && $cEmail !== '未入力') {
                notifyCustomerByMail($cEmail, $cName, $text, $roomId);
            }
        }

        saveRoomsData($DATA_FILE, $rooms);
        echo json_encode(['success' => true, 'message' => $newMsg, 'room' => $rooms[$targetIndex]], JSON_UNESCAPED_UNICODE);
        exit;
    }

    if ($action === 'update_email') {
        $email = trim($payload['email'] ?? '');
        if (empty($roomId) || empty($email)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'error' => 'roomId and email required']);
            exit;
        }

        $normalizedEmail = strtolower($email);
        $currentIdx = -1;
        $existingSameEmailIdx = -1;

        foreach ($rooms as $idx => $r) {
            if ($r['roomId'] === $roomId) {
                $currentIdx = $idx;
            }
            $rEmail = strtolower(trim($r['email'] ?? ''));
            if ($r['roomId'] !== $roomId && $rEmail !== '' && $rEmail === $normalizedEmail) {
                if ($existingSameEmailIdx < 0) {
                    $existingSameEmailIdx = $idx;
                }
            }
        }

        // 同一メールアドレスを持つ別ルームが既に存在する場合は統合（名寄せ）
        if ($existingSameEmailIdx >= 0) {
            $targetRoomId = $rooms[$existingSameEmailIdx]['roomId'];
            if ($currentIdx >= 0) {
                $currentMsgs = $rooms[$currentIdx]['messages'] ?? [];
                foreach ($currentMsgs as $m) {
                    // ゲスト初期挨拶以外のメッセージ（顧客・スタッフ等）を既存ルームへ引き継ぐ
                    if (($m['sender'] ?? '') === 'customer' || ($m['sender'] ?? '') === 'system') {
                        $rooms[$existingSameEmailIdx]['messages'][] = $m;
                    }
                }
                // 統合元の重複ゲストルームを削除
                array_splice($rooms, $currentIdx, 1);
                // 削除後のインデックス再取得
                foreach ($rooms as $idx => $r) {
                    if ($r['roomId'] === $targetRoomId) {
                        $existingSameEmailIdx = $idx;
                        break;
                    }
                }
            }
            saveRoomsData($DATA_FILE, $rooms);
            echo json_encode([
                'success' => true,
                'roomId' => $targetRoomId,
                'mergedToRoomId' => $targetRoomId,
                'email' => $email,
                'room' => $rooms[$existingSameEmailIdx]
            ], JSON_UNESCAPED_UNICODE);
            exit;
        }

        if ($currentIdx >= 0) {
            $rooms[$currentIdx]['email'] = $email;
        }
        saveRoomsData($DATA_FILE, $rooms);
        echo json_encode(['success' => true, 'roomId' => $roomId, 'email' => $email]);
        exit;
    }

    if ($action === 'update_status') {
        $status = trim($payload['status'] ?? '');
        foreach ($rooms as &$r) {
            if ($r['roomId'] === $roomId) {
                $r['status'] = $status;
                if ($status === '契約・CRM移管済') {
                    $r['crmTransferred'] = true;
                }
                break;
            }
        }
        saveRoomsData($DATA_FILE, $rooms);
        echo json_encode(['success' => true]);
        exit;
    }

    // どのactionにも合致しない場合、ルーム全体を上書き同期
    if (!empty($payload['rooms']) && is_array($payload['rooms'])) {
        saveRoomsData($DATA_FILE, $payload['rooms']);
        echo json_encode(['success' => true, 'count' => count($payload['rooms'])]);
        exit;
    }

    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Unknown action']);
    exit;
}

