import json

# Load pages data from the initial response
with open(r'C:\Users\sharm\.gemini\antigravity\brain\06a19c11-2a8f-4cf2-a533-9c272e30b8ab\.system_generated\steps\574\output.txt', 'r', encoding='utf-8') as f:
    data = json.loads(f.readline())

transaction_id = data['transaction']['transaction_id']
pages = data['pages']

operations = []

# ==================== PAGE 1 ====================
operations.extend([
    {"type": "replace_text", "element_id": "PB9sV8H7xFyTbfV2-LBtJgK0kpD8hZyhy", "text": "ShusthoShathi AI"},
    {"type": "replace_text", "element_id": "PB9sV8H7xFyTbfV2-LB1DqrY4Rk4BSf4T", "text": "A Smart Family Healthcare Assistance Platform"},
    {"type": "replace_text", "element_id": "PB9sV8H7xFyTbfV2-LBqJlTClvcKpjFKf", "text": "Presented by"},
    {"type": "replace_text", "element_id": "PB9sV8H7xFyTbfV2-LBnCVy5QHS4nXLC4", "text": "Team 4 | Section 01\nCSE495 – IT Project Management and Entrepreneurship\nDepartment of CSE, East West University"},
    {"type": "replace_text", "element_id": "PB9sV8H7xFyTbfV2-LBmzHrXdQm4btFQG", "text": "Team Members & Roles:"},
    {"type": "replace_text", "element_id": "PB9sV8H7xFyTbfV2-LBNQVrcgNjhQ4x5L", "text": "Miftahul Islam Tashfin (Project Manager) — 2022-3-60-034\nNipu Basher (Technical Lead) — 2022-3-60-265\nAbu Bokor Siddik (Customer & Quality Lead) — 2022-3-60-044\nRedwan Ahmed (Finance & Procurement Lead) — 2022-3-60-155\nSadia Islam Dia (Sustainability & Risk Lead) — 2022-3-60-062"},
])

# ==================== PAGE 2 ====================
operations.extend([
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LBfC35W1K6brS8l9", "text": "ShusthoShathi AI"},
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LBsvXRxXY04mTTjw", "text": "Problem & Project Objective"},
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LBlKyDN79k8Nw7cp", "text": "Caregivers in Bangladesh face severe fragmentation in managing family healthcare routines, tracking chronic prescriptions, and accessing verified information during urgent situations.\n\nProject Objective: Develop a bilingual (Bangla/English), responsive web platform that empowers caregivers with smart medication tracking, doctor appointment organization, and an AI-driven health assistant. Operating strictly within non-diagnostic, informational boundaries to ensure patient safety and compliance with national digital health standards."},
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LBK1bkmrdMRlhKXV", "text": "01"},
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LB19Jj79QXqGSsl0", "text": "Fragmented Caregiving: Disjointed family health records and missed medication routines."},
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LB9NRqmTqkRnsL4b", "text": "02"},
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LByNlBnPNDm6TZ4T", "text": "Centralized Organization: Unified family profiles, automated reminders & emergency access."},
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LB9v4dS0hhzjXFqy", "text": "03"},
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LBh5ZmwnyBNgRBFf", "text": "Safe Health Guidance: Bilingual AI health queries with strict zero-diagnosis guardrails."},
])

# ==================== PAGE 3 ====================
operations.extend([
    {"type": "replace_text", "element_id": "PBTvsYFVjBRK4THM-LBRPlPp7vHK0wmpf", "text": "ShusthoShathi AI"},
    {"type": "replace_text", "element_id": "PBTvsYFVjBRK4THM-LBxywbjhGkfbTGxS", "text": "Proposed Solution"},
    {"type": "replace_text", "element_id": "PBTvsYFVjBRK4THM-LBQtr5hpCZ6p6BDT", "text": "& Technical Principles"},
    {"type": "replace_text", "element_id": "PBTvsYFVjBRK4THM-LB9Fcw0FrkzM4TBt", "text": "A caregiver-centric, bilingual web application designed for high accessibility across Bangladesh.\n\nArchitectural Principles:\n• Client-Server Architecture: Decoupled responsive frontend and secure API services.\n• Proposed Candidate Stack: Next.js/React, Node.js API, PostgreSQL, and Docker deployment (subject to formal team evaluation).\n• Core Compliance: Strict zero-diagnosis boundaries, mandatory AI disclaimers, and Cyber Security & PDPA 2026 alignment."},
    {"type": "replace_text", "element_id": "PBTvsYFVjBRK4THM-LBDRyzjX7vpQ9bpg", "text": "Bilingual AI Assistant: Natural Bangla & English general health info with strict disclaimers."},
    {"type": "replace_text", "element_id": "PBTvsYFVjBRK4THM-LBl8GT2d9vYVqDDg", "text": "Medication & Visits: User-entered dosage schedules, adherence logs & appointment hub."},
    {"type": "replace_text", "element_id": "PBTvsYFVjBRK4THM-LBXSSWY183RZqQCK", "text": "Family Caregiver Switcher: Central multi-member profiles & 1-tap national helplines."},
])

# ==================== PAGE 4 ====================
operations.extend([
    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBPXgvCNPT4KbpDB", "text": "ShusthoShathi AI"},
    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBfzB4pLcWxdBHh9", "text": "Five Core Implementation"},
    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBkFdf83XW2jblb9", "text": "Modules (Approved Scope)"},
    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LB8xnlykrbkb2jLS", "text": "1. AI Health Assistant"},
    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBkxYKYSGhtLr3M1", "text": "Bilingual AI assistant providing general wellness & health info. Enforces strict safety guardrails: zero prescription or diagnostic advice, with mandatory clinical disclaimers."},
    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBQxMDVp12NqYdM6", "text": "2. Medicine Reminders"},
    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBmdNjXTXpKC4PBv", "text": "User-entered prescription dosage schedules, automated SMS & in-app alerts, adherence tracking, and history logging. Does not recommend medicine dosages."},
    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBYLLtKkpH3CZ0CZ", "text": "3. Doctor Appointments"},
    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBbb7MhXhSM7rg80", "text": "Centralized management of doctor profiles, past consultation history, upcoming appointment schedules, calendar synching, and visit preparation notes."},
    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBLC31zR1QNJjS78", "text": "4. Family Hub & 5. SOS"},
    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LB5PgQRsZ68dT3vK", "text": "Multi-member family profiles with 1-click caregiver switching. Emergency Contacts hub provides fast dialing for 999, 16263, 333, and custom emergency contacts."},
])

# ==================== PAGE 5 ====================
operations.extend([
    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LBlKbVQ1KjLXpN7p", "text": "ShusthoShathi AI"},
    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LBFBJ31p5HF7RFtX", "text": "Scope & Acceptance"},
    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LB2lJCc0dLtlv3wh", "text": "Criteria Matrix"},
    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LB3rBFFbZ2MvJLWn", "text": "1. Responsive Layout & Viewports"},
    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LB7Gdlml48d81zqK", "text": "Responsive rendering on mobile (360px+), tablet (768px), and desktop (1280px+). Sub-3.0s page load on standard 4G connections without visual clipping."},
    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LBJ6DGbqLkKqzMHm", "text": "2. AI Safety & Disclaimers"},
    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LBf0XHn9wTMrwTzJ", "text": "100% compliance: mandatory medical disclaimer prepended to every AI response. Hard rejection of prescription or diagnostic queries; prompts redirect to professionals."},
    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LBB7dcBqVh5wthSQ", "text": "3. Notification Reliability & Logs"},
    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LBCbb5w5bmD94z8h", "text": "≥98% delivery rate for scheduled medication reminders via SMS and web push. Real-time adherence marking (Taken/Missed/Skipped) with complete history logging."},
    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LB50cjQZjdJ3gfym", "text": "4. Caregiver Switching & SOS Hub"},
    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LBHFLQ17zwgfSFSd", "text": "Seamless single-session switching between family profiles in <1.0s. One-touch dialing to Bangladesh national helplines (999, 16263, 333) and personal SOS contacts."},
])

# ==================== PAGE 6 ====================
operations.extend([
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBCB5Q3J7SHKrTkW", "text": "ShusthoShathi AI"},
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LB5fmqsVTcCKLzFx", "text": "Work Breakdown"},
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBlsMTc0ZsblBfrv", "text": "Structure (WBS)"},
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBsgTkNKQKcZNz9R", "text": "8 Work Packages"},
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBrlmr2Hkklk261g", "text": "Total Allocated Effort: Exactly 630 hours across 5 team members (~126h/student, planned 15h/week/student).\n\nStructured into 8 Level-2 work packages covering project lifecycle from requirements to deployment, risk assessment, and M2/M3 governance."},
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LB9ZrTjzpHWKNf5X", "text": "WP 1.1–1.2: Planning & UX Design"},
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBhsYmg8bXYDtGmC", "text": "Scope definition, bilingual requirements, regulatory review (65h | PM) & Figma design system, prototypes, responsive user flows (80h | Customer Lead)."},
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBVP9Ss9PzDjvCJ7", "text": "WP 1.3–1.4: Backend & Frontend"},
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBznsZ27GlSG26By", "text": "Database schema, core REST APIs, AI integration (145h | Tech Lead) & Responsive components, caregiver dashboard, client state (140h | Tech Lead)."},
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBZB0Mp7ZpJX3fry", "text": "WP 1.5–1.6: Security & Quality Assurance"},
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LB8phhWgbGHbQv4T", "text": "Security hardening, Cyber Security & PDPA 2026 compliance (50h | PM) & Unit, integration, cross-device, and acceptance testing (70h | Customer Lead)."},
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBBqR94gXpVkKHrr", "text": "WP 1.7–1.8: Deployment & Governance"},
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LB4VgDvLlcDnRTC3", "text": "CI/CD pipeline, staging configuration, launch checklist (40h | Tech Lead) & Budget tracking, risk reviews, and M2/M3 deliverables (40h | PM & Finance Lead)."},
])

# ==================== PAGE 7 ====================
operations.extend([
    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBjL6ZYTxkGzl7Fx", "text": "ShusthoShathi AI"},
    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBnS711hdbt9ws7M", "text": "Schedule & PERT"},
    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBgKy06vmCF8l2HY", "text": "Critical Path Analysis"},
    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBvMddL92j7hpY7Q", "text": "Expected Duration: 42 Working Days"},
    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBF3g0YbH5NZSGT2", "text": "Estimated via 3-point PERT across 13 activities: te = (to + 4tm + tp)/6. Critical path variance = 7.14, standard deviation = 2.67 days."},
    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBRyg5W2sWnLDr9h", "text": "Critical Path: A → B → E → G → J → L → M"},
    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBy476dS8skPWsMm", "text": "Scope (4d) → UX (5d) → Backend Core (10d) → Core Integration (8d) → System Testing (7d) → Staging (4d) → Governance (4d) = 42 working days."},
    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBJBl5pYVs7xlVQz", "text": "Dual Near-Critical Paths (Total Float = 1.0 Day)"},
    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBgfzmRJVtjNq3KQ", "text": "Activity D (Database Setup, 4d, TF=1d) and Activity F (Frontend UI, 9d, TF=1d) require close monitoring to prevent critical path slippage."},
    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LB43XM5gRwqTLd9f", "text": "Planned Delivery Baseline: 60 Working Days"},
    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBXW3zjQN32vkXFZ", "text": "18-day schedule reserve provides buffer for review iterations and testing, fitting safely within the 60–80 working day semester window."},
])

# ==================== PAGE 8 ====================
operations.extend([
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBXnD8bwvLTq1zvg", "text": "ShusthoShathi AI"},
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBGFg1vpZkzNHcb2", "text": "Budget &"},
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LB0T2b76XmJMHxny", "text": "Resource Plan"},
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBns1nMryWx7FXkX", "text": "Economics"},
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBLCv5H1jS7mfnyk", "text": "Option A (Recommended Student Lean Baseline):\n• Direct Cash Outlay: BDT 61,600 (Infrastructure, SMS Gateway, Domain, Security + 10% Contingency BDT 5,600).\n• Internal Student Labor: 630 hours @ BDT 250/hr = BDT 157,500.\n• Total Project Economic Value: BDT 219,100.\n\nOption B (Commercial Benchmark):\n• Direct Cash Cost: BDT 164,450 | Timeline: 68 working days.\n• Option A delivers BDT 102,850 in cash savings (62.5% reduction) with significantly lower schedule risk."},
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBK0WmHkCvxxbmVr", "text": "BDT 61.6k"},
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBchPbBmKvWYPqj7", "text": "Direct Cash Outlay (Option A incl. 10% Reserve)"},
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LB87scXsvH15ZL19", "text": "630 Hrs"},
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBqbj7P1Ln4kjg21", "text": "Internal Team Effort (BDT 157.5k Labor Value)"},
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LB1vSBZHtJ5h0Vrl", "text": "BDT 219.1k"},
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBxYmYJtNhZV3rNm", "text": "Total Project Economic Baseline"},
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBdx6FsyzJsFM48l", "text": "62.5%"},
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBjXxDZvkWm1cjD7", "text": "Cash Savings vs Option B (BDT 102.85k Saved)"},
])

# ==================== PAGE 9 ====================
operations.extend([
    {"type": "replace_text", "element_id": "PBPB7ypDhX7v3qdg-LBbh7dD0Yd4k1gZp", "text": "ShusthoShathi AI"},
    {"type": "replace_text", "element_id": "PBPB7ypDhX7v3qdg-LBHVWk05pf29BMMb", "text": "Risk Management & Project Control"},
    {"type": "replace_text", "element_id": "PBPB7ypDhX7v3qdg-LBvsnJGNBpGJBs5t", "text": "Proactive Risk Mitigation Strategy:\n• R-01 (Medical Hallucination/Liability): Pre-prompt safety filters, mandatory clinical disclaimer, hard-coded rejection of diagnosis/dosages.\n• R-02 (Data Privacy & Compliance): Role-based access control, encryption in transit & rest, compliance with Bangladesh Cyber Security Act 2026 and PDPA 2026.\n• R-03 (Notification Failure/SMS Latency): Multi-channel redundancy (SMS, Email, in-app push) targeting ≥98% delivery reliability.\n• R-04 (Schedule Slippage): 18-day schedule reserve, weekly milestone tracking, and near-critical path monitoring."},
    {"type": "replace_text", "element_id": "PBPB7ypDhX7v3qdg-LBhGCkv7znCcCrCh", "text": "Project Control & Emergency Helplines:\nFormal Change Request Form (CRF) with PM sign-off required for scope modifications. Direct integration with official national helplines: 999 (National Emergency), 16263 (Shastho Batayon), and 333 (Citizen Services)."},
])

# ==================== PAGE 10 ====================
operations.extend([
    {"type": "replace_text", "element_id": "PBKWSSlfHncWgfbb-LBrhJTb1x0D3ghX3", "text": "ShusthoShathi AI"},
    {"type": "replace_text", "element_id": "PBKWSSlfHncWgfbb-LBHJRSwsKR31F7Q6", "text": "Team Responsibilities & M3 Lookahead"},
    {"type": "replace_text", "element_id": "PBKWSSlfHncWgfbb-LBsZM0hSLgQK4dtw", "text": "Team Contributions to Date:\n• Miftahul Islam Tashfin (Project Manager, 32h): WBS, PERT scheduling, baseline budget modeling & project governance.\n• Nipu Basher (Technical Lead, 34h): System architecture, dependency mapping & candidate technology stack evaluation.\n• Abu Bokor Siddik (Customer & Quality Lead, 30h): Figma UI/UX review, bilingual user flows & acceptance criteria definition.\n• Redwan Ahmed (Finance & Procurement Lead, 28h): Cost modeling, Option B commercial comparison & procurement planning.\n• Sadia Islam Dia (Sustainability & Risk Lead, 28h): Risk matrix R-01–R-04, regulatory compliance & M2 documentation.\n\nMilestone 3 Lookahead: Finalize database schema, develop core API services, and initiate bilingual AI prompt testing."},
    {"type": "replace_text", "element_id": "PBKWSSlfHncWgfbb-LBrx2ByGsXsxMRnB", "text": "Emergency Helplines: 999 | 16263 | 333"},
    {"type": "replace_text", "element_id": "PBKWSSlfHncWgfbb-LBpVQZXZJZL6DMM2", "text": "EWU CSE495 Section 01 Team 4"},
    {"type": "replace_text", "element_id": "PBKWSSlfHncWgfbb-LBGrz9Zs531FnXdS", "text": "East West University, Dhaka, Bangladesh"},
])

payload = {
    "transaction_id": transaction_id,
    "page_index": 1,
    "pages": pages,
    "operations": operations,
    "user_intent": "Update presentation slides 1-10 with ShusthoShathi AI verified project plan content"
}

with open(r'c:\Users\sharm\OneDrive\Desktop\SuthoSathi\canva_operations_payload.json', 'w', encoding='utf-8') as out:
    json.dump(payload, out, indent=2)

print(f"Total operations: {len(operations)}")
print(f"Transaction ID: {transaction_id}")

