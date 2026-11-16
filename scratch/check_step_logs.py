# -*- coding: utf-8 -*-
import json, sys
with open('C:/Users/user/.gemini/antigravity-ide/brain/1bd4c500-3db8-47d6-af7c-7d79c7ae74cf/.system_generated/logs/transcript.jsonl', 'r', encoding='utf-8') as f:
    for line in f:
        data = json.loads(line)
        if data.get('step_index') in [175, 176, 177]:
            c = data.get('content', '')
            sys.stdout.buffer.write(f'--- STEP {data.get("step_index")} ---\n{c[:500]}\n'.encode('utf-8'))
