#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
セルフテスト用 SNS縦型ショート動画自動生成スクリプト
- 素材: Veo3/Gemini生成動画 3本
  - Scene 1: 202610.15動画三話２.mp4 (木造ガレージ・夕暮れドローン全景)
  - Scene 2: gemini_generated_video_4a272836.mp4 (室内・木造梁)
  - Scene 3: gemini_generated_video_c15c7f58.mp4 (生活実感・コーヒーを飲む男性)
- 音声: 既存音声を完全排除(無音化)し、Edge-TTS(ja-JP-NanamiNeural)で生成したナレーションに置換
- 字幕: スマホ画面最適化 Meiryo 白文字黒縁取りテロップ字幕を焼き込み
- 出力: smile049_ep03_selftest_complete.mp4 (縦型 1080x1920)
"""

import os
import sys
import asyncio
import subprocess

# WindowsコンソールのUnicode絵文字出力対応
if sys.platform == 'win32':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
        sys.stderr.reconfigure(encoding='utf-8')
    except Exception:
        pass

BASE_DIR = r"d:\Dropbox\■住ま居る\■住ま居る共有\スマイチ\Antigravity"
OUTPUT_DIR = os.path.join(BASE_DIR, "output_videos")
os.makedirs(OUTPUT_DIR, exist_ok=True)

OUTPUT_FILE = os.path.join(OUTPUT_DIR, "smile049_ep03_selftest_complete.mp4")
OUTPUT_HORIZONTAL = os.path.join(OUTPUT_DIR, "smile049_ep03_selftest_horizontal.mp4")

# 入力動画3カット（Veo3 / Gemini生成動画）
SCENE_1_SRC = r"D:\Dropbox\■住ま居る\■住ま居る共有\202610.15動画三話２.mp4"
SCENE_2_SRC = os.path.join(BASE_DIR, r"saishin_materials\videos\gemini_generated_video_4a272836.mp4")
SCENE_3_SRC = os.path.join(BASE_DIR, r"saishin_materials\videos\gemini_generated_video_c15c7f58.mp4")

# ナレーション原稿（第3話）
SCENE_1_TEXT = "中古住宅3,800万円、リノベ300万円、そして木造ガレージ300万円。"
SCENE_2_TEXT = "合計4,400万円。新築を検討していたのと同じ予算の中に、憧れのガレージがすっぽり収まる計算です。"
SCENE_3_TEXT = "同じお金を使うなら、愛車と趣味の空間まで手に入る方を選びたい。夫婦で笑い合った決断の夜でした。"

# ふりがな・ポーズ適用済みテキスト（Edge-TTS用）
PHONETIC_TEXT = (
    "中古住宅、3,800万円。リノベ、300万円。そして、木造ガレージ、300万円。　"
    "合計、4,400万円。新築を検討していたのと同じ予算の中に、憧れのガレージが、すっぽり収まる計算です。　"
    "同じお金を使うなら、愛車と趣味の空間まで手に入る方を選びたい。夫婦で笑い合った、決断の夜でした。"
)

SRT_FILE = os.path.join(OUTPUT_DIR, "subtitles.srt")
AUDIO_FILE = os.path.join(OUTPUT_DIR, "narration.mp3")

async def generate_voice():
    print("🎙️ [1/4] Edge-TTSで自然な日本語ナレーション音声を合成中 (ja-JP-NanamiNeural)...")
    import edge_tts
    comm = edge_tts.Communicate(PHONETIC_TEXT, "ja-JP-NanamiNeural", rate="+2%", pitch="+0Hz")
    await comm.save(AUDIO_FILE)
    print(f"✅ 音声生成完了: {AUDIO_FILE}")

def create_srt():
    print("📝 [2/4] 字幕SRTファイルを作成中...")
    # 各カット約8秒ごとの字幕タイミング
    srt_content = f"""1
00:00:00,800 --> 00:00:07,800
{SCENE_1_TEXT}

2
00:00:08,400 --> 00:00:15,600
{SCENE_2_TEXT}

3
00:00:16,200 --> 00:00:23,800
{SCENE_3_TEXT}
"""
    with open(SRT_FILE, "w", encoding="utf-8") as f:
        f.write(srt_content.strip() + "\n")
    print(f"✅ 字幕作成完了: {SRT_FILE}")

def prepare_scenes():
    print("✂️ [3/4] 既存Veo3動画から音声を完全消去し、8秒トリミング無音クリップを作成中...")
    clean_scenes = []
    sources = [SCENE_1_SRC, SCENE_2_SRC, SCENE_3_SRC]
    for idx, src in enumerate(sources):
        clean_clip = os.path.join(OUTPUT_DIR, f"clean_scene{idx+1}.mp4")
        # -an で音声完全排除、8秒トリミング、24fps統一
        cmd = [
            "ffmpeg", "-y",
            "-ss", "00:00:00", "-t", "8",
            "-i", src,
            "-an",
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
            "-r", "24",
            clean_clip
        ]
        subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        clean_scenes.append(clean_clip)
        print(f"  - カット{idx+1} 無音化完了: {clean_clip}")
    return clean_scenes

def compose_final_video(clean_scenes):
    print("🚀 [4/4] FFmpeg で3カット結合 ＋ ナレーション合成 ＋ 字幕テロップ焼き込みを実行中...")
    concat_list = os.path.join(OUTPUT_DIR, "concat.txt")
    with open(concat_list, "w", encoding="utf-8") as f:
        for c in clean_scenes:
            p = os.path.abspath(c).replace("\\", "/")
            f.write(f"file '{p}'\n")

    abs_srt = os.path.abspath(SRT_FILE).replace("\\", "/").replace(":", "\\:")
    
    # 縦型用字幕スタイル（文字サイズ16、スマホ下部に美しく配置）
    srt_filter_v = f"subtitles='{abs_srt}':force_style='FontName=Meiryo,FontSize=16,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BorderStyle=3,Outline=2,Shadow=1,Alignment=2,MarginV=90'"
    
    # 9:16縦型（1080x1920）スケーリング＆パディング
    scale_filter = "scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:black"
    video_filters = f"{scale_filter},{srt_filter_v}"

    cmd = [
        "ffmpeg", "-y",
        "-f", "concat", "-safe", "0", "-i", concat_list,
        "-i", AUDIO_FILE,
        "-filter_complex", f"[0:v]{video_filters}[v];[1:a]volume=1.0[a]",
        "-map", "[v]",
        "-map", "[a]",
        "-c:v", "libx264", "-preset", "medium", "-crf", "19",
        "-c:a", "aac", "-b:a", "192k",
        "-shortest",
        OUTPUT_FILE
    ]

    subprocess.run(cmd, check=True)
    print(f"🎉 縦型SNS動画が完成しました！\n👉 {OUTPUT_FILE}")

    # 横型用字幕スタイル（文字サイズ18、下部配置）
    srt_filter_h = f"subtitles='{abs_srt}':force_style='FontName=Meiryo,FontSize=18,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BorderStyle=3,Outline=2,Shadow=1,Alignment=2,MarginV=60'"
    
    # 16:9横型も作成
    scale_h = "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:black"
    cmd_h = [
        "ffmpeg", "-y",
        "-f", "concat", "-safe", "0", "-i", concat_list,
        "-i", AUDIO_FILE,
        "-filter_complex", f"[0:v]{scale_h},{srt_filter_h}[v];[1:a]volume=1.0[a]",
        "-map", "[v]",
        "-map", "[a]",
        "-c:v", "libx264", "-preset", "medium", "-crf", "19",
        "-c:a", "aac", "-b:a", "192k",
        "-shortest",
        OUTPUT_HORIZONTAL
    ]
    subprocess.run(cmd_h, check=True)
    print(f"🎉 横型(YouTube/WEB)動画も完成しました！\n👉 {OUTPUT_HORIZONTAL}")

def main():
    print("=" * 65)
    print(" 木造ガレージ【スマイチ】 SNS動画自動生成 セルフテスト実行")
    print("=" * 65)
    create_srt()
    asyncio.run(generate_voice())
    clean_scenes = prepare_scenes()
    compose_final_video(clean_scenes)
    print("\n✅ 全工程が正常に完了しました！")

if __name__ == "__main__":
    main()
