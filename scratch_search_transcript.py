import json

with open(r'C:\Users\sharm\.gemini\antigravity\brain\06a19c11-2a8f-4cf2-a533-9c272e30b8ab\.system_generated\logs\transcript.jsonl', 'r', encoding='utf-8') as f:
    for i, line in enumerate(f):
        item = json.loads(line)
        content = str(item.get('content', ''))
        typ = item.get('type')
        if typ == 'USER_INPUT' and ('logo' in content.lower() or 'figma' in content.lower()):
            print(f"Step {item.get('step_index')}: {content[:200]}\n")

