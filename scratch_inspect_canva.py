import json

with open(r'C:\Users\sharm\.gemini\antigravity\brain\06a19c11-2a8f-4cf2-a533-9c272e30b8ab\.system_generated\steps\574\output.txt', 'r', encoding='utf-8') as f:
    line0 = f.readline()
    data = json.loads(line0)

print('Keys:', list(data.keys()))
print('Transaction ID:', data.get('transaction_id'))
pages = data.get('pages', [])
print('Pages count:', len(pages))
for i, p in enumerate(pages):
    print(f"\n==================== Page {i+1} (ID: {p.get('page_id')}, Responsive: {p.get('is_responsive')}) ====================")
    elements = p.get('elements', [])
    for el in elements:
        el_type = el.get('type')
        el_id = el.get('element_id')
        if el_type == 'text':
            text = el.get('text', {}).get('raw_text', '')
            formatting = el.get('formatting', {})
            print(f"  [TEXT] id='{el_id}': font_size={formatting.get('font_size')}, weight={formatting.get('font_weight')}")
            print(f"         content: {repr(text)}")
        elif el_type == 'image':
            asset = el.get('asset', {})
            print(f"  [IMAGE] id='{el_id}': asset_id={asset.get('asset_id')}, title={asset.get('title')}")
        else:
            print(f"  [{el_type}] id='{el_id}'")
