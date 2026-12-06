import json

with open(r'C:\Users\sharm\.gemini\antigravity\brain\06a19c11-2a8f-4cf2-a533-9c272e30b8ab\.system_generated\steps\669\output.txt', 'r', encoding='utf-8') as f:
    data = json.loads(f.readline())

print("Transaction ID:", data['transaction']['transaction_id'])
pages = data['pages']
richtexts = data['richtexts']
fills = data['fills']

# Map elements by page
for page_num in range(1, 11):
    p_id = pages[page_num - 1]['page_id']
    print(f"\n{'='*30} PAGE {page_num} (ID: {p_id}) {'='*30}")
    
    # Text elements on this page
    page_texts = [rt for rt in richtexts if rt.get('page_index') == page_num]
    # Sort by top position
    def get_top(rt):
        return rt.get('containerElement', {}).get('position', {}).get('top', 0) or 0
    page_texts.sort(key=get_top)
    
    print(f"--- TEXT ELEMENTS ({len(page_texts)}) ---")
    for rt in page_texts:
        el_id = rt.get('element_id')
        container = rt.get('containerElement', {})
        pos = container.get('position', {})
        dim = container.get('dimension', {})
        texts = [reg.get('text', '') for reg in rt.get('regions', []) if 'text' in reg]
        raw_text = "".join(texts).replace("\n", " \\n ")
        # Also check font size in spans if available
        font_sizes = []
        for reg in rt.get('regions', []):
            if 'formatting' in reg:
                font_sizes.append(reg['formatting'].get('font_size'))
            for line in reg.get('lines', []):
                for span in line.get('spans', []):
                    if 'formatting' in span and 'font_size' in span['formatting']:
                        font_sizes.append(span['formatting']['font_size'])
        fs_str = f"fs={font_sizes[0]}" if font_sizes else "fs=?"
        print(f"ID: {el_id} | pos=({pos.get('left'):.1f}, {pos.get('top'):.1f}) dim=({dim.get('width'):.1f}x{dim.get('height'):.1f}) | {fs_str}")
        print(f"    TEXT: {repr(raw_text[:100])}")
        
    # Fill elements on this page
    page_fills = [f for f in fills if f.get('page_index') == page_num]
    print(f"--- FILL / IMAGE ELEMENTS ({len(page_fills)}) ---")
    for f in page_fills:
        el_id = f.get('element_id')
        container = f.get('containerElement', {})
        pos = container.get('position', {})
        dim = container.get('dimension', {})
        print(f"ID: {el_id} | type={f.get('type')} asset={f.get('asset_id')} editable={f.get('editable')} pos=({pos.get('left'):.1f}, {pos.get('top'):.1f}) dim=({dim.get('width'):.1f}x{dim.get('height'):.1f})")

