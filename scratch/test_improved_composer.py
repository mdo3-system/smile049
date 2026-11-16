# -*- coding: utf-8 -*-
import os
import sys
import subprocess
import asyncio
import edge_tts

if sys.platform == 'win32':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
        sys.stderr.reconfigure(encoding='utf-8')
    except Exception:
        pass

base_dir = r"d:\Dropbox\■住ま居る\■住ま居る共有\スマイチ\Antigravity"
output_dir = os.path.join(base_dir, "output_videos")

# 3シーン個別のテキスト（各カット8秒に余裕をもって収まる約20〜22文字の1行字幕＆音声）
scenes_data = [
    {
        "sub": "中古3800万、リノベ300万、木造ガレージ300万。",
        "voice": "中古3800万、リノベ300万、木造ガレージ300万。",
        "delay_ms": 600,
        "start_time": "0:00:00.60",
        "end_time": "0:00:06.50"
    },
    {
        "sub": "総額4400万、新築予算で憧れの愛車空間が完成。",
        "voice": "総額4400万。新築と同じ予算で、憧れのガレージが完成。",
        "delay_ms": 8500,
        "start_time": "0:00:08.50",
        "end_time": "0:00:14.50"
    },
    {
        "sub": "暮らしも趣味も手に入る、夫婦笑顔の決断でした。",
        "voice": "暮らしも趣味も手に入る、夫婦笑顔の決断でした。",
        "delay_ms": 16500,
        "start_time": "0:00:16.50",
        "end_time": "0:00:22.50"
    }
]

async def generate_part(text, filename):
    comm = edge_tts.Communicate(text, "ja-JP-NanamiNeural", rate="+10%")
    await comm.save(filename)

# 1. 各シーンの音声を生成
audio_parts = []
for i, sc in enumerate(scenes_data):
    p = os.path.join(output_dir, f"part_{i+1}.mp3")
    asyncio.run(generate_part(sc["voice"], p))
    audio_parts.append(p)
    print(f"✅ 音声生成 part {i+1}: {p}")

# 2. 各カットの開始位置（0.6s, 8.5s, 16.5s）に正確にディレイ配置して完全同期
synced_audio = os.path.join(output_dir, "synced_narration.mp3")
filter_adelay = (
    f"[0:a]adelay={scenes_data[0]['delay_ms']}|{scenes_data[0]['delay_ms']}[a0];"
    f"[1:a]adelay={scenes_data[1]['delay_ms']}|{scenes_data[1]['delay_ms']}[a1];"
    f"[2:a]adelay={scenes_data[2]['delay_ms']}|{scenes_data[2]['delay_ms']}[a2];"
    f"[a0][a1][a2]amix=inputs=3:dropout_transition=0:normalize=0[outa]"
)
cmd_audio = [
    "ffmpeg", "-y",
    "-i", audio_parts[0],
    "-i", audio_parts[1],
    "-i", audio_parts[2],
    "-filter_complex", filter_adelay,
    "-map", "[outa]",
    "-t", "24.0",
    synced_audio
]
subprocess.run(cmd_audio, check=True)
print(f"✅ 完全同期ナレーション作成完了: {synced_audio}")

# 3. 縦型用 ASS 字幕ファイル作成（黒背景ボックス完全排除、文字サイズ40、1行表示、下部安全配置）
ass_v_path = os.path.join(output_dir, "subtitles_v.ass")
ass_v_content = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Meiryo,40,&H00FFFFFF,&H000000FF,&H00000000,&H00000000,-1,0,0,0,100,100,0,0,1,3.5,1.0,2,30,30,160,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,{scenes_data[0]['start_time']},{scenes_data[0]['end_time']},Default,,0,0,0,,{scenes_data[0]['sub']}
Dialogue: 0,{scenes_data[1]['start_time']},{scenes_data[1]['end_time']},Default,,0,0,0,,{scenes_data[1]['sub']}
Dialogue: 0,{scenes_data[2]['start_time']},{scenes_data[2]['end_time']},Default,,0,0,0,,{scenes_data[2]['sub']}
"""
with open(ass_v_path, "w", encoding="utf-8") as f:
    f.write(ass_v_content.strip() + "\n")

# 4. 横型用 ASS 字幕ファイル作成 (1920x1080 用、文字サイズ42、1行表示、下部配置)
ass_h_path = os.path.join(output_dir, "subtitles_h.ass")
ass_h_content = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Meiryo,42,&H00FFFFFF,&H000000FF,&H00000000,&H00000000,-1,0,0,0,100,100,0,0,1,3.5,1.0,2,40,40,80,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,{scenes_data[0]['start_time']},{scenes_data[0]['end_time']},Default,,0,0,0,,{scenes_data[0]['sub']}
Dialogue: 0,{scenes_data[1]['start_time']},{scenes_data[1]['end_time']},Default,,0,0,0,,{scenes_data[1]['sub']}
Dialogue: 0,{scenes_data[2]['start_time']},{scenes_data[2]['end_time']},Default,,0,0,0,,{scenes_data[2]['sub']}
"""
with open(ass_h_path, "w", encoding="utf-8") as f:
    f.write(ass_h_content.strip() + "\n")

# 5. 動画エンコード実行
concat_txt = os.path.join(output_dir, "concat.txt")
clean_scenes = [os.path.join(output_dir, f"clean_scene{i+1}.mp4") for i in range(3)]
with open(concat_txt, "w", encoding="utf-8") as f:
    for c in clean_scenes:
        abs_c = os.path.abspath(c).replace("\\", "/")
        f.write(f"file '{abs_c}'\n")

# 縦型
abs_ass_v = os.path.abspath(ass_v_path).replace("\\", "/").replace(":", "\\:")
scale_v = "scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:black"
filter_v = f"{scale_v},subtitles='{abs_ass_v}'"
out_v = os.path.join(output_dir, "smile049_ep03_selftest_complete.mp4")

cmd_v = [
    "ffmpeg", "-y",
    "-f", "concat", "-safe", "0", "-i", concat_txt,
    "-i", synced_audio,
    "-filter_complex", f"[0:v]{filter_v}[v];[1:a]volume=1.0[a]",
    "-map", "[v]", "-map", "[a]",
    "-c:v", "libx264", "-preset", "medium", "-crf", "19",
    "-c:a", "aac", "-b:a", "192k",
    "-t", "24.0",
    out_v
]
print("🎬 縦型動画エンコード中...")
subprocess.run(cmd_v, check=True)
print(f"🎉 縦型完成: {out_v}")

# 横型
abs_ass_h = os.path.abspath(ass_h_path).replace("\\", "/").replace(":", "\\:")
scale_h = "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:black"
filter_h = f"{scale_h},subtitles='{abs_ass_h}'"
out_h = os.path.join(output_dir, "smile049_ep03_selftest_horizontal.mp4")

cmd_h = [
    "ffmpeg", "-y",
    "-f", "concat", "-safe", "0", "-i", concat_txt,
    "-i", synced_audio,
    "-filter_complex", f"[0:v]{filter_h}[v];[1:a]volume=1.0[a]",
    "-map", "[v]", "-map", "[a]",
    "-c:v", "libx264", "-preset", "medium", "-crf", "19",
    "-c:a", "aac", "-b:a", "192k",
    "-t", "24.0",
    out_h
]
print("🎬 横型動画エンコード中...")
subprocess.run(cmd_h, check=True)
print(f"🎉 横型完成: {out_h}")
