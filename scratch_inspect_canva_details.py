import json

with open(r'C:\Users\sharm\.gemini\antigravity\brain\06a19c11-2a8f-4cf2-a533-9c272e30b8ab\.system_generated\steps\574\output.txt', 'r', encoding='utf-8') as f:
    line0 = f.readline()
    data = json.loads(line0)

print("Transaction:", data.get('transaction'))
print("Edit URL:", data.get('edit_design_url'))
print("Pages:", len(data.get('pages', [])))
for p in data.get('pages', []):
    print("Page item:", p)

print("\nThumbnails:")
for t in data.get('thumbnails', []):
    print("Thumbnail:", t)

print(f"\nRichtexts count: {len(data.get('richtexts', []))}")
for rt in data.get('richtexts', []):
    print(f"Page {rt.get('page_id')}, element {rt.get('element_id')}: {repr(rt.get('text'))[:60]}")

print(f"\nFills count: {len(data.get('fills', []))}")
for f in data.get('fills', []):
    print(f"Fill: {f}")

