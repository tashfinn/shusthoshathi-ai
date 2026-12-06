import json

with open(r'C:\Users\sharm\.gemini\antigravity\brain\06a19c11-2a8f-4cf2-a533-9c272e30b8ab\.system_generated\steps\669\output.txt', 'r', encoding='utf-8') as f:
    data = json.loads(f.readline())

richtexts = [rt for rt in data['richtexts'] if rt.get('page_index') == 3]
fills = [f for f in data['fills'] if f.get('page_index') == 3]

print(f"Page 3 has {len(richtexts)} richtext elements:")
for rt in richtexts:
    c = rt.get('containerElement', {})
    pos = c.get('position', {})
    dim = c.get('dimension', {})
    text = "".join([r.get('text', '') for r in rt.get('regions', []) if 'text' in r])
    print(f"RT [{rt.get('element_id')}] type={c.get('type')} pos=({pos.get('left')}, {pos.get('top')}) dim=({dim.get('width')}, {dim.get('height')})")
    if text:
        print(f"    text: {repr(text[:60])}")

print(f"\nPage 3 has {len(fills)} fill elements:")
for f in fills:
    c = f.get('containerElement', {})
    pos = c.get('position', {})
    dim = c.get('dimension', {})
    print(f"FILL [{f.get('element_id')}] type={f.get('type')} asset={f.get('asset_id')} editable={f.get('editable')} pos=({pos.get('left')}, {pos.get('top')}) dim=({dim.get('width')}, {dim.get('height')})")

