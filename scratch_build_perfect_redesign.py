import json

with open(r'C:\Users\sharm\.gemini\antigravity\brain\06a19c11-2a8f-4cf2-a533-9c272e30b8ab\.system_generated\steps\669\output.txt', 'r', encoding='utf-8') as f:
    data = json.loads(f.readline())

transaction_id = data['transaction']['transaction_id']
pages = data['pages']

operations = []

# Title
operations.append({
    "type": "update_title",
    "title": "ShusthoShathi AI – CSE495 M2 Project Progress Review"
})

# ==============================================================================
# PAGE 2: Problem & Project Objective
# ==============================================================================
# Header
operations.extend([
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LBfC35W1K6brS8l9", "text": "ShusthoShathi AI"},
    {"type": "resize_element", "element_id": "PBPnP3rrwN3X7yH0-LBfC35W1K6brS8l9", "width": 350},
    {"type": "format_text", "element_id": "PBPnP3rrwN3X7yH0-LBfC35W1K6brS8l9", "formatting": {"font_size": 18, "font_weight": "bold", "color": "#004b87"}},

    # Title
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LBsvXRxXY04mTTjw", "text": "Problem & Project Objective"},
    {"type": "position_element", "element_id": "PBPnP3rrwN3X7yH0-LBsvXRxXY04mTTjw", "top": 200.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PBPnP3rrwN3X7yH0-LBsvXRxXY04mTTjw", "width": 650},
    {"type": "format_text", "element_id": "PBPnP3rrwN3X7yH0-LBsvXRxXY04mTTjw", "formatting": {"font_size": 38, "font_weight": "bold", "color": "#004b87", "line_height": 1.15}},

    # Body
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LBlKyDN79k8Nw7cp", "text": "Core Objective:\nDevelop a bilingual (Bangla & English), responsive web platform that helps individuals and family caregivers organise their healthcare activities in Bangladesh.\n\nStrict Safety Boundary:\nThe system provides general health information and organizational support only. It operates strictly within non-diagnostic, informational boundaries and never replaces professional medical diagnosis, treatment, or prescription advice."},
    {"type": "position_element", "element_id": "PBPnP3rrwN3X7yH0-LBlKyDN79k8Nw7cp", "top": 360.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PBPnP3rrwN3X7yH0-LBlKyDN79k8Nw7cp", "width": 650},
    {"type": "format_text", "element_id": "PBPnP3rrwN3X7yH0-LBlKyDN79k8Nw7cp", "formatting": {"font_size": 17, "font_weight": "normal", "line_height": 1.4, "color": "#333333"}},

    # Pill 1
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LBK1bkmrdMRlhKXV", "text": "01"},
    {"type": "position_element", "element_id": "PBPnP3rrwN3X7yH0-LBK1bkmrdMRlhKXV", "top": 270.0, "left": 1008.0},
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LB19Jj79QXqGSsl0", "text": "Fragmented Family Healthcare\nDisjointed records & unorganized chronic care across members"},
    {"type": "position_element", "element_id": "PBPnP3rrwN3X7yH0-LB19Jj79QXqGSsl0", "top": 260.0, "left": 1080.0},
    {"type": "resize_element", "element_id": "PBPnP3rrwN3X7yH0-LB19Jj79QXqGSsl0", "width": 600},
    {"type": "format_text", "element_id": "PBPnP3rrwN3X7yH0-LB19Jj79QXqGSsl0", "formatting": {"font_size": 16, "font_weight": "bold", "line_height": 1.3, "color": "#ffffff"}},

    # Pill 2
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LB9NRqmTqkRnsL4b", "text": "02"},
    {"type": "position_element", "element_id": "PBPnP3rrwN3X7yH0-LB9NRqmTqkRnsL4b", "top": 505.0, "left": 1008.0},
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LByNlBnPNDm6TZ4T", "text": "Medicine & Appointment Burden\nMissed dosage routines and difficulties coordinating doctor visits"},
    {"type": "position_element", "element_id": "PBPnP3rrwN3X7yH0-LByNlBnPNDm6TZ4T", "top": 495.0, "left": 1080.0},
    {"type": "resize_element", "element_id": "PBPnP3rrwN3X7yH0-LByNlBnPNDm6TZ4T", "width": 600},
    {"type": "format_text", "element_id": "PBPnP3rrwN3X7yH0-LByNlBnPNDm6TZ4T", "formatting": {"font_size": 16, "font_weight": "bold", "line_height": 1.3, "color": "#ffffff"}},

    # Pill 3
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LB9v4dS0hhzjXFqy", "text": "03"},
    {"type": "position_element", "element_id": "PBPnP3rrwN3X7yH0-LB9v4dS0hhzjXFqy", "top": 740.0, "left": 1008.0},
    {"type": "replace_text", "element_id": "PBPnP3rrwN3X7yH0-LBh5ZmwnyBNgRBFf", "text": "Inaccessible Health Information\nLack of verified, bilingual healthcare guidance during urgent needs"},
    {"type": "position_element", "element_id": "PBPnP3rrwN3X7yH0-LBh5ZmwnyBNgRBFf", "top": 730.0, "left": 1080.0},
    {"type": "resize_element", "element_id": "PBPnP3rrwN3X7yH0-LBh5ZmwnyBNgRBFf", "width": 600},
    {"type": "format_text", "element_id": "PBPnP3rrwN3X7yH0-LBh5ZmwnyBNgRBFf", "formatting": {"font_size": 16, "font_weight": "bold", "line_height": 1.3, "color": "#ffffff"}},
])

# ==============================================================================
# PAGE 3: Proposed Solution
# ==============================================================================
# Header
operations.extend([
    {"type": "replace_text", "element_id": "PBTvsYFVjBRK4THM-LBRPlPp7vHK0wmpf", "text": "ShusthoShathi AI"},
    {"type": "resize_element", "element_id": "PBTvsYFVjBRK4THM-LBRPlPp7vHK0wmpf", "width": 350},
    {"type": "format_text", "element_id": "PBTvsYFVjBRK4THM-LBRPlPp7vHK0wmpf", "formatting": {"font_size": 18, "font_weight": "bold", "color": "#004b87"}},

    # Single Clean Title (clear the second box)
    {"type": "replace_text", "element_id": "PBTvsYFVjBRK4THM-LBxywbjhGkfbTGxS", "text": "Proposed Solution"},
    {"type": "position_element", "element_id": "PBTvsYFVjBRK4THM-LBxywbjhGkfbTGxS", "top": 190.0, "left": 1060.0},
    {"type": "resize_element", "element_id": "PBTvsYFVjBRK4THM-LBxywbjhGkfbTGxS", "width": 700},
    {"type": "format_text", "element_id": "PBTvsYFVjBRK4THM-LBxywbjhGkfbTGxS", "formatting": {"font_size": 38, "font_weight": "bold", "color": "#004b87"}},

    {"type": "replace_text", "element_id": "PBTvsYFVjBRK4THM-LBQtr5hpCZ6p6BDT", "text": "Smart Family Healthcare Assistance Platform"},
    {"type": "position_element", "element_id": "PBTvsYFVjBRK4THM-LBQtr5hpCZ6p6BDT", "top": 245.0, "left": 1060.0},
    {"type": "resize_element", "element_id": "PBTvsYFVjBRK4THM-LBQtr5hpCZ6p6BDT", "width": 700},
    {"type": "format_text", "element_id": "PBTvsYFVjBRK4THM-LBQtr5hpCZ6p6BDT", "formatting": {"font_size": 18, "font_weight": "bold", "color": "#008080"}},

    # Body
    {"type": "replace_text", "element_id": "PBTvsYFVjBRK4THM-LB9Fcw0FrkzM4TBt", "text": "A responsive, bilingual (Bangla and English) web application tailored for individuals and family caregivers in Bangladesh.\n\nKey Capabilities:\n• Centralized family health coordination and multi-profile management\n• Structured medicine tracking and user-configured dosage reminders\n• Doctor directory, appointment logging, and visit record tracking\n\nSafety Boundary:\nAI provides general health information only and strictly does not diagnose or prescribe."},
    {"type": "position_element", "element_id": "PBTvsYFVjBRK4THM-LB9Fcw0FrkzM4TBt", "top": 330.0, "left": 1060.0},
    {"type": "resize_element", "element_id": "PBTvsYFVjBRK4THM-LB9Fcw0FrkzM4TBt", "width": 700},
    {"type": "format_text", "element_id": "PBTvsYFVjBRK4THM-LB9Fcw0FrkzM4TBt", "formatting": {"font_size": 16, "font_weight": "normal", "line_height": 1.4, "color": "#333333"}},

    # Left Pills
    {"type": "replace_text", "element_id": "PBTvsYFVjBRK4THM-LBDRyzjX7vpQ9bpg", "text": "Bilingual AI Health Assistant\nGeneral health guidance with strict non-diagnostic safety guardrails"},
    {"type": "position_element", "element_id": "PBTvsYFVjBRK4THM-LBDRyzjX7vpQ9bpg", "top": 405.0, "left": 310.0},
    {"type": "resize_element", "element_id": "PBTvsYFVjBRK4THM-LBDRyzjX7vpQ9bpg", "width": 460},
    {"type": "format_text", "element_id": "PBTvsYFVjBRK4THM-LBDRyzjX7vpQ9bpg", "formatting": {"font_size": 15, "font_weight": "bold", "line_height": 1.3, "color": "#004b87"}},

    {"type": "replace_text", "element_id": "PBTvsYFVjBRK4THM-LBl8GT2d9vYVqDDg", "text": "Medicine & Appointment Hub\nUser-entered dosage schedules, alert reminders & visit history"},
    {"type": "position_element", "element_id": "PBTvsYFVjBRK4THM-LBl8GT2d9vYVqDDg", "top": 580.0, "left": 310.0},
    {"type": "resize_element", "element_id": "PBTvsYFVjBRK4THM-LBl8GT2d9vYVqDDg", "width": 460},
    {"type": "format_text", "element_id": "PBTvsYFVjBRK4THM-LBl8GT2d9vYVqDDg", "formatting": {"font_size": 15, "font_weight": "bold", "line_height": 1.3, "color": "#004b87"}},

    {"type": "replace_text", "element_id": "PBTvsYFVjBRK4THM-LBXSSWY183RZqQCK", "text": "Family Dashboard & Emergency SOS\nMulti-profile caregiving & quick access to national emergency helplines"},
    {"type": "position_element", "element_id": "PBTvsYFVjBRK4THM-LBXSSWY183RZqQCK", "top": 755.0, "left": 310.0},
    {"type": "resize_element", "element_id": "PBTvsYFVjBRK4THM-LBXSSWY183RZqQCK", "width": 460},
    {"type": "format_text", "element_id": "PBTvsYFVjBRK4THM-LBXSSWY183RZqQCK", "formatting": {"font_size": 15, "font_weight": "bold", "line_height": 1.3, "color": "#004b87"}},
])

# ==============================================================================
# PAGE 4: Five Core Modules
# ==============================================================================
# Header
operations.extend([
    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBPXgvCNPT4KbpDB", "text": "ShusthoShathi AI"},
    {"type": "resize_element", "element_id": "PBwX6dFfR31DcSCB-LBPXgvCNPT4KbpDB", "width": 350},
    {"type": "format_text", "element_id": "PBwX6dFfR31DcSCB-LBPXgvCNPT4KbpDB", "formatting": {"font_size": 18, "font_weight": "bold", "color": "#004b87"}},

    # Main Title
    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBfzB4pLcWxdBHh9", "text": "Five Core Implementation Modules"},
    {"type": "position_element", "element_id": "PBwX6dFfR31DcSCB-LBfzB4pLcWxdBHh9", "top": 150.0, "left": 300.0},
    {"type": "resize_element", "element_id": "PBwX6dFfR31DcSCB-LBfzB4pLcWxdBHh9", "width": 1320},
    {"type": "format_text", "element_id": "PBwX6dFfR31DcSCB-LBfzB4pLcWxdBHh9", "formatting": {"font_size": 38, "font_weight": "bold", "color": "#004b87", "text_align": "center"}},

    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBkFdf83XW2jblb9", "text": "Approved Initial Implementation Baseline (Additional Figma Features Deferred to Future Scope)"},
    {"type": "position_element", "element_id": "PBwX6dFfR31DcSCB-LBkFdf83XW2jblb9", "top": 210.0, "left": 300.0},
    {"type": "resize_element", "element_id": "PBwX6dFfR31DcSCB-LBkFdf83XW2jblb9", "width": 1320},
    {"type": "format_text", "element_id": "PBwX6dFfR31DcSCB-LBkFdf83XW2jblb9", "formatting": {"font_size": 17, "font_weight": "normal", "color": "#008080", "text_align": "center"}},

    # 4 Cards
    # Card 1: 1. AI Health Assistant
    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LB8xnlykrbkb2jLS", "text": "1. AI Health Assistant"},
    {"type": "position_element", "element_id": "PBwX6dFfR31DcSCB-LB8xnlykrbkb2jLS", "top": 510.0, "left": 200.0},
    {"type": "resize_element", "element_id": "PBwX6dFfR31DcSCB-LB8xnlykrbkb2jLS", "width": 300},
    {"type": "format_text", "element_id": "PBwX6dFfR31DcSCB-LB8xnlykrbkb2jLS", "formatting": {"font_size": 20, "font_weight": "bold", "color": "#004b87", "text_align": "center"}},

    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBkxYKYSGhtLr3M1", "text": "Bilingual AI assistant providing general wellness information. Operates with strict safety guardrails: zero prescription or diagnostic advice, with mandatory medical disclaimers."},
    {"type": "position_element", "element_id": "PBwX6dFfR31DcSCB-LBkxYKYSGhtLr3M1", "top": 570.0, "left": 200.0},
    {"type": "resize_element", "element_id": "PBwX6dFfR31DcSCB-LBkxYKYSGhtLr3M1", "width": 300},
    {"type": "format_text", "element_id": "PBwX6dFfR31DcSCB-LBkxYKYSGhtLr3M1", "formatting": {"font_size": 14, "line_height": 1.35, "color": "#333333", "text_align": "center"}},

    # Card 2: 2. Medicine Reminders
    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBQxMDVp12NqYdM6", "text": "2. Medicine Reminders"},
    {"type": "position_element", "element_id": "PBwX6dFfR31DcSCB-LBQxMDVp12NqYdM6", "top": 510.0, "left": 610.0},
    {"type": "resize_element", "element_id": "PBwX6dFfR31DcSCB-LBQxMDVp12NqYdM6", "width": 300},
    {"type": "format_text", "element_id": "PBwX6dFfR31DcSCB-LBQxMDVp12NqYdM6", "formatting": {"font_size": 20, "font_weight": "bold", "color": "#004b87", "text_align": "center"}},

    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBmdNjXTXpKC4PBv", "text": "User-entered dosage schedules from existing prescriptions, automated alert reminders, adherence tracking (Taken/Skipped), and medication history records."},
    {"type": "position_element", "element_id": "PBwX6dFfR31DcSCB-LBmdNjXTXpKC4PBv", "top": 570.0, "left": 610.0},
    {"type": "resize_element", "element_id": "PBwX6dFfR31DcSCB-LBmdNjXTXpKC4PBv", "width": 300},
    {"type": "format_text", "element_id": "PBwX6dFfR31DcSCB-LBmdNjXTXpKC4PBv", "formatting": {"font_size": 14, "line_height": 1.35, "color": "#333333", "text_align": "center"}},

    # Card 3: 3. Doctor Appointments
    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBYLLtKkpH3CZ0CZ", "text": "3. Doctor Appointments"},
    {"type": "position_element", "element_id": "PBwX6dFfR31DcSCB-LBYLLtKkpH3CZ0CZ", "top": 510.0, "left": 1010.0},
    {"type": "resize_element", "element_id": "PBwX6dFfR31DcSCB-LBYLLtKkpH3CZ0CZ", "width": 300},
    {"type": "format_text", "element_id": "PBwX6dFfR31DcSCB-LBYLLtKkpH3CZ0CZ", "formatting": {"font_size": 20, "font_weight": "bold", "color": "#004b87", "text_align": "center"}},

    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBbb7MhXhSM7rg80", "text": "Management of doctor profiles, past consultation history, upcoming appointment schedules, calendar synching, and visit preparation notes."},
    {"type": "position_element", "element_id": "PBwX6dFfR31DcSCB-LBbb7MhXhSM7rg80", "top": 570.0, "left": 1010.0},
    {"type": "resize_element", "element_id": "PBwX6dFfR31DcSCB-LBbb7MhXhSM7rg80", "width": 300},
    {"type": "format_text", "element_id": "PBwX6dFfR31DcSCB-LBbb7MhXhSM7rg80", "formatting": {"font_size": 14, "line_height": 1.35, "color": "#333333", "text_align": "center"}},

    # Card 4: 4. Family Hub & 5. Emergency Contacts
    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LBLC31zR1QNJjS78", "text": "4. Family Hub & 5. SOS"},
    {"type": "position_element", "element_id": "PBwX6dFfR31DcSCB-LBLC31zR1QNJjS78", "top": 510.0, "left": 1410.0},
    {"type": "resize_element", "element_id": "PBwX6dFfR31DcSCB-LBLC31zR1QNJjS78", "width": 300},
    {"type": "format_text", "element_id": "PBwX6dFfR31DcSCB-LBLC31zR1QNJjS78", "formatting": {"font_size": 20, "font_weight": "bold", "color": "#004b87", "text_align": "center"}},

    {"type": "replace_text", "element_id": "PBwX6dFfR31DcSCB-LB5PgQRsZ68dT3vK", "text": "• Family Healthcare Dashboard: Multi-member family profiles with 1-click caregiver switching.\n• Emergency Contacts: Quick access to national helplines (999, 16263, 333) and personal SOS contacts."},
    {"type": "position_element", "element_id": "PBwX6dFfR31DcSCB-LB5PgQRsZ68dT3vK", "top": 570.0, "left": 1410.0},
    {"type": "resize_element", "element_id": "PBwX6dFfR31DcSCB-LB5PgQRsZ68dT3vK", "width": 300},
    {"type": "format_text", "element_id": "PBwX6dFfR31DcSCB-LB5PgQRsZ68dT3vK", "formatting": {"font_size": 14, "line_height": 1.35, "color": "#333333", "text_align": "center"}},
])

# ==============================================================================
# PAGE 5: Scope & Acceptance Criteria
# ==============================================================================
# Header
operations.extend([
    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LBlKbVQ1KjLXpN7p", "text": "ShusthoShathi AI"},
    {"type": "resize_element", "element_id": "PBwKrBFYtn5vf3PT-LBlKbVQ1KjLXpN7p", "width": 350},
    {"type": "format_text", "element_id": "PBwKrBFYtn5vf3PT-LBlKbVQ1KjLXpN7p", "formatting": {"font_size": 18, "font_weight": "bold", "color": "#004b87"}},

    # Title
    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LBFBJ31p5HF7RFtX", "text": "Project Scope & Acceptance Criteria"},
    {"type": "position_element", "element_id": "PBwKrBFYtn5vf3PT-LBFBJ31p5HF7RFtX", "top": 180.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PBwKrBFYtn5vf3PT-LBFBJ31p5HF7RFtX", "width": 1000},
    {"type": "format_text", "element_id": "PBwKrBFYtn5vf3PT-LBFBJ31p5HF7RFtX", "formatting": {"font_size": 38, "font_weight": "bold", "color": "#004b87"}},

    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LB2lJCc0dLtlv3wh", "text": "Clear Functional Boundaries and Measurable Quality Standards"},
    {"type": "position_element", "element_id": "PBwKrBFYtn5vf3PT-LB2lJCc0dLtlv3wh", "top": 235.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PBwKrBFYtn5vf3PT-LB2lJCc0dLtlv3wh", "width": 1000},
    {"type": "format_text", "element_id": "PBwKrBFYtn5vf3PT-LB2lJCc0dLtlv3wh", "formatting": {"font_size": 18, "font_weight": "normal", "color": "#008080"}},

    # Box 1: In Scope
    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LB3rBFFbZ2MvJLWn", "text": "In-Scope (Approved Baseline)"},
    {"type": "position_element", "element_id": "PBwKrBFYtn5vf3PT-LB3rBFFbZ2MvJLWn", "top": 320.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PBwKrBFYtn5vf3PT-LB3rBFFbZ2MvJLWn", "width": 700},
    {"type": "format_text", "element_id": "PBwKrBFYtn5vf3PT-LB3rBFFbZ2MvJLWn", "formatting": {"font_size": 22, "font_weight": "bold", "color": "#004b87"}},

    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LB7Gdlml48d81zqK", "text": "• Five approved core modules (AI Assistant, Reminders, Appointments, Family Hub, SOS)\n• Responsive web application (Mobile, Tablet, Desktop viewports)\n• Bilingual Bangla and English user interface\n• Secure authentication, role-based access & family profile switching\n• Comprehensive testing, validation & technical documentation"},
    {"type": "position_element", "element_id": "PBwKrBFYtn5vf3PT-LB7Gdlml48d81zqK", "top": 365.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PBwKrBFYtn5vf3PT-LB7Gdlml48d81zqK", "width": 700},
    {"type": "format_text", "element_id": "PBwKrBFYtn5vf3PT-LB7Gdlml48d81zqK", "formatting": {"font_size": 15, "line_height": 1.4, "color": "#333333"}},

    # Box 2: Out of Scope
    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LBJ6DGbqLkKqzMHm", "text": "Out-of-Scope (Strict Boundaries)"},
    {"type": "position_element", "element_id": "PBwKrBFYtn5vf3PT-LBJ6DGbqLkKqzMHm", "top": 320.0, "left": 990.0},
    {"type": "resize_element", "element_id": "PBwKrBFYtn5vf3PT-LBJ6DGbqLkKqzMHm", "width": 700},
    {"type": "format_text", "element_id": "PBwKrBFYtn5vf3PT-LBJ6DGbqLkKqzMHm", "formatting": {"font_size": 22, "font_weight": "bold", "color": "#cc0000"}},

    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LBf0XHn9wTMrwTzJ", "text": "• Professional medical diagnosis or clinical decision support\n• Personalized treatment plans or prescription recommendations\n• Telemedicine, live video calls or remote doctor consultations\n• E-pharmacy, online medicine purchasing and payment transactions\n• Direct integration with external hospital EMR/EHR systems"},
    {"type": "position_element", "element_id": "PBwKrBFYtn5vf3PT-LBf0XHn9wTMrwTzJ", "top": 365.0, "left": 990.0},
    {"type": "resize_element", "element_id": "PBwKrBFYtn5vf3PT-LBf0XHn9wTMrwTzJ", "width": 700},
    {"type": "format_text", "element_id": "PBwKrBFYtn5vf3PT-LBf0XHn9wTMrwTzJ", "formatting": {"font_size": 15, "line_height": 1.4, "color": "#333333"}},

    # Box 3: Acceptance Criteria Part 1
    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LBB7dcBqVh5wthSQ", "text": "Measurable Acceptance Criteria (UI & AI Safety)"},
    {"type": "position_element", "element_id": "PBwKrBFYtn5vf3PT-LBB7dcBqVh5wthSQ", "top": 620.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PBwKrBFYtn5vf3PT-LBB7dcBqVh5wthSQ", "width": 700},
    {"type": "format_text", "element_id": "PBwKrBFYtn5vf3PT-LBB7dcBqVh5wthSQ", "formatting": {"font_size": 22, "font_weight": "bold", "color": "#004b87"}},

    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LBCbb5w5bmD94z8h", "text": "• Responsive across Mobile (360px+), Tablet (768px), and Desktop (1280px+)\n• Sub-3s initial page load on standard 4G connections without visual clipping\n• 100% compliance: mandatory medical disclaimer on all AI-generated outputs\n• Strict hard rejection of diagnostic or prescribing queries with professional redirect"},
    {"type": "position_element", "element_id": "PBwKrBFYtn5vf3PT-LBCbb5w5bmD94z8h", "top": 665.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PBwKrBFYtn5vf3PT-LBCbb5w5bmD94z8h", "width": 700},
    {"type": "format_text", "element_id": "PBwKrBFYtn5vf3PT-LBCbb5w5bmD94z8h", "formatting": {"font_size": 15, "line_height": 1.4, "color": "#333333"}},

    # Box 4: Acceptance Criteria Part 2
    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LB50cjQZjdJ3gfym", "text": "Measurable Acceptance Criteria (Care & Operations)"},
    {"type": "position_element", "element_id": "PBwKrBFYtn5vf3PT-LB50cjQZjdJ3gfym", "top": 620.0, "left": 990.0},
    {"type": "resize_element", "element_id": "PBwKrBFYtn5vf3PT-LB50cjQZjdJ3gfym", "width": 700},
    {"type": "format_text", "element_id": "PBwKrBFYtn5vf3PT-LB50cjQZjdJ3gfym", "formatting": {"font_size": 22, "font_weight": "bold", "color": "#004b87"}},

    {"type": "replace_text", "element_id": "PBwKrBFYtn5vf3PT-LBHFLQ17zwgfSFSd", "text": "• High reliability for scheduled reminder notifications via SMS and web alerts\n• User-entered dosage schedules with real-time adherence logging (Taken/Skipped)\n• Seamless single-session family profile switching in <1.0 second\n• Immediate 1-tap dialing to official Bangladesh helplines (999, 16263, 333)"},
    {"type": "position_element", "element_id": "PBwKrBFYtn5vf3PT-LBHFLQ17zwgfSFSd", "top": 665.0, "left": 990.0},
    {"type": "resize_element", "element_id": "PBwKrBFYtn5vf3PT-LBHFLQ17zwgfSFSd", "width": 700},
    {"type": "format_text", "element_id": "PBwKrBFYtn5vf3PT-LBHFLQ17zwgfSFSd", "formatting": {"font_size": 15, "line_height": 1.4, "color": "#333333"}},
])

# ==============================================================================
# PAGE 6: Work Breakdown Structure (WBS)
# ==============================================================================
# Header
operations.extend([
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBCB5Q3J7SHKrTkW", "text": "ShusthoShathi AI"},
    {"type": "resize_element", "element_id": "PBsWjZj5WvwkF3sG-LBCB5Q3J7SHKrTkW", "width": 350},
    {"type": "format_text", "element_id": "PBsWjZj5WvwkF3sG-LBCB5Q3J7SHKrTkW", "formatting": {"font_size": 18, "font_weight": "bold", "color": "#004b87"}},

    # Title
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LB5fmqsVTcCKLzFx", "text": "Work Breakdown Structure"},
    {"type": "position_element", "element_id": "PBsWjZj5WvwkF3sG-LB5fmqsVTcCKLzFx", "top": 200.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PBsWjZj5WvwkF3sG-LB5fmqsVTcCKLzFx", "width": 650},
    {"type": "format_text", "element_id": "PBsWjZj5WvwkF3sG-LB5fmqsVTcCKLzFx", "formatting": {"font_size": 38, "font_weight": "bold", "color": "#004b87"}},

    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBlsMTc0ZsblBfrv", "text": "Eight Level-2 Work Packages | Exactly 630 Total Hours"},
    {"type": "position_element", "element_id": "PBsWjZj5WvwkF3sG-LBlsMTc0ZsblBfrv", "top": 255.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PBsWjZj5WvwkF3sG-LBlsMTc0ZsblBfrv", "width": 650},
    {"type": "format_text", "element_id": "PBsWjZj5WvwkF3sG-LBlsMTc0ZsblBfrv", "formatting": {"font_size": 18, "font_weight": "bold", "color": "#008080"}},

    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBsgTkNKQKcZNz9R", "text": ""},

    # Left Box
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBrlmr2Hkklk261g", "text": "Project Effort & Governance:\n• Total Planned Effort: Exactly 630 student hours (~126h per member, planned 15h/week/student).\n• Complete Lifecycle: Structured into 8 Level-2 work packages covering planning, architecture, development, testing, and governance.\n• Directly maps to schedule PERT activities and Milestone deliverables."},
    {"type": "position_element", "element_id": "PBsWjZj5WvwkF3sG-LBrlmr2Hkklk261g", "top": 330.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PBsWjZj5WvwkF3sG-LBrlmr2Hkklk261g", "width": 650},
    {"type": "format_text", "element_id": "PBsWjZj5WvwkF3sG-LBrlmr2Hkklk261g", "formatting": {"font_size": 16, "line_height": 1.4, "color": "#333333"}},

    # 4 Cards on Right
    # Card 1: 1.1 & 1.2
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LB9ZrTjzpHWKNf5X", "text": "WP 1.1 & 1.2: Planning & Architecture"},
    {"type": "position_element", "element_id": "PBsWjZj5WvwkF3sG-LB9ZrTjzpHWKNf5X", "top": 210.0, "left": 880.0},
    {"type": "resize_element", "element_id": "PBsWjZj5WvwkF3sG-LB9ZrTjzpHWKNf5X", "width": 420},
    {"type": "format_text", "element_id": "PBsWjZj5WvwkF3sG-LB9ZrTjzpHWKNf5X", "formatting": {"font_size": 18, "font_weight": "bold", "color": "#004b87"}},

    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBhsYmg8bXYDtGmC", "text": "• 1.1 Project Planning (65h | Lead: Project Manager)\n• 1.2 System Design & Architecture (55h | Lead: Tech Lead)\nScope definition, regulatory analysis, database & API design."},
    {"type": "position_element", "element_id": "PBsWjZj5WvwkF3sG-LBhsYmg8bXYDtGmC", "top": 255.0, "left": 880.0},
    {"type": "resize_element", "element_id": "PBsWjZj5WvwkF3sG-LBhsYmg8bXYDtGmC", "width": 420},
    {"type": "format_text", "element_id": "PBsWjZj5WvwkF3sG-LBhsYmg8bXYDtGmC", "formatting": {"font_size": 14, "line_height": 1.35, "color": "#333333"}},

    # Card 2: 1.3 & 1.4
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBVP9Ss9PzDjvCJ7", "text": "WP 1.3 & 1.4: Design & Development"},
    {"type": "position_element", "element_id": "PBsWjZj5WvwkF3sG-LBVP9Ss9PzDjvCJ7", "top": 210.0, "left": 1330.0},
    {"type": "resize_element", "element_id": "PBsWjZj5WvwkF3sG-LBVP9Ss9PzDjvCJ7", "width": 420},
    {"type": "format_text", "element_id": "PBsWjZj5WvwkF3sG-LBVP9Ss9PzDjvCJ7", "formatting": {"font_size": 18, "font_weight": "bold", "color": "#004b87"}},

    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBznsZ27GlSG26By", "text": "• 1.3 UI/UX Design (80h | Lead: Customer Lead)\n• 1.4 Core Development (190h | Lead: Technical Lead)\nFigma responsive components, backend services & frontend UI."},
    {"type": "position_element", "element_id": "PBsWjZj5WvwkF3sG-LBznsZ27GlSG26By", "top": 255.0, "left": 1330.0},
    {"type": "resize_element", "element_id": "PBsWjZj5WvwkF3sG-LBznsZ27GlSG26By", "width": 420},
    {"type": "format_text", "element_id": "PBsWjZj5WvwkF3sG-LBznsZ27GlSG26By", "formatting": {"font_size": 14, "line_height": 1.35, "color": "#333333"}},

    # Card 3: 1.5 & 1.6
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBZB0Mp7ZpJX3fry", "text": "WP 1.5 & 1.6: Integration & Validation"},
    {"type": "position_element", "element_id": "PBsWjZj5WvwkF3sG-LBZB0Mp7ZpJX3fry", "top": 520.0, "left": 880.0},
    {"type": "resize_element", "element_id": "PBsWjZj5WvwkF3sG-LBZB0Mp7ZpJX3fry", "width": 420},
    {"type": "format_text", "element_id": "PBsWjZj5WvwkF3sG-LBZB0Mp7ZpJX3fry", "formatting": {"font_size": 18, "font_weight": "bold", "color": "#004b87"}},

    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LB8phhWgbGHbQv4T", "text": "• 1.5 System Integration (60h | Lead: Technical Lead)\n• 1.6 Testing & Validation (80h | Lead: Customer Lead)\nModule integration, unit/UAT testing, and AI safety verification."},
    {"type": "position_element", "element_id": "PBsWjZj5WvwkF3sG-LB8phhWgbGHbQv4T", "top": 565.0, "left": 880.0},
    {"type": "resize_element", "element_id": "PBsWjZj5WvwkF3sG-LB8phhWgbGHbQv4T", "width": 420},
    {"type": "format_text", "element_id": "PBsWjZj5WvwkF3sG-LB8phhWgbGHbQv4T", "formatting": {"font_size": 14, "line_height": 1.35, "color": "#333333"}},

    # Card 4: 1.7 & 1.8
    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LBBqR94gXpVkKHrr", "text": "WP 1.7 & 1.8: Evaluation & Governance"},
    {"type": "position_element", "element_id": "PBsWjZj5WvwkF3sG-LBBqR94gXpVkKHrr", "top": 520.0, "left": 1330.0},
    {"type": "resize_element", "element_id": "PBsWjZj5WvwkF3sG-LBBqR94gXpVkKHrr", "width": 420},
    {"type": "format_text", "element_id": "PBsWjZj5WvwkF3sG-LBBqR94gXpVkKHrr", "formatting": {"font_size": 18, "font_weight": "bold", "color": "#004b87"}},

    {"type": "replace_text", "element_id": "PBsWjZj5WvwkF3sG-LB4VgDvLlcDnRTC3", "text": "• 1.7 Project Evaluation & Security (50h | Lead: PM)\n• 1.8 Finalisation & Delivery (50h | Lead: Finance Lead)\nSecurity hardening, budget tracking, and M2/M3 deliverables."},
    {"type": "position_element", "element_id": "PBsWjZj5WvwkF3sG-LB4VgDvLlcDnRTC3", "top": 565.0, "left": 1330.0},
    {"type": "resize_element", "element_id": "PBsWjZj5WvwkF3sG-LB4VgDvLlcDnRTC3", "width": 420},
    {"type": "format_text", "element_id": "PBsWjZj5WvwkF3sG-LB4VgDvLlcDnRTC3", "formatting": {"font_size": 14, "line_height": 1.35, "color": "#333333"}},
])

# ==============================================================================
# PAGE 7: Project Schedule & PERT Analysis
# ==============================================================================
# Header
operations.extend([
    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBjL6ZYTxkGzl7Fx", "text": "ShusthoShathi AI"},
    {"type": "resize_element", "element_id": "PByTjqRWHq9yrh2f-LBjL6ZYTxkGzl7Fx", "width": 350},
    {"type": "format_text", "element_id": "PByTjqRWHq9yrh2f-LBjL6ZYTxkGzl7Fx", "formatting": {"font_size": 18, "font_weight": "bold", "color": "#004b87"}},

    # Title
    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBnS711hdbt9ws7M", "text": "Project Schedule & PERT Analysis"},
    {"type": "position_element", "element_id": "PByTjqRWHq9yrh2f-LBnS711hdbt9ws7M", "top": 180.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PByTjqRWHq9yrh2f-LBnS711hdbt9ws7M", "width": 900},
    {"type": "format_text", "element_id": "PByTjqRWHq9yrh2f-LBnS711hdbt9ws7M", "formatting": {"font_size": 38, "font_weight": "bold", "color": "#004b87"}},

    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBgKy06vmCF8l2HY", "text": "Critical Path & Float Analysis (13 Activities, 60-Day Delivery Baseline)"},
    {"type": "position_element", "element_id": "PByTjqRWHq9yrh2f-LBgKy06vmCF8l2HY", "top": 235.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PByTjqRWHq9yrh2f-LBgKy06vmCF8l2HY", "width": 900},
    {"type": "format_text", "element_id": "PByTjqRWHq9yrh2f-LBgKy06vmCF8l2HY", "formatting": {"font_size": 18, "font_weight": "normal", "color": "#008080"}},

    # Row 1
    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBvMddL92j7hpY7Q", "text": "1. PERT Expected Duration: 42 Working Days"},
    {"type": "position_element", "element_id": "PByTjqRWHq9yrh2f-LBvMddL92j7hpY7Q", "top": 300.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PByTjqRWHq9yrh2f-LBvMddL92j7hpY7Q", "width": 800},
    {"type": "format_text", "element_id": "PByTjqRWHq9yrh2f-LBvMddL92j7hpY7Q", "formatting": {"font_size": 20, "font_weight": "bold", "color": "#004b87"}},

    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBF3g0YbH5NZSGT2", "text": "Estimated via 3-point PERT formula: te = (to + 4tm + tp)/6 across 13 activities (A to M).\nCritical path variance = 7.14, standard deviation σ = 2.67 days."},
    {"type": "position_element", "element_id": "PByTjqRWHq9yrh2f-LBF3g0YbH5NZSGT2", "top": 340.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PByTjqRWHq9yrh2f-LBF3g0YbH5NZSGT2", "width": 800},
    {"type": "format_text", "element_id": "PByTjqRWHq9yrh2f-LBF3g0YbH5NZSGT2", "formatting": {"font_size": 15, "line_height": 1.35, "color": "#333333"}},

    # Row 2
    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBRyg5W2sWnLDr9h", "text": "2. Critical Path: A → B → E → G → J → L → M"},
    {"type": "position_element", "element_id": "PByTjqRWHq9yrh2f-LBRyg5W2sWnLDr9h", "top": 420.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PByTjqRWHq9yrh2f-LBRyg5W2sWnLDr9h", "width": 800},
    {"type": "format_text", "element_id": "PByTjqRWHq9yrh2f-LBRyg5W2sWnLDr9h", "formatting": {"font_size": 20, "font_weight": "bold", "color": "#cc0000"}},

    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBy476dS8skPWsMm", "text": "Scope (4d) → UI/UX (5d) → Backend Core (10d) → Integration (8d) → Testing (7d) → Staging (4d) → Review (4d) = 42 working days (Zero Float)."},
    {"type": "position_element", "element_id": "PByTjqRWHq9yrh2f-LBy476dS8skPWsMm", "top": 460.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PByTjqRWHq9yrh2f-LBy476dS8skPWsMm", "width": 800},
    {"type": "format_text", "element_id": "PByTjqRWHq9yrh2f-LBy476dS8skPWsMm", "formatting": {"font_size": 15, "line_height": 1.35, "color": "#333333"}},

    # Row 3
    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBJBl5pYVs7xlVQz", "text": "3. Dual Near-Critical Paths (Total Float = 1.0 Day)"},
    {"type": "position_element", "element_id": "PByTjqRWHq9yrh2f-LBJBl5pYVs7xlVQz", "top": 540.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PByTjqRWHq9yrh2f-LBJBl5pYVs7xlVQz", "width": 800},
    {"type": "format_text", "element_id": "PByTjqRWHq9yrh2f-LBJBl5pYVs7xlVQz", "formatting": {"font_size": 20, "font_weight": "bold", "color": "#f0ad4e"}},

    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBgfzmRJVtjNq3KQ", "text": "Activity D (Database Setup, 4d, TF = 1.0d) and Activity F (Frontend Modules, 9d, TF = 1.0d) have only 1 day total float and are monitored closely to prevent delay."},
    {"type": "position_element", "element_id": "PByTjqRWHq9yrh2f-LBgfzmRJVtjNq3KQ", "top": 580.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PByTjqRWHq9yrh2f-LBgfzmRJVtjNq3KQ", "width": 800},
    {"type": "format_text", "element_id": "PByTjqRWHq9yrh2f-LBgfzmRJVtjNq3KQ", "formatting": {"font_size": 15, "line_height": 1.35, "color": "#333333"}},

    # Row 4
    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LB43XM5gRwqTLd9f", "text": "4. Planned Delivery Baseline: 60 Working Days (18d Reserve)"},
    {"type": "position_element", "element_id": "PByTjqRWHq9yrh2f-LB43XM5gRwqTLd9f", "top": 660.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PByTjqRWHq9yrh2f-LB43XM5gRwqTLd9f", "width": 800},
    {"type": "format_text", "element_id": "PByTjqRWHq9yrh2f-LB43XM5gRwqTLd9f", "formatting": {"font_size": 20, "font_weight": "bold", "color": "#008080"}},

    {"type": "replace_text", "element_id": "PByTjqRWHq9yrh2f-LBXW3zjQN32vkXFZ", "text": "Planned delivery baseline is 60 working days (~12 weeks) with an 18-day managerial schedule reserve for iterations and QA, fitting safely within the 60–80 day semester window."},
    {"type": "position_element", "element_id": "PByTjqRWHq9yrh2f-LBXW3zjQN32vkXFZ", "top": 700.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PByTjqRWHq9yrh2f-LBXW3zjQN32vkXFZ", "width": 800},
    {"type": "format_text", "element_id": "PByTjqRWHq9yrh2f-LBXW3zjQN32vkXFZ", "formatting": {"font_size": 15, "line_height": 1.35, "color": "#333333"}},
])

# ==============================================================================
# PAGE 8: Budget & Delivery Options
# ==============================================================================
# Header
operations.extend([
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBXnD8bwvLTq1zvg", "text": "ShusthoShathi AI"},
    {"type": "resize_element", "element_id": "PBcvKDbDR7C6rYk8-LBXnD8bwvLTq1zvg", "width": 350},
    {"type": "format_text", "element_id": "PBcvKDbDR7C6rYk8-LBXnD8bwvLTq1zvg", "formatting": {"font_size": 18, "font_weight": "bold", "color": "#004b87"}},

    # Title
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBGFg1vpZkzNHcb2", "text": "Budget & Delivery Options"},
    {"type": "position_element", "element_id": "PBcvKDbDR7C6rYk8-LBGFg1vpZkzNHcb2", "top": 180.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PBcvKDbDR7C6rYk8-LBGFg1vpZkzNHcb2", "width": 800},
    {"type": "format_text", "element_id": "PBcvKDbDR7C6rYk8-LBGFg1vpZkzNHcb2", "formatting": {"font_size": 38, "font_weight": "bold", "color": "#004b87"}},

    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LB0T2b76XmJMHxny", "text": "Option A (Recommended Lean Baseline) vs Option B (Expanded Delivery)"},
    {"type": "position_element", "element_id": "PBcvKDbDR7C6rYk8-LB0T2b76XmJMHxny", "top": 235.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PBcvKDbDR7C6rYk8-LB0T2b76XmJMHxny", "width": 800},
    {"type": "format_text", "element_id": "PBcvKDbDR7C6rYk8-LB0T2b76XmJMHxny", "formatting": {"font_size": 18, "font_weight": "normal", "color": "#008080"}},

    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBns1nMryWx7FXkX", "text": ""},

    # Left Body
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBLCv5H1jS7mfnyk", "text": "Option A — Lean Baseline (Approved Initial Scope):\n• Five approved core modules.\n• Direct cash subtotal: BDT 56,000 (Cloud hosting, SMS gateway, domain & security).\n• 10% contingency reserve: BDT 5,600.\n• Total out-of-pocket cash outlay: BDT 61,600.\n• Student labor effort: 630 hours @ BDT 250/hr = BDT 157,500 economic value.\n• Total economic project cost: BDT 219,100.\n\nOption B — Expanded Delivery (12 Modules Commercial Benchmark):\n• Estimated cash outlay: BDT 164,450 | Timeline: 68 working days | Effort: 1,050 hours.\n• Comparison: Option A delivers ~62.5% lower direct cash expenditure (BDT 102,850 saved) and avoids elevated schedule risk beyond the planned baseline."},
    {"type": "position_element", "element_id": "PBcvKDbDR7C6rYk8-LBLCv5H1jS7mfnyk", "top": 300.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PBcvKDbDR7C6rYk8-LBLCv5H1jS7mfnyk", "width": 850},
    {"type": "format_text", "element_id": "PBcvKDbDR7C6rYk8-LBLCv5H1jS7mfnyk", "formatting": {"font_size": 15, "line_height": 1.38, "color": "#333333"}},

    # 4 Metric Cards
    # Card 1: Cash Outlay
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBK0WmHkCvxxbmVr", "text": "BDT 61.6k"},
    {"type": "position_element", "element_id": "PBcvKDbDR7C6rYk8-LBK0WmHkCvxxbmVr", "top": 210.0, "left": 1100.0},
    {"type": "resize_element", "element_id": "PBcvKDbDR7C6rYk8-LBK0WmHkCvxxbmVr", "width": 280},
    {"type": "format_text", "element_id": "PBcvKDbDR7C6rYk8-LBK0WmHkCvxxbmVr", "formatting": {"font_size": 34, "font_weight": "bold", "color": "#004b87", "text_align": "center"}},

    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBchPbBmKvWYPqj7", "text": "Total Cash Outlay\n(Option A incl. 10% Reserve)"},
    {"type": "position_element", "element_id": "PBcvKDbDR7C6rYk8-LBchPbBmKvWYPqj7", "top": 270.0, "left": 1100.0},
    {"type": "resize_element", "element_id": "PBcvKDbDR7C6rYk8-LBchPbBmKvWYPqj7", "width": 280},
    {"type": "format_text", "element_id": "PBcvKDbDR7C6rYk8-LBchPbBmKvWYPqj7", "formatting": {"font_size": 14, "line_height": 1.25, "color": "#555555", "text_align": "center"}},

    # Card 2: Student Effort
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LB87scXsvH15ZL19", "text": "630 Hrs"},
    {"type": "position_element", "element_id": "PBcvKDbDR7C6rYk8-LB87scXsvH15ZL19", "top": 210.0, "left": 1460.0},
    {"type": "resize_element", "element_id": "PBcvKDbDR7C6rYk8-LB87scXsvH15ZL19", "width": 280},
    {"type": "format_text", "element_id": "PBcvKDbDR7C6rYk8-LB87scXsvH15ZL19", "formatting": {"font_size": 34, "font_weight": "bold", "color": "#008080", "text_align": "center"}},

    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBqbj7P1Ln4kjg21", "text": "Student Labor Effort\n(BDT 157,500 Economic Value)"},
    {"type": "position_element", "element_id": "PBcvKDbDR7C6rYk8-LBqbj7P1Ln4kjg21", "top": 270.0, "left": 1460.0},
    {"type": "resize_element", "element_id": "PBcvKDbDR7C6rYk8-LBqbj7P1Ln4kjg21", "width": 280},
    {"type": "format_text", "element_id": "PBcvKDbDR7C6rYk8-LBqbj7P1Ln4kjg21", "formatting": {"font_size": 14, "line_height": 1.25, "color": "#555555", "text_align": "center"}},

    # Card 3: Total Economic Baseline
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LB1vSBZHtJ5h0Vrl", "text": "BDT 219.1k"},
    {"type": "position_element", "element_id": "PBcvKDbDR7C6rYk8-LB1vSBZHtJ5h0Vrl", "top": 500.0, "left": 1100.0},
    {"type": "resize_element", "element_id": "PBcvKDbDR7C6rYk8-LB1vSBZHtJ5h0Vrl", "width": 280},
    {"type": "format_text", "element_id": "PBcvKDbDR7C6rYk8-LB1vSBZHtJ5h0Vrl", "formatting": {"font_size": 34, "font_weight": "bold", "color": "#004b87", "text_align": "center"}},

    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBxYmYJtNhZV3rNm", "text": "Total Economic Cost\n(Cash Outlay + Labor Value)"},
    {"type": "position_element", "element_id": "PBcvKDbDR7C6rYk8-LBxYmYJtNhZV3rNm", "top": 560.0, "left": 1100.0},
    {"type": "resize_element", "element_id": "PBcvKDbDR7C6rYk8-LBxYmYJtNhZV3rNm", "width": 280},
    {"type": "format_text", "element_id": "PBcvKDbDR7C6rYk8-LBxYmYJtNhZV3rNm", "formatting": {"font_size": 14, "line_height": 1.25, "color": "#555555", "text_align": "center"}},

    # Card 4: Savings
    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBdx6FsyzJsFM48l", "text": "62.5%"},
    {"type": "position_element", "element_id": "PBcvKDbDR7C6rYk8-LBdx6FsyzJsFM48l", "top": 500.0, "left": 1460.0},
    {"type": "resize_element", "element_id": "PBcvKDbDR7C6rYk8-LBdx6FsyzJsFM48l", "width": 280},
    {"type": "format_text", "element_id": "PBcvKDbDR7C6rYk8-LBdx6FsyzJsFM48l", "formatting": {"font_size": 34, "font_weight": "bold", "color": "#28a745", "text_align": "center"}},

    {"type": "replace_text", "element_id": "PBcvKDbDR7C6rYk8-LBjXxDZvkWm1cjD7", "text": "Direct Cash Savings\n(vs Option B BDT 164.4k)"},
    {"type": "position_element", "element_id": "PBcvKDbDR7C6rYk8-LBjXxDZvkWm1cjD7", "top": 560.0, "left": 1460.0},
    {"type": "resize_element", "element_id": "PBcvKDbDR7C6rYk8-LBjXxDZvkWm1cjD7", "width": 280},
    {"type": "format_text", "element_id": "PBcvKDbDR7C6rYk8-LBjXxDZvkWm1cjD7", "formatting": {"font_size": 14, "line_height": 1.25, "color": "#555555", "text_align": "center"}},
])

# ==============================================================================
# PAGE 9: Risk Management & Project Control
# ==============================================================================
# Header
operations.extend([
    {"type": "replace_text", "element_id": "PBPB7ypDhX7v3qdg-LBbh7dD0Yd4k1gZp", "text": "ShusthoShathi AI"},
    {"type": "resize_element", "element_id": "PBPB7ypDhX7v3qdg-LBbh7dD0Yd4k1gZp", "width": 350},
    {"type": "format_text", "element_id": "PBPB7ypDhX7v3qdg-LBbh7dD0Yd4k1gZp", "formatting": {"font_size": 18, "font_weight": "bold", "color": "#004b87"}},

    # Title
    {"type": "replace_text", "element_id": "PBPB7ypDhX7v3qdg-LBHVWk05pf29BMMb", "text": "Risk Management & Project Control"},
    {"type": "position_element", "element_id": "PBPB7ypDhX7v3qdg-LBHVWk05pf29BMMb", "top": 180.0, "left": 920.0},
    {"type": "resize_element", "element_id": "PBPB7ypDhX7v3qdg-LBHVWk05pf29BMMb", "width": 850},
    {"type": "format_text", "element_id": "PBPB7ypDhX7v3qdg-LBHVWk05pf29BMMb", "formatting": {"font_size": 36, "font_weight": "bold", "color": "#004b87"}},

    # Risk Table / List
    {"type": "replace_text", "element_id": "PBPB7ypDhX7v3qdg-LBvsnJGNBpGJBs5t", "text": "Key Project Risks & Mitigation Strategies:\n• AI Misinformation: Pre-prompt safety filters, mandatory medical disclaimers, hard-coded rejection of diagnostic or prescribing queries.\n• Reminder Failures: Multi-channel redundancy (SMS, Email, in-app alerts) targeting ≥98% reminder dispatch reliability.\n• Data Privacy & Security: Role-based access control, encryption in transit & rest; compliance with Cyber Security Act 2026 & PDPA 2026.\n• Schedule Delays: 18-day managerial schedule reserve, weekly critical path tracking, and dual near-critical path monitoring."},
    {"type": "position_element", "element_id": "PBPB7ypDhX7v3qdg-LBvsnJGNBpGJBs5t", "top": 260.0, "left": 920.0},
    {"type": "resize_element", "element_id": "PBPB7ypDhX7v3qdg-LBvsnJGNBpGJBs5t", "width": 850},
    {"type": "format_text", "element_id": "PBPB7ypDhX7v3qdg-LBvsnJGNBpGJBs5t", "formatting": {"font_size": 15, "line_height": 1.4, "color": "#333333"}},

    # Governance & Helplines
    {"type": "replace_text", "element_id": "PBPB7ypDhX7v3qdg-LBhGCkv7znCcCrCh", "text": "Project Control Processes & Emergency Helplines:\n• Project Control: Weekly progress reviews, task & contribution logging, testing & validation gates, and formal Change Request Forms (CRF) with PM sign-off.\n• Verified Bangladesh Emergency Helplines:\n  - 999: National Emergency Service (Police, Fire, Ambulance)\n  - 16263: Shastho Batayon (National Health Information Hotline)\n  - 333: National Citizen Information & Government Services"},
    {"type": "position_element", "element_id": "PBPB7ypDhX7v3qdg-LBhGCkv7znCcCrCh", "top": 600.0, "left": 920.0},
    {"type": "resize_element", "element_id": "PBPB7ypDhX7v3qdg-LBhGCkv7znCcCrCh", "width": 850},
    {"type": "format_text", "element_id": "PBPB7ypDhX7v3qdg-LBhGCkv7znCcCrCh", "formatting": {"font_size": 15, "line_height": 1.4, "color": "#333333"}},
])

# ==============================================================================
# PAGE 10: Team Responsibilities & Conclusion
# ==============================================================================
# Header
operations.extend([
    {"type": "replace_text", "element_id": "PBKWSSlfHncWgfbb-LBrhJTb1x0D3ghX3", "text": "ShusthoShathi AI"},
    {"type": "resize_element", "element_id": "PBKWSSlfHncWgfbb-LBrhJTb1x0D3ghX3", "width": 350},
    {"type": "format_text", "element_id": "PBKWSSlfHncWgfbb-LBrhJTb1x0D3ghX3", "formatting": {"font_size": 18, "font_weight": "bold", "color": "#004b87"}},

    # Title
    {"type": "replace_text", "element_id": "PBKWSSlfHncWgfbb-LBHJRSwsKR31F7Q6", "text": "Team Responsibilities & Conclusion"},
    {"type": "position_element", "element_id": "PBKWSSlfHncWgfbb-LBHJRSwsKR31F7Q6", "top": 180.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PBKWSSlfHncWgfbb-LBHJRSwsKR31F7Q6", "width": 700},
    {"type": "format_text", "element_id": "PBKWSSlfHncWgfbb-LBHJRSwsKR31F7Q6", "formatting": {"font_size": 38, "font_weight": "bold", "color": "#004b87"}},

    # Body (No unverified contribution hours!)
    {"type": "replace_text", "element_id": "PBKWSSlfHncWgfbb-LBsZM0hSLgQK4dtw", "text": "Core Team Roles & Responsibilities:\n• Miftahul Islam Tashfin — Project Manager: Scope baseline, WBS, PERT scheduling & governance.\n• Nipu Basher — Technical Lead: System architecture, backend APIs & technology stack evaluation.\n• Abu Bokor Siddik — Customer & Stakeholder Lead: UI/UX inspection, user journeys & acceptance criteria.\n• Redwan Ahmed — Finance Lead: Budget estimation, Option A vs Option B cost analysis & procurement.\n• Sadia Islam Dia — Sustainability Lead: Risk matrix, legal compliance (Cyber Security & PDPA 2026) & quality.\n\nMilestone 3 Lookahead & Conclusion:\nNext milestones focus on finalizing database schema, core REST API development, bilingual AI prompt testing, and end-to-end integration—delivering a safe, accessible healthcare platform for families in Bangladesh."},
    {"type": "position_element", "element_id": "PBKWSSlfHncWgfbb-LBsZM0hSLgQK4dtw", "top": 270.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PBKWSSlfHncWgfbb-LBsZM0hSLgQK4dtw", "width": 700},
    {"type": "format_text", "element_id": "PBKWSSlfHncWgfbb-LBsZM0hSLgQK4dtw", "formatting": {"font_size": 15, "line_height": 1.4, "color": "#333333"}},

    # Footer
    {"type": "replace_text", "element_id": "PBKWSSlfHncWgfbb-LBrx2ByGsXsxMRnB", "text": "CSE495 Section 01 Team 4"},
    {"type": "position_element", "element_id": "PBKWSSlfHncWgfbb-LBrx2ByGsXsxMRnB", "top": 920.0, "left": 168.0},
    {"type": "resize_element", "element_id": "PBKWSSlfHncWgfbb-LBrx2ByGsXsxMRnB", "width": 350},
    {"type": "format_text", "element_id": "PBKWSSlfHncWgfbb-LBrx2ByGsXsxMRnB", "formatting": {"font_size": 14, "color": "#555555"}},

    {"type": "replace_text", "element_id": "PBKWSSlfHncWgfbb-LBpVQZXZJZL6DMM2", "text": "Department of CSE, East West University"},
    {"type": "position_element", "element_id": "PBKWSSlfHncWgfbb-LBpVQZXZJZL6DMM2", "top": 920.0, "left": 540.0},
    {"type": "resize_element", "element_id": "PBKWSSlfHncWgfbb-LBpVQZXZJZL6DMM2", "width": 350},
    {"type": "format_text", "element_id": "PBKWSSlfHncWgfbb-LBpVQZXZJZL6DMM2", "formatting": {"font_size": 14, "color": "#555555"}},

    {"type": "replace_text", "element_id": "PBKWSSlfHncWgfbb-LBGrz9Zs531FnXdS", "text": "Dhaka, Bangladesh"},
    {"type": "position_element", "element_id": "PBKWSSlfHncWgfbb-LBGrz9Zs531FnXdS", "top": 920.0, "left": 910.0},
    {"type": "resize_element", "element_id": "PBKWSSlfHncWgfbb-LBGrz9Zs531FnXdS", "width": 350},
    {"type": "format_text", "element_id": "PBKWSSlfHncWgfbb-LBGrz9Zs531FnXdS", "formatting": {"font_size": 14, "color": "#555555"}},
])

payload = {
    "transaction_id": transaction_id,
    "page_index": 2,
    "pages": pages,
    "operations": operations,
    "user_intent": "Redesign slides 2-10 with clean positioning, formatting, resizing, and precise content"
}

with open(r'c:\Users\sharm\OneDrive\Desktop\SuthoSathi\canva_redesign_payload.json', 'w', encoding='utf-8') as out:
    json.dump(payload, out, indent=2)

print(f"Total operations in redesign: {len(operations)}")
print(f"Transaction ID: {transaction_id}")

