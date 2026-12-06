import json

with open(r'C:\Users\sharm\.gemini\antigravity\brain\06a19c11-2a8f-4cf2-a533-9c272e30b8ab\.system_generated\steps\669\output.txt', 'r', encoding='utf-8') as f:
    data = json.loads(f.readline())

richtexts = data['richtexts']

for p_num in range(4, 11):
    print(f"\n{'='*25} PAGE {p_num} {'='*25}")
    pts = [rt for rt in richtexts if rt.get('page_index') == p_num and any(reg.get('text') for reg in rt.get('regions', []))]
    def get_top(rt):
        return rt.get('containerElement', {}).get('position', {}).get('top', 0) or 0
    pts.sort(key=get_top)
    for rt in pts:
        el_id = rt.get('element_id')
        container = rt.get('containerElement', {})
        pos = container.get('position', {})
        dim = container.get('dimension', {})
        texts = [reg.get('text', '') for reg in rt.get('regions', []) if 'text' in reg]
        raw_text = "".join(texts).replace("\n", " \\n ")
        print(f"[{el_id}] pos=({pos.get('left'):.1f}, {pos.get('top'):.1f}) dim=({dim.get('width'):.1f}x{dim.get('height'):.1f})")
        print(f"    TEXT: {repr(raw_text)}")

