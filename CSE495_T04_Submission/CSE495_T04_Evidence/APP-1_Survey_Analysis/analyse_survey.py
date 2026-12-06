"""Turn the Google Form response CSV into survey.json for the report, plus an anonymised CSV.
Usage: python3 analyse_survey.py responses.csv [out_dir]
Validity rules (APP-1): Q1 = Yes AND Q2 != No AND all Q12 rows answered; exact duplicates
(same timestamp minute + identical answers) removed. Valid records numbered S01, S02... in submission order.
Q18 free text is NOT copied to the anonymised file (privacy)."""
import csv, json, sys, os, collections
src = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else os.path.dirname(os.path.abspath(src))
rows = list(csv.DictReader(open(src, encoding='utf-8-sig')))
def col(q):  # first column whose header starts with "Qn."
    return [c for c in rows[0].keys() if c.strip().startswith(q + '.')] if rows else []
Q = {f'Q{i}': (col(f'Q{i}') or [None])[0] for i in range(1, 19)}
Q12 = col('Q12')
ts = [c for c in (rows[0].keys() if rows else []) if c.lower().startswith('timestamp')]
ts = ts[0] if ts else None
received = len(rows); excluded = collections.Counter(); valid = []; seen = set()
for r in rows:
    if (r.get(Q['Q1']) or '').strip() != 'Yes': excluded['no consent'] += 1; continue
    if (r.get(Q['Q2']) or '').strip() in ('', 'No'): excluded['does not manage health'] += 1; continue
    if any(not (r.get(c) or '').strip() for c in Q12): excluded['Q12 incomplete'] += 1; continue
    key = ((r.get(ts) or '')[:16], tuple(v for k, v in r.items() if k != ts))
    if key in seen: excluded['duplicate'] += 1; continue
    seen.add(key); valid.append(r)
n = len(valid)
def pct(k): return f'{k} ({100*k/n:.0f}%)' if n else '0'
def count(q, multi=False):
    c = collections.Counter()
    for r in valid:
        v = (r.get(Q[q]) or '').strip()
        for x in ([s.strip() for s in v.replace(';', ',').split(',')] if multi else [v]):
            if x: c[x] += 1
    return c
table = [['Question', 'Finding (count, % of valid)']]
def top(q, label, multi=False, k=3):
    c = count(q, multi); table.append([label, '; '.join(f'{a}: {pct(b)}' for a, b in c.most_common(k))])
top('Q2', 'Q2 Manages health for'); top('Q6', 'Q6 Long-term medicine in family')
top('Q7', 'Q7 How medicines are tracked', True); top('Q8', 'Q8 Missed/late doses last month', k=5)
top('Q11', 'Q11 Knows emergency number'); 
for c in Q12:
    vals = [int(r[c]) for r in valid if (r.get(c) or '').strip().isdigit()]
    name = c.split('[')[-1].rstrip(']') if '[' in c else c
    table.append([f'Q12 Usefulness: {name}', f'mean {sum(vals)/len(vals):.2f}/5; rated 4–5: {pct(sum(v >= 4 for v in vals))}' if vals else 'no data'])
top('Q13', 'Q13 Language'); top('Q14', 'Q14 Privacy concern', k=4); top('Q15', 'Q15 Trust non-diagnostic AI')
top('Q16', 'Q16 Would use free app', k=5); top('Q17', 'Q17 Most would pay per month', k=5)
pay100 = sum(1 for r in valid if (r.get(Q['Q17']) or '') in ('BDT 100', 'BDT 200', 'More than BDT 200'))
dates = ''
if ts and valid:
    d = [r[ts][:10] for r in valid if r.get(ts)]; dates = f'{min(d)} and {max(d)}' if d else ''
res = dict(received=received, valid=n, dates=dates, excluded=sum(excluded.values()),
           exclusion_reasons=', '.join(f'{k}: {v}' for k, v in excluded.items()) or 'none', table=table,
           interpretation=(f'{pct(pay100)} of valid respondents would pay BDT 100/month or more for the Plus tier; the financial model assumes 5% of active users convert. '
                           + ('This is below the 50-response target, so findings are indicative only.' if n < 50 else 'The 50-response target was met.')))
json.dump(res, open(os.path.join(out, 'survey.json'), 'w'), ensure_ascii=False, indent=1)
with open(os.path.join(out, 'APP-1_Survey_Responses_Anonymised.csv'), 'w', newline='', encoding='utf-8') as f:
    keep = [Q[f'Q{i}'] for i in range(2, 18) if Q[f'Q{i}'] and f'Q{i}' != 'Q12'] + Q12
    w = csv.writer(f); w.writerow(['Record'] + keep)
    for i, r in enumerate(valid, 1): w.writerow([f'S{i:02d}'] + [r.get(c, '') for c in keep])
print(f'received {received}, valid {n}, excluded {dict(excluded)} -> {out}/survey.json')
