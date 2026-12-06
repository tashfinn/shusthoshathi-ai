activities = {
    'A': {'name': 'Requirements & Clinical Safeguards Spec', 'owner': 'PM / Tech Lead', 'preds': [], 'a': 3, 'm': 5, 'b': 7, 'te': 5, 'var': 4/9},
    'B': {'name': 'System Architecture & Schema Design', 'owner': 'Tech Lead', 'preds': ['A'], 'a': 4, 'm': 6, 'b': 8, 'te': 6, 'var': 4/9},
    'C': {'name': 'Bilingual UI Component Library & Shell', 'owner': 'Tech Lead', 'preds': ['A'], 'a': 3, 'm': 5, 'b': 7, 'te': 5, 'var': 4/9},
    'D': {'name': 'Auth & Family Profile Management', 'owner': 'Tech Lead', 'preds': ['B', 'C'], 'a': 4, 'm': 6, 'b': 8, 'te': 6, 'var': 4/9},
    'E': {'name': 'Medicine Schedule & Reminder Engine', 'owner': 'Tech Lead', 'preds': ['D'], 'a': 5, 'm': 7, 'b': 15, 'te': 8, 'var': 25/9},
    'F': {'name': 'AI Health Assistant & Safety Guardrails', 'owner': 'Tech Lead', 'preds': ['D'], 'a': 6, 'm': 9, 'b': 12, 'te': 9, 'var': 1.0},
    'G': {'name': 'Digital Health Card & Emergency Hub', 'owner': 'Tech Lead', 'preds': ['D'], 'a': 3, 'm': 4, 'b': 5, 'te': 4, 'var': 1/9},
    'H': {'name': 'Medical Records & Prescription Vault', 'owner': 'Tech Lead', 'preds': ['D'], 'a': 4, 'm': 6, 'b': 8, 'te': 6, 'var': 4/9},
    'I': {'name': 'Doctor & Healthcare Facility Directory', 'owner': 'Customer Lead', 'preds': ['D'], 'a': 3, 'm': 5, 'b': 7, 'te': 5, 'var': 4/9},
    'J': {'name': 'Core System Integration & API Wiring', 'owner': 'Tech Lead', 'preds': ['E', 'F', 'G', 'H', 'I'], 'a': 5, 'm': 7, 'b': 9, 'te': 7, 'var': 4/9},
    'K': {'name': 'Security, Privacy & Safety Audit', 'owner': 'Sustainability Lead', 'preds': ['J'], 'a': 3, 'm': 4, 'b': 5, 'te': 4, 'var': 1/9},
    'L': {'name': 'Usability Testing & Stakeholder Validation', 'owner': 'Customer Lead', 'preds': ['J'], 'a': 4, 'm': 6, 'b': 8, 'te': 6, 'var': 4/9},
    'M': {'name': 'Cloud Deployment & Pilot Release', 'owner': 'PM', 'preds': ['K', 'L'], 'a': 2, 'm': 3, 'b': 4, 'te': 3, 'var': 1/9}
}

es, ef = {}, {}
for act in ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M']:
    preds = activities[act]['preds']
    es[act] = 0 if not preds else max(ef[p] for p in preds)
    ef[act] = es[act] + activities[act]['te']

total_duration = max(ef.values())

succs = {act: [] for act in activities}
for act, d in activities.items():
    for p in d['preds']:
        succs[p].append(act)

lf, ls = {}, {}
for act in reversed(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M']):
    s = succs[act]
    lf[act] = total_duration if not s else min(ls[sc] for sc in s)
    ls[act] = lf[act] - activities[act]['te']

slack = {act: ls[act] - es[act] for act in activities}

print(f"Total project duration: {total_duration} working days")
print("="*80)
print(f"{'Act':3} | {'Predecessors':15} | {'a':2} {'m':2} {'b':2} | {'te':2} | {'ES':2} | {'EF':2} | {'LS':2} | {'LF':2} | {'Float':5} | {'Status'}")
print("-"*80)
for act, d in activities.items():
    crit = 'CRITICAL' if slack[act] == 0 else 'Non-critical'
    preds_str = ', '.join(d['preds']) if d['preds'] else '-'
    print(f"{act:3} | {preds_str:15} | {d['a']:2} {d['m']:2} {d['b']:2} | {d['te']:2} | {es[act]:2} | {ef[act]:2} | {ls[act]:2} | {lf[act]:2} | {slack[act]:5} | {crit}")

cp = [act for act in activities if slack[act] == 0]
print("="*80)
print("Critical Path:", " -> ".join(cp))
cp_var = sum(activities[act]['var'] for act in cp)
cp_std = cp_var**0.5
print(f"Critical Path Variance: {cp_var:.4f}")
print(f"Critical Path Standard Deviation: {cp_std:.2f} working days")

