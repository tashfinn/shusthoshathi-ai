import json

with open(r'C:\Users\sharm\.gemini\antigravity\brain\06a19c11-2a8f-4cf2-a533-9c272e30b8ab\.system_generated\steps\574\output.txt', 'r', encoding='utf-8') as f:
    data = json.loads(f.readline())

non_empty = [rt for rt in data['richtexts'] if rt.get('regions')]

by_page = {}
for rt in non_empty:
    p = rt.get('page_index', 0)
    by_page.setdefault(p, []).append(rt)

for p in sorted(by_page.keys()):
    print(f"\n============================== PAGE {p} ==============================")
    for rt in by_page[p]:
        el_id = rt.get('element_id')
        texts = []
        for reg in rt.get('regions', []):
            if 'text' in reg:
                texts.append(reg['text'])
            elif 'lines' in reg:
                for line in reg['lines']:
                    for span in line.get('spans', []):
                        texts.append(span.get('text', ''))
        full_text = "".join(texts)
        container = rt.get('containerElement', {})
        pos = container.get('position', {})
        dim = container.get('dimension', {})
        left = pos.get('left')
        top = pos.get('top')
        w = dim.get('width')
        h = dim.get('height')
        left_str = f"{left:.1f}" if left is not None else "None"
        top_str = f"{top:.1f}" if top is not None else "None"
        w_str = f"{w:.1f}" if w is not None else "None"
        h_str = f"{h:.1f}" if h is not None else "None"
        print(f"[{el_id}] pos=({left_str}, {top_str}) dim=({w_str}x{h_str})")
        print(f"   TEXT: {repr(full_text)}")
