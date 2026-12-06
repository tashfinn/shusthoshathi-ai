import json

with open(r'C:\Users\sharm\.gemini\antigravity\brain\06a19c11-2a8f-4cf2-a533-9c272e30b8ab\.system_generated\steps\647\output.txt', 'r', encoding='utf-8') as f:
    data = json.loads(f.readline())

print('New Transaction ID:', data['transaction']['transaction_id'])
pages = data.get('pages', [])
print('Pages count:', len(pages))

# Inspect Page 1 and Page 2 texts
non_empty = [rt for rt in data['richtexts'] if rt.get('regions')]
by_page = {}
for rt in non_empty:
    p = rt.get('page_index', 0)
    by_page.setdefault(p, []).append(rt)

for p in [1, 2, 3]:
    print(f"\n==================== PAGE {p} ====================")
    for rt in by_page.get(p, []):
        texts = [reg['text'] for reg in rt.get('regions', []) if 'text' in reg]
        print(f"[{rt.get('element_id')}]: {repr(''.join(texts))}")

