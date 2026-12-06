import json

with open(r'C:\Users\sharm\.gemini\antigravity\brain\06a19c11-2a8f-4cf2-a533-9c272e30b8ab\.system_generated\steps\632\output.txt', 'r', encoding='utf-8') as f:
    line = f.readline()
    data = json.loads(line)

print('Status keys:', list(data.keys()))
print('Transaction ID:', data.get('transaction', {}).get('transaction_id'))
print('Transaction Status:', data.get('transaction', {}).get('status'))
print('Edit URL:', data.get('edit_design_url'))
print('Thumbnails count:', len(data.get('thumbnails', [])))
for i, th in enumerate(data.get('thumbnails', [])):
    print(f"Thumbnail {i+1}: {th.get('url')}")

