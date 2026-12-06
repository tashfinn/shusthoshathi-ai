import json

with open(r'C:\Users\sharm\.gemini\antigravity\brain\06a19c11-2a8f-4cf2-a533-9c272e30b8ab\.system_generated\steps\574\output.txt', 'r', encoding='utf-8') as f:
    data = json.loads(f.readline())

non_empty = [rt for rt in data['richtexts'] if rt.get('regions')]

by_page = {}
for rt in non_empty:
    p = rt.get('page_index', 0)
    by_page.setdefault(p, []).append(rt)

with open(r'c:\Users\sharm\OneDrive\Desktop\SuthoSathi\canva_current_elements.txt', 'w', encoding='utf-8') as out:
    for p in sorted(by_page.keys()):
        out.write(f"\n============================== PAGE {p} ==============================\n")
        # Sort elements by top, then left
        page_elems = by_page[p]
        def get_pos(rt):
            pos = rt.get('containerElement', {}).get('position', {})
            return (pos.get('top', 0) or 0, pos.get('left', 0) or 0)
        page_elems.sort(key=get_pos)
        for rt in page_elems:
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
            out.write(f"ID: {el_id}\n")
            out.write(f"Pos: top={pos.get('top')}, left={pos.get('left')}, w={dim.get('width')}, h={dim.get('height')}\n")
            out.write(f"Text: {full_text}\n\n")

print("Dumped all elements to canva_current_elements.txt")

