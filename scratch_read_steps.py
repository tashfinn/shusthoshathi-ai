import json

with open(r'C:\Users\sharm\.gemini\antigravity\brain\06a19c11-2a8f-4cf2-a533-9c272e30b8ab\.system_generated\logs\transcript.jsonl', 'r', encoding='utf-8') as f:
    for line in f:
        item = json.loads(line)
        if item.get('step_index') in [0, 482]:
            print(f"=== STEP {item.get('step_index')} ===")
            print(item.get('content'))
            print("\n")

