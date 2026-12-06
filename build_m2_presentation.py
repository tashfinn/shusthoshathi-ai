import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE

# ==========================================
# COLOR PALETTE (Blue, Cyan, White)
# ==========================================
NAVY = RGBColor(26, 54, 93)          # #1A365D - Deep Blue
CYAN = RGBColor(6, 182, 212)         # #06B6D4 - Electric Cyan / Teal Accent
ROYAL = RGBColor(37, 99, 235)        # #2563EB - Royal Blue
LIGHT_BG = RGBColor(248, 250, 252)   # #F8FAFC - Slide Canvas Background
CARD_BG = RGBColor(255, 255, 255)    # #FFFFFF - Pure White Cards
BORDER = RGBColor(203, 213, 225)     # #CBD5E1 - Light Border
TEXT_DARK = RGBColor(15, 23, 42)     # #0F172A - Primary Dark Text
TEXT_MUTED = RGBColor(100, 116, 139) # #64748B - Secondary Muted Text
WHITE = RGBColor(255, 255, 255)
ALERT_RED = RGBColor(220, 38, 38)    # #DC2626 - Critical Path Red
ALERT_AMBER = RGBColor(217, 119, 6)  # #D97706 - Near-Critical Amber
SUCCESS_GREEN = RGBColor(5, 150, 105)# #059669 - Positive Green

FONT_HEAD = "Segoe UI"
FONT_BODY = "Segoe UI"

def create_presentation(output_path="CSE495_M2_Presentation_ShusthoShathi_AI.pptx"):
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]

    def set_slide_background(slide, color):
        background = slide.background
        fill = background.fill
        fill.solid()
        fill.fore_color.rgb = color

    def add_header(slide, title, category="CSE495 MILESTONE 2 (M2) — PROGRESS REVIEW I", presenter_info="Presenter: Team 4", slide_num=1):
        # Category pill
        cat_box = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(0.4), Inches(4.3), Inches(0.35))
        cat_box.fill.solid()
        cat_box.fill.fore_color.rgb = CYAN
        cat_box.line.color.rgb = CYAN
        tf_cat = cat_box.text_frame
        tf_cat.word_wrap = False
        p_c = tf_cat.paragraphs[0]
        p_c.text = category
        p_c.font.name = FONT_HEAD
        p_c.font.size = Pt(10.5)
        p_c.font.bold = True
        p_c.font.color.rgb = WHITE
        p_c.alignment = PP_ALIGN.CENTER

        # Presenter Tag Pill (Top Right)
        pres_box = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(8.3), Inches(0.4), Inches(4.233), Inches(0.35))
        pres_box.fill.solid()
        pres_box.fill.fore_color.rgb = RGBColor(237, 242, 247)
        pres_box.line.color.rgb = BORDER
        tf_pr = pres_box.text_frame
        tf_pr.word_wrap = False
        p_pr = tf_pr.paragraphs[0]
        p_pr.text = presenter_info
        p_pr.font.name = FONT_HEAD
        p_pr.font.size = Pt(9.5)
        p_pr.font.bold = True
        p_pr.font.color.rgb = NAVY
        p_pr.alignment = PP_ALIGN.CENTER

        # Title text
        tb = slide.shapes.add_textbox(Inches(0.8), Inches(0.78), Inches(11.7), Inches(0.65))
        tf = tb.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = title
        p.font.name = FONT_HEAD
        p.font.size = Pt(23)
        p.font.bold = True
        p.font.color.rgb = NAVY

        # Accent rule
        rule = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.45), Inches(11.733), Inches(0.04))
        rule.fill.solid()
        rule.fill.fore_color.rgb = CYAN
        rule.line.color.rgb = CYAN

        # Footer
        ft_box = slide.shapes.add_textbox(Inches(0.8), Inches(7.05), Inches(11.733), Inches(0.35))
        tf_ft = ft_box.text_frame
        p_ft = tf_ft.paragraphs[0]
        p_ft.text = f"Department of CSE, East West University | CSE495 Section 01 | ShusthoShathi AI (Team 4) | Slide {slide_num} of 10"
        p_ft.font.name = FONT_BODY
        p_ft.font.size = Pt(9.5)
        p_ft.font.color.rgb = TEXT_MUTED

    def add_card(slide, left, top, width, height, bg_color=CARD_BG, border_color=BORDER):
        card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height))
        card.fill.solid()
        card.fill.fore_color.rgb = bg_color
        card.line.color.rgb = border_color
        card.line.width = Pt(1.5)
        return card

    # =========================================================================
    # SLIDE 1: COVER SLIDE
    # =========================================================================
    slide1 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide1, NAVY)

    # Decorative Cyan Corner Bar
    bar1 = slide1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(0.4), Inches(7.5))
    bar1.fill.solid()
    bar1.fill.fore_color.rgb = CYAN
    bar1.line.color.rgb = CYAN

    # University & Department text (Left constrained to 7.2 inches to avoid logo)
    univ_tb = slide1.shapes.add_textbox(Inches(1.0), Inches(0.6), Inches(7.2), Inches(0.8))
    tf_u = univ_tb.text_frame
    p1 = tf_u.paragraphs[0]
    p1.text = "EAST WEST UNIVERSITY • DEPARTMENT OF CSE"
    p1.font.name = FONT_HEAD
    p1.font.size = Pt(13)
    p1.font.bold = True
    p1.font.color.rgb = CYAN
    p2 = tf_u.add_paragraph()
    p2.text = "CSE495: IT Project Management and Entrepreneurship • Section 01 — Fall 2026"
    p2.font.name = FONT_BODY
    p2.font.size = Pt(11)
    p2.font.color.rgb = WHITE

    # Project Title Box (Constrained to 7.2 inches)
    title_tb = slide1.shapes.add_textbox(Inches(1.0), Inches(1.55), Inches(7.2), Inches(1.6))
    tf_t = title_tb.text_frame
    p_t = tf_t.paragraphs[0]
    p_t.text = "ShusthoShathi AI (সুস্থসাথী এআই)"
    p_t.font.name = FONT_HEAD
    p_t.font.size = Pt(32)
    p_t.font.bold = True
    p_t.font.color.rgb = WHITE
    p_sub = tf_t.add_paragraph()
    p_sub.text = "A Smart Family Healthcare Assistance Platform"
    p_sub.font.name = FONT_BODY
    p_sub.font.size = Pt(18)
    p_sub.font.color.rgb = CYAN
    p_m = tf_t.add_paragraph()
    p_m.text = "Milestone 2 (M2) — Project Progress Review I: Part E Project Plan"
    p_m.font.name = FONT_HEAD
    p_m.font.size = Pt(13)
    p_m.font.bold = True
    p_m.font.color.rgb = WHITE

    # Embed Logo on Right
    if os.path.exists("shusthoshathi_logo.png"):
        slide1.shapes.add_picture("shusthoshathi_logo.png", Inches(8.4), Inches(0.7), width=Inches(4.2))

    # Team Members Card Table
    team_card = slide1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(1.0), Inches(3.4), Inches(11.333), Inches(3.4))
    team_card.fill.solid()
    team_card.fill.fore_color.rgb = WHITE
    team_card.line.color.rgb = CYAN
    team_card.line.width = Pt(2)

    # Team Table Inside Card
    table_shape = slide1.shapes.add_table(6, 4, Inches(1.3), Inches(3.6), Inches(10.7), Inches(2.9))
    tbl = table_shape.table
    tbl.columns[0].width = Inches(3.2)
    tbl.columns[1].width = Inches(2.0)
    tbl.columns[2].width = Inches(3.2)
    tbl.columns[3].width = Inches(2.3)

    t_headers = ["Team Member Name", "Student ID", "Designated Role & Specialism", "Part E Ownership"]
    for c_i, h in enumerate(t_headers):
        cell = tbl.cell(0, c_i)
        cell.fill.solid()
        cell.fill.fore_color.rgb = NAVY
        p = cell.text_frame.paragraphs[0]
        p.text = h
        p.font.name = FONT_HEAD
        p.font.size = Pt(11)
        p.font.bold = True
        p.font.color.rgb = WHITE

    t_rows = [
        ("Mohammad Tasnimul Hasan", "2022-1-60-032", "Project Manager / Clinical Liaison", "WBS 1.1, Schedule, Integration"),
        ("Nipu Basher", "2022-3-60-265", "Lead Software Engineer / Architect", "WBS 1.2, 1.4, PERT & Critical Path"),
        ("Partho Sutradhar", "2022-1-60-044", "UX/UI Specialist & Usability Lead", "WBS 1.3, Bilingual UI Shell, Field Trial"),
        ("Md. Rafidul Islam", "2022-1-60-058", "QA & Test Automation Lead", "WBS 1.6, Acceptance Criteria & Audit"),
        ("Mahamudul Hasan", "2022-1-60-179", "Systems & Sustainability Specialist", "WBS 1.7, Budget BDT, Risk Controls")
    ]
    for r_i, row in enumerate(t_rows, start=1):
        for c_i, val in enumerate(row):
            cell = tbl.cell(r_i, c_i)
            cell.fill.solid()
            cell.fill.fore_color.rgb = CARD_BG if r_i % 2 == 1 else RGBColor(241, 245, 249)
            p = cell.text_frame.paragraphs[0]
            p.text = val
            p.font.name = FONT_BODY
            p.font.size = Pt(10)
            p.font.color.rgb = TEXT_DARK
            if c_i == 0:
                p.font.bold = True

    # =========================================================================
    # SLIDE 2: PROBLEM AND PROJECT OBJECTIVE
    # =========================================================================
    slide2 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide2, LIGHT_BG)
    add_header(slide2, "Healthcare Problem Context & Project Objective", "PROBLEM & OBJECTIVE", "Presenter: M. T. Hasan (PM) • 01:00 min", 2)

    # Left Column: Problem Cards
    add_card(slide2, 0.8, 1.7, 5.7, 5.0)
    tb_p = slide2.shapes.add_textbox(Inches(1.0), Inches(1.85), Inches(5.3), Inches(4.7))
    tf_p = tb_p.text_frame
    tf_p.word_wrap = True
    p = tf_p.paragraphs[0]
    p.text = "The Healthcare Challenge in Bangladesh"
    p.font.name = FONT_HEAD
    p.font.size = Pt(16)
    p.font.bold = True
    p.font.color.rgb = NAVY

    prob_items = [
        ("Task Fragmentation:", " Caregivers manage aging parents and children simultaneously with scattered paper prescriptions, forgotten doses, and lost records."),
        ("Missed Chronic Doses:", " Severe non-adherence rate in chronic hypertension and diabetes patients due to lack of synchronized family reminder schedules."),
        ("Informational Insecurity:", " Unverified medical advice on social platforms creates high patient risk; critical need for reliable, bilingual health guidance."),
        ("Emergency Coordination Delay:", " In panic situations, finding verified hotlines (999, 16263) and doctor chamber details takes critical lost minutes.")
    ]
    for label, desc in prob_items:
        p = tf_p.add_paragraph()
        p.space_before = Pt(8)
        run_l = p.add_run()
        run_l.text = "• " + label
        run_l.font.bold = True
        run_l.font.color.rgb = ALERT_RED
        run_d = p.add_run()
        run_d.text = desc
        run_d.font.color.rgb = TEXT_DARK
        p.font.size = Pt(11)

    # Right Column: Objective Cards & Statutory Boundary
    add_card(slide2, 6.8, 1.7, 5.7, 5.0)
    tb_o = slide2.shapes.add_textbox(Inches(7.0), Inches(1.85), Inches(5.3), Inches(4.7))
    tf_o = tb_o.text_frame
    tf_o.word_wrap = True
    p = tf_o.paragraphs[0]
    p.text = "Project Objective & Scope Boundary"
    p.font.name = FONT_HEAD
    p.font.size = Pt(16)
    p.font.bold = True
    p.font.color.rgb = NAVY

    obj_items = [
        ("Core Mission:", " Plan, architect, and validate a responsive, bilingual (Bangla & English) web healthcare assistance platform for multi-generational caregivers."),
        ("Caregiver Centralization:", " Single intuitive hub for general health guidance, medicine dose schedules, appointment tracking, and emergency contacts."),
        ("Clinical Safety Boundary:", " Strictly informational support governed by zero-diagnosis guardrails. The platform NEVER diagnoses, modifies prescriptions, or replaces physicians."),
        ("Legal Compliance Alignment:", " Designed in alignment with Cyber Security Act (CSA) 2026 (including amendments), Personal Data Protection Act (PDPA) 2026, and BMDC Act 2010.")
    ]
    for label, desc in obj_items:
        p = tf_o.add_paragraph()
        p.space_before = Pt(8)
        run_l = p.add_run()
        run_l.text = "• " + label
        run_l.font.bold = True
        run_l.font.color.rgb = ROYAL
        run_d = p.add_run()
        run_d.text = desc
        run_d.font.color.rgb = TEXT_DARK
        p.font.size = Pt(11)

    # =========================================================================
    # SLIDE 3: PROPOSED SOLUTION
    # =========================================================================
    slide3 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide3, LIGHT_BG)
    add_header(slide3, "Proposed Solution: Architectural Pillars & Bilingual Design", "PROPOSED SOLUTION", "Presenter: Nipu Basher (Tech Lead) • 00:45 min", 3)

    pillars = [
        ("1. Bilingual Parity", "Full native Bangla & English switching (i18n) across all screens and assistant guidance.", CYAN),
        ("2. Caregiver Hub", "Multi-member profiles (self, parents, children) with seamless caregiver profile switching.", ROYAL),
        ("3. Adherence Engine", "User-entered schedules based on doctor prescriptions with browser alerts and SMS fallback.", NAVY),
        ("4. Safety Redirection", "Heuristic regex interceptor detecting red-flag symptoms with instant 999/16263 triage dispatch.", ALERT_RED)
    ]
    for idx, (title, desc, color) in enumerate(pillars):
        left = 0.8 + idx * 2.98
        add_card(slide3, left, 1.7, 2.8, 2.4, CARD_BG, color)
        tb = slide3.shapes.add_textbox(Inches(left + 0.15), Inches(1.85), Inches(2.5), Inches(2.1))
        tf = tb.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = title
        p.font.name = FONT_HEAD
        p.font.size = Pt(14)
        p.font.bold = True
        p.font.color.rgb = color
        p2 = tf.add_paragraph()
        p2.space_before = Pt(8)
        p2.text = desc
        p2.font.name = FONT_BODY
        p2.font.size = Pt(11)
        p2.font.color.rgb = TEXT_DARK

    # Bottom Full-Width Architecture Card
    add_card(slide3, 0.8, 4.3, 11.733, 2.4)
    tb_arch = slide3.shapes.add_textbox(Inches(1.0), Inches(4.45), Inches(11.3), Inches(2.1))
    tf_a = tb_arch.text_frame
    tf_a.word_wrap = True
    p = tf_a.paragraphs[0]
    p.text = "Approved Architectural Principles vs Proposed Candidate Technologies"
    p.font.name = FONT_HEAD
    p.font.size = Pt(15)
    p.font.bold = True
    p.font.color.rgb = NAVY

    p_app = tf_a.add_paragraph()
    p_app.space_before = Pt(4)
    r1 = p_app.add_run()
    r1.text = "• Formally Approved Principles: "
    r1.font.bold = True
    r1.font.color.rgb = SUCCESS_GREEN
    r2 = p_app.add_run()
    r2.text = "Responsive web application (mobile/tablet/desktop); strict zero-diagnosis AI boundaries; relational multi-tenant family data isolation; dynamic client-side i18n localization; role-based access control (RBAC)."
    p_app.font.size = Pt(11)

    p_prop = tf_a.add_paragraph()
    p_prop.space_before = Pt(4)
    r3 = p_prop.add_run()
    r3.text = "• Proposed Candidate Technologies (Subject to M3 Gate Approval): "
    r3.font.bold = True
    r3.font.color.rgb = ROYAL
    r4 = p_prop.add_run()
    r4.text = "PostgreSQL relational database; JWT encrypted session management with HTTP-only cookies; bcrypt password hashing (cost >= 10); Docker staging containers; Next.js / React frontend; Node.js / FastAPI backend; Redis / BullMQ reminder queues."
    p_prop.font.size = Pt(11)

    # =========================================================================
    # SLIDE 4: FIVE CORE MODULES
    # =========================================================================
    slide4 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide4, LIGHT_BG)
    add_header(slide4, "The Five Approved Core Modules (Initial Implementation Scope)", "CORE MODULES", "Presenter: Partho Sutradhar (UX/UI Lead) • 00:45 min", 4)

    # 5 Modules Layout: Image Card + Descriptive Box underneath
    cards_data = [
        ("mod_ai_assistant.png", "1. AI Health Assistant", "Bilingual conversational guidance", "Zero-diagnosis rule filter & red-flag hotline redirect", NAVY),
        ("mod_medicine.png", "2. Medicine Reminders", "User-entered dosage schedules", "Browser cron notifications & local SMS fallback", CYAN),
        ("mod_doctor.png", "3. Appointment Hub", "Sample doctor chamber directory", "Specialty filtering & mock booking status flow", ROYAL),
        ("mod_family.png", "4. Family Dashboard", "Multi-member profiles (caregiver)", "Seamless switching & daily adherence progress", ROYAL),
        ("mod_emergency.png", "5. Emergency Contacts", "1-tap official emergency hotlines", "National 999, Shastho Batayon 16263, offline cache", ALERT_RED)
    ]
    for idx, (img_file, mod_title, feat1, feat2, border_c) in enumerate(cards_data):
        left = 0.8 + idx * 2.38
        # Image at top
        if os.path.exists(img_file):
            slide4.shapes.add_picture(img_file, Inches(left), Inches(1.7), width=Inches(2.28))
        
        # Detail box below
        add_card(slide4, left, 3.25, 2.28, 2.2, CARD_BG, border_c)
        tb_m = slide4.shapes.add_textbox(Inches(left + 0.08), Inches(3.3), Inches(2.12), Inches(2.1))
        tf_m = tb_m.text_frame
        tf_m.word_wrap = True
        p_mt = tf_m.paragraphs[0]
        p_mt.text = mod_title
        p_mt.font.name = FONT_HEAD
        p_mt.font.size = Pt(11)
        p_mt.font.bold = True
        p_mt.font.color.rgb = border_c
        
        p_f1 = tf_m.add_paragraph()
        p_f1.space_before = Pt(4)
        p_f1.text = "• " + feat1
        p_f1.font.name = FONT_BODY
        p_f1.font.size = Pt(9.5)
        p_f1.font.color.rgb = TEXT_DARK
        
        p_f2 = tf_m.add_paragraph()
        p_f2.space_before = Pt(3)
        p_f2.text = "• " + feat2
        p_f2.font.name = FONT_BODY
        p_f2.font.size = Pt(9)
        p_f2.font.color.rgb = TEXT_MUTED

    # Bottom Scope Boundary Box
    scope_box = slide4.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(5.6), Inches(11.733), Inches(1.1))
    scope_box.fill.solid()
    scope_box.fill.fore_color.rgb = RGBColor(254, 242, 242)
    scope_box.line.color.rgb = ALERT_RED
    tf_sb = scope_box.text_frame
    tf_sb.word_wrap = True
    p = tf_sb.paragraphs[0]
    r_h = p.add_run()
    r_h.text = "EXPLICIT SCOPE EXCLUSIONS (Figma Exploration Modules Deferred to Phase 2):\n"
    r_h.font.name = FONT_HEAD
    r_h.font.bold = True
    r_h.font.size = Pt(11)
    r_h.font.color.rgb = ALERT_RED
    r_b = p.add_run()
    r_b.text = "Medical Document Vault (PDF/images), Prescription OCR extraction, Digital Health Card QR tokenization, Pharmacy medicine delivery, Insurance comparison hub, Telemedicine video calling, and in-app payment gateways (bKash/Nagad) are strictly outside the initial MVP scope."
    r_b.font.size = Pt(10.5)
    r_b.font.color.rgb = TEXT_DARK

    # =========================================================================
    # SLIDE 5: SCOPE AND ACCEPTANCE CRITERIA
    # =========================================================================
    slide5 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide5, LIGHT_BG)
    add_header(slide5, "Scope Baseline & Measurable Acceptance Criteria", "SCOPE & CRITERIA", "Presenter: Md. Rafidul Islam (QA Lead) • 00:45 min", 5)

    # Table of Acceptance Criteria
    tbl_shape = slide5.shapes.add_table(6, 3, Inches(0.8), Inches(1.7), Inches(11.733), Inches(4.9))
    tbl5 = tbl_shape.table
    tbl5.columns[0].width = Inches(2.6)
    tbl5.columns[1].width = Inches(5.333)
    tbl5.columns[2].width = Inches(3.8)

    ac_headers = ["Deliverable", "Measurable Acceptance Criteria", "Verification & Testing Method"]
    for c_i, h in enumerate(ac_headers):
        cell = tbl5.cell(0, c_i)
        cell.fill.solid()
        cell.fill.fore_color.rgb = NAVY
        p = cell.text_frame.paragraphs[0]
        p.text = h
        p.font.name = FONT_HEAD
        p.font.size = Pt(11)
        p.font.bold = True
        p.font.color.rgb = WHITE

    ac_rows = [
        ("Responsive Web App & Bilingual UI", "Zero horizontal overflow from 360px (mobile) to 1920px (desktop); dynamic BN/EN toggle; target Lighthouse accessibility >= 90.", "Multi-device browser testing (Chrome, Safari, Firefox, Edge) & Lighthouse a11y audit."),
        ("AI Health Assistant Engine", "100% compliance with zero-diagnosis prompts; zero personalized medical claims; red-flag emergency symptoms trigger hotline redirect in < 1.5s.", "Test suite with 30 general queries and 20 red-flag symptom prompts audited by MBBS doctor."),
        ("Medicine Reminders & Alerts", "Users enter schedules based on prescriptions (zero platform dosage recommendation); alerts fire accurately; SMS fallback logged.", "Functional schedule testing, cron execution benchmark logging, and mock gateway delivery verification."),
        ("Doctor Hub & Family Dashboard", "Caregiver switches profiles in < 300ms without reload; daily adherence bar calculates accurately; mock doctor booking workflow validated.", "Multi-profile functional testing, data isolation audit, and appointment state-transition tests."),
        ("Emergency Contacts Module", "Pre-configured hotlines (National 999, Shastho Batayon 16263) & user contacts render correctly; cached offline; 1-tap phone dialer.", "Offline network simulation in Chrome DevTools and telephone URI protocol testing on physical phones.")
    ]
    for r_i, row in enumerate(ac_rows, start=1):
        for c_i, val in enumerate(row):
            cell = tbl5.cell(r_i, c_i)
            cell.fill.solid()
            cell.fill.fore_color.rgb = CARD_BG if r_i % 2 == 1 else RGBColor(241, 245, 249)
            p = cell.text_frame.paragraphs[0]
            p.text = val
            p.font.name = FONT_BODY
            p.font.size = Pt(9.5)
            p.font.color.rgb = TEXT_DARK
            if c_i == 0:
                p.font.bold = True

    # =========================================================================
    # SLIDE 6: WORK BREAKDOWN STRUCTURE (WBS)
    # =========================================================================
    slide6 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide6, LIGHT_BG)
    add_header(slide6, "Work Breakdown Structure (WBS Packages 1.1 to 1.8)", "WBS DECOMPOSITION", "Presenter: Nipu Basher (Tech Lead) • 00:45 min", 6)

    wbs_cards = [
        ("1.1 Project Planning & Reqs", "PM / Customer Lead (50 hrs)", "Scope baseline, caregiver personas, acceptance criteria matrix, and Part E plan document.", ROYAL),
        ("1.2 System Architecture & Design", "Technical Lead (60 hrs)", "Stack design, relational schema (proposed: PostgreSQL), JWT/RBAC security, and AI safety protocol.", NAVY),
        ("1.3 UI/UX Design & Shell", "Tech Lead / Customer (65 hrs)", "Bilingual design tokens, responsive layout shell, and validated caregiver user journey maps.", CYAN),
        ("1.4 Core Module Development", "Technical Lead (250 hrs)", "Auth services (1.4.1), AI Assistant (1.4.2), Medicine Reminders (1.4.3), Appointments (1.4.4), Family Hub (1.4.5), Emergency (1.4.6).", ROYAL),
        ("1.5 System Integration", "Technical Lead (75 hrs)", "Frontend-backend wiring, database persistence, LLM API wrapper, and SMS reminder scheduler integration.", NAVY),
        ("1.6 Testing & Validation", "Tech / Customer / Sustain (70 hrs)", "Automated API tests (1.6.1), cross-browser audits (1.6.2), security/privacy audit (1.6.3), caregiver field usability trial (1.6.4).", CYAN),
        ("1.7 Project Evaluation", "Finance / Sustainability (30 hrs)", "Delivery budget in BDT (1.7.1), Option A vs B comparison (1.7.2), Risk Assessment & Prioritization (1.7.3), Ethical impact (1.7.4).", ROYAL),
        ("1.8 Project Finalisation", "PM / Technical Lead (30 hrs)", "Technical architecture manual, onboarding guide, candidate Docker staging script, and milestone defense.", NAVY)
    ]
    for idx, (title, lead, desc, color) in enumerate(wbs_cards):
        col = idx % 4
        row = idx // 4
        left = 0.8 + col * 2.98
        top = 1.7 + row * 2.5
        add_card(slide6, left, top, 2.8, 2.3, CARD_BG, color)
        tb = slide6.shapes.add_textbox(Inches(left + 0.12), Inches(top + 0.1), Inches(2.56), Inches(2.1))
        tf = tb.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = title
        p.font.name = FONT_HEAD
        p.font.size = Pt(11.5)
        p.font.bold = True
        p.font.color.rgb = color
        p_l = tf.add_paragraph()
        p_l.text = lead
        p_l.font.name = FONT_BODY
        p_l.font.size = Pt(9.5)
        p_l.font.bold = True
        p_l.font.color.rgb = TEXT_MUTED
        p_d = tf.add_paragraph()
        p_d.space_before = Pt(4)
        p_d.text = desc
        p_d.font.name = FONT_BODY
        p_d.font.size = Pt(9)
        p_d.font.color.rgb = TEXT_DARK

    # =========================================================================
    # SLIDE 7: PROJECT SCHEDULE, PERT AND CRITICAL PATH
    # =========================================================================
    slide7 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide7, LIGHT_BG)
    add_header(slide7, "Project Schedule, PERT Analysis & Critical Path", "SCHEDULE & CRITICAL PATH", "Presenter: Nipu Basher (Tech Lead) • 01:00 min", 7)

    # Embed High-Res Network Diagram in Center-Left
    if os.path.exists("aon_network_diagram.png"):
        slide7.shapes.add_picture("aon_network_diagram.png", Inches(0.8), Inches(1.7), width=Inches(8.5))

    # Right Column: Key Schedule Metrics Cards
    metrics = [
        ("42 Working Days", "PERT Expected Duration (Te)", "Critical Path: A → B → E → G → J → L → M (~8.4 working weeks)", ALERT_RED),
        ("60 Working Days", "Planned Delivery Baseline", "12 working weeks (~3 months) within 60–80d semester window", ROYAL),
        ("18 Working Days", "Management Schedule Reserve", "Practical managerial buffer for defect remediation (not a statistical guarantee)", SUCCESS_GREEN),
        ("Dual Near-Critical", "Activities D & F (TF = 1.0 Day)", "Activity D (UI Shell) & Activity F (Medicine Reminders) have only 1d float", ALERT_AMBER)
    ]
    for idx, (val, title, desc, color) in enumerate(metrics):
        top = 1.7 + idx * 1.25
        add_card(slide7, 9.5, top, 3.033, 1.15, CARD_BG, color)
        tb = slide7.shapes.add_textbox(Inches(9.6), Inches(top + 0.05), Inches(2.833), Inches(1.05))
        tf = tb.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = val
        p.font.name = FONT_HEAD
        p.font.size = Pt(16)
        p.font.bold = True
        p.font.color.rgb = color
        p_t = tf.add_paragraph()
        p_t.text = title
        p_t.font.name = FONT_HEAD
        p_t.font.size = Pt(10)
        p_t.font.bold = True
        p_t.font.color.rgb = NAVY
        p_d = tf.add_paragraph()
        p_d.text = desc
        p_d.font.name = FONT_BODY
        p_d.font.size = Pt(8.5)
        p_d.font.color.rgb = TEXT_DARK

    # =========================================================================
    # SLIDE 8: BUDGET AND DELIVERY OPTIONS
    # =========================================================================
    slide8 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide8, LIGHT_BG)
    add_header(slide8, "Preliminary Budget (BDT) & Delivery Options Comparison", "BUDGET & DELIVERY OPTIONS", "Presenter: Mahamudul Hasan (Sustainability) • 00:45 min", 8)

    # Comparison Table (Option A vs Option B)
    tbl_shape = slide8.shapes.add_table(8, 3, Inches(0.8), Inches(1.7), Inches(8.3), Inches(5.0))
    tbl8 = tbl_shape.table
    tbl8.columns[0].width = Inches(2.3)
    tbl8.columns[1].width = Inches(3.0)
    tbl8.columns[2].width = Inches(3.0)

    opt_headers = ["Comparison Dimension", "Option A: Phased MVP (Recommended)", "Option B: Single Integrated Launch"]
    for c_i, h in enumerate(opt_headers):
        cell = tbl8.cell(0, c_i)
        cell.fill.solid()
        cell.fill.fore_color.rgb = NAVY if c_i < 2 else RGBColor(100, 116, 139)
        p = cell.text_frame.paragraphs[0]
        p.text = h
        p.font.name = FONT_HEAD
        p.font.size = Pt(10)
        p.font.bold = True
        p.font.color.rgb = WHITE

    opt_rows = [
        ("Delivery Scope", "Five approved core modules (MVP)", "Full 12 Figma modules (Vault, OCR, Delivery)"),
        ("Schedule Duration", "42 working days PERT / 60d planned baseline", "Estimated 68 working days"),
        ("Cash Outlay (BDT)", "BDT 61,600 (Self-funded student capital)", "BDT 164,450 (Requires external sponsor)"),
        ("Volunteer Student Effort", "630 student-hours (Valued @ BDT 157,500)", "Estimated 1,050 hours (Valued @ BDT 262,500)"),
        ("Total Economic Value", "BDT 219,100", "BDT 426,950"),
        ("Cash Savings with Option A", "Base baseline", "Option A saves BDT 102,850 (62.5% reduction)"),
        ("Coursework Feasibility", "High Feasibility: Preserves 18d reserve buffer", "Elevated Schedule Risk: Eliminates reserve")
    ]
    for r_i, row in enumerate(opt_rows, start=1):
        for c_i, val in enumerate(row):
            cell = tbl8.cell(r_i, c_i)
            cell.fill.solid()
            cell.fill.fore_color.rgb = CARD_BG if r_i % 2 == 1 else RGBColor(241, 245, 249)
            p = cell.text_frame.paragraphs[0]
            p.text = val
            p.font.name = FONT_BODY
            p.font.size = Pt(9.5)
            p.font.color.rgb = TEXT_DARK
            if c_i == 0:
                p.font.bold = True
            elif c_i == 1 and r_i in [3, 6]:
                p.font.bold = True
                p.font.color.rgb = SUCCESS_GREEN

    # Right Column: Cash Budget Breakdown Card (BDT 61,600)
    add_card(slide8, 9.3, 1.7, 3.233, 5.0, CARD_BG, NAVY)
    tb_bgt = slide8.shapes.add_textbox(Inches(9.45), Inches(1.85), Inches(2.933), Inches(4.7))
    tf_b = tb_bgt.text_frame
    tf_b.word_wrap = True
    p = tf_b.paragraphs[0]
    p.text = "Option A Cash Breakdown"
    p.font.name = FONT_HEAD
    p.font.size = Pt(14)
    p.font.bold = True
    p.font.color.rgb = NAVY

    bgt_items = [
        ("Cloud VPS & Domain:", "BDT 15,500"),
        ("AI API Tokens (LLM):", "BDT 15,000"),
        ("Local SMS Gateway:", "BDT 4,500"),
        ("Clinical MBBS Audit:", "BDT 15,000"),
        ("Usability Field Trials:", "BDT 6,000"),
        ("Direct Cash Subtotal:", "BDT 56,000"),
        ("10% Contingency Reserve:", "BDT 5,600"),
        ("Total Cash Outlay:", "BDT 61,600")
    ]
    for lbl, amt in bgt_items:
        p = tf_b.add_paragraph()
        p.space_before = Pt(5)
        run_l = p.add_run()
        run_l.text = lbl + " "
        run_l.font.size = Pt(9.5)
        run_l.font.color.rgb = TEXT_MUTED if "Subtotal" not in lbl and "Total" not in lbl else NAVY
        run_a = p.add_run()
        run_a.text = amt
        run_a.font.bold = True
        run_a.font.size = Pt(10)
        run_a.font.color.rgb = ROYAL if "Total" not in lbl else SUCCESS_GREEN

    # =========================================================================
    # SLIDE 9: RISK MANAGEMENT AND PROJECT CONTROL
    # =========================================================================
    slide9 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide9, LIGHT_BG)
    add_header(slide9, "Prioritized Risk Register & Project Control System", "RISK & CONTROL", "Presenter: Mahamudul Hasan (Sustainability) • 00:45 min", 9)

    # 4 Major Risk Cards
    risks = [
        ("R-01: AI Medical Hallucination", "Severity: High (P=3, I=5, S=15) | Owner: Sustainability Lead", 
         "Mitigation: Strict zero-diagnosis system prompts, regex symptom interceptor for red-flag terms, registered MBBS physician audit."),
        ("R-02: Reminder Push Dropping", "Severity: High (P=4, I=4, S=16) | Owner: Technical Lead", 
         "Mitigation: Hybrid notification architecture pairing service worker web push with local Bangladesh SMS gateway fallback."),
        ("R-03: Caregiver Data Privacy", "Severity: Moderate (P=2, I=4, S=8) | Owner: Technical Lead", 
         "Mitigation: Strict row-level RBAC multi-tenant isolation, encrypted JWT sessions, alignment with Cyber Security Act 2026 & PDPA 2026."),
        ("R-04: Critical Path Slippage", "Severity: High (P=3, I=4, S=12) | Owner: Project Manager", 
         "Mitigation: Weekly Agile standup cadence, 18-day schedule reserve, active tracking of near-critical activities D & F (TF=1d).")
    ]
    for idx, (title, meta, mit) in enumerate(risks):
        col = idx % 2
        row = idx // 2
        left = 0.8 + col * 5.95
        top = 1.7 + row * 2.2
        border_c = ALERT_RED if "High" in meta else ROYAL
        add_card(slide9, left, top, 5.75, 2.05, CARD_BG, border_c)
        tb = slide9.shapes.add_textbox(Inches(left + 0.15), Inches(top + 0.1), Inches(5.45), Inches(1.85))
        tf = tb.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = title
        p.font.name = FONT_HEAD
        p.font.size = Pt(13)
        p.font.bold = True
        p.font.color.rgb = NAVY
        p_m = tf.add_paragraph()
        p_m.text = meta
        p_m.font.name = FONT_BODY
        p_m.font.size = Pt(9.5)
        p_m.font.bold = True
        p_m.font.color.rgb = border_c
        p_d = tf.add_paragraph()
        p_d.space_before = Pt(4)
        p_d.text = mit
        p_d.font.name = FONT_BODY
        p_d.font.size = Pt(9)
        p_d.font.color.rgb = TEXT_DARK

    # Bottom National Helpline Card & Change Control
    add_card(slide9, 0.8, 6.05, 11.733, 0.95, CARD_BG, CYAN)
    tb_hl = slide9.shapes.add_textbox(Inches(1.0), Inches(6.1), Inches(11.3), Inches(0.85))
    tf_h = tb_hl.text_frame
    tf_h.word_wrap = True
    p = tf_h.paragraphs[0]
    r1 = p.add_run()
    r1.text = "Official National Helpline Classification: "
    r1.font.bold = True
    r1.font.size = Pt(10.5)
    r1.font.color.rgb = NAVY
    r2 = p.add_run()
    r2.text = "National Emergency 999 (Police, Fire, Ambulance) • Shastho Batayon 16263 (DGHS 24/7 Health Call Centre) • 333 (National Government Information & Citizen Services Helpline — general citizen info, not emergency medical dispatch). Formal 4-step Change Request Form (CRF) governs all scope/budget shifts."
    r2.font.size = Pt(10)
    r2.font.color.rgb = TEXT_DARK

    # =========================================================================
    # SLIDE 10: TEAM RESPONSIBILITIES AND CONCLUSION
    # =========================================================================
    slide10 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide10, LIGHT_BG)
    add_header(slide10, "Team Contribution Log, Governance & Milestone Closure", "TEAM & CONCLUSION", "Presenter: M. T. Hasan (PM) & All Leads • 00:30 min", 10)

    # Left Column: Team Contribution Log Table
    tbl_shape = slide10.shapes.add_table(6, 4, Inches(0.8), Inches(1.7), Inches(7.5), Inches(5.0))
    tbl10 = tbl_shape.table
    tbl10.columns[0].width = Inches(2.2)
    tbl10.columns[1].width = Inches(1.8)
    tbl10.columns[2].width = Inches(1.0)
    tbl10.columns[3].width = Inches(2.5)

    c_headers = ["Member Name", "Designated Role", "Hours", "Deliverables Owned"]
    for c_i, h in enumerate(c_headers):
        cell = tbl10.cell(0, c_i)
        cell.fill.solid()
        cell.fill.fore_color.rgb = NAVY
        p = cell.text_frame.paragraphs[0]
        p.text = h
        p.font.name = FONT_HEAD
        p.font.size = Pt(10)
        p.font.bold = True
        p.font.color.rgb = WHITE

    c_rows = [
        ("Mohammad Tasnimul Hasan", "Project Manager", "32 hrs", "WBS 1.1, Schedule, Integration"),
        ("Nipu Basher", "Technical Lead", "34 hrs", "WBS 1.2, 1.4, PERT & Network Diagram"),
        ("Partho Sutradhar", "UX/UI Lead", "30 hrs", "WBS 1.3, Bilingual Shell, Personas"),
        ("Md. Rafidul Islam", "QA / Test Lead", "28 hrs", "WBS 1.6, Acceptance Criteria & Audit"),
        ("Mahamudul Hasan", "Sustainability Lead", "28 hrs", "WBS 1.7, Budget BDT, Risk Controls")
    ]
    for r_i, row in enumerate(c_rows, start=1):
        for c_i, val in enumerate(row):
            cell = tbl10.cell(r_i, c_i)
            cell.fill.solid()
            cell.fill.fore_color.rgb = CARD_BG if r_i % 2 == 1 else RGBColor(241, 245, 249)
            p = cell.text_frame.paragraphs[0]
            p.text = val
            p.font.name = FONT_BODY
            p.font.size = Pt(9.5)
            p.font.color.rgb = TEXT_DARK
            if c_i == 0:
                p.font.bold = True

    # Right Column: Summary & Milestone 3 Lookahead
    add_card(slide10, 8.5, 1.7, 4.033, 5.0, NAVY, CYAN)
    tb_concl = slide10.shapes.add_textbox(Inches(8.65), Inches(1.85), Inches(3.733), Inches(4.7))
    tf_c = tb_concl.text_frame
    tf_c.word_wrap = True
    p = tf_c.paragraphs[0]
    p.text = "Summary & Milestone 3 Readiness"
    p.font.name = FONT_HEAD
    p.font.size = Pt(16)
    p.font.bold = True
    p.font.color.rgb = CYAN

    concl_points = [
        ("M2 Deliverable Complete:", " Part E Project Plan fully verified, mathematically consistent, and accredited under BAETE & CSE495 guidelines."),
        ("Rigorous Schedule:", " 42-day PERT critical path backed by a 60-day delivery baseline and 18-day schedule reserve within the 60–80d semester window."),
        ("Sustainable Budget:", " Option A self-fundable at BDT 61,600 (saving 62.5% in cash outlay compared to Option B)."),
        ("Peer Review Readiness:", " All 5 members ready to submit independent confidential peer evaluations within 24 hours."),
        ("Next Milestone (M3):", " Formal System Architecture gate review, prototype staging deployment, and registered MBBS physician audit.")
    ]
    for lbl, desc in concl_points:
        p = tf_c.add_paragraph()
        p.space_before = Pt(6)
        r_l = p.add_run()
        r_l.text = "✓ " + lbl + " "
        r_l.font.name = FONT_HEAD
        r_l.font.bold = True
        r_l.font.size = Pt(10)
        r_l.font.color.rgb = CYAN
        r_d = p.add_run()
        r_d.text = desc
        r_d.font.name = FONT_BODY
        r_d.font.size = Pt(9.5)
        r_d.font.color.rgb = WHITE

    prs.save(output_path)
    print(f"Successfully generated PowerPoint presentation at {output_path}")

if __name__ == '__main__':
    create_presentation()
