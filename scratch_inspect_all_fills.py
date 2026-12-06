import json

with open(r'C:\Users\sharm\.gemini\antigravity\brain\06a19c11-2a8f-4cf2-a533-9c272e30b8ab\.system_generated\steps\669\output.txt', 'r', encoding='utf-8') as f:
    data = json.loads(f.readline())

print("All fills in DAHa35Q2c7g:")
for f in data['fills']:
    print(f"Page {f.get('page_index')}: el_id={f.get('element_id')} asset={f.get('asset_id')} editable={f.get('editable')} pos={f.get('containerElement', {}).get('position')} dim={f.get('containerElement', {}).get('dimension')}")

