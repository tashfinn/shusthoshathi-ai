import os
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import parse_xml, OxmlElement
from docx.oxml.ns import nsdecls, qn

def build_docx(filename="CSE495_M2_Project_Plan_ShusthoShathi_AI.docx"):
    doc = docx.Document()

    # 1. Page Setup - Margins (1 inch everywhere)
    section = doc.sections[0]
    section.top_margin = Inches(1.0)
    section.bottom_margin = Inches(1.0)
    section.left_margin = Inches(1.0)
    section.right_margin = Inches(1.0)
    section.page_width = Inches(8.5)
    section.page_height = Inches(11.0)
    section.different_first_page_header_footer = True

    # 2. Color Palette Constants
    NAVY_HEX = "1A365D"       # #1A365D Primary Heading / Table Header
    SLATE_HEX = "2B6CB0"      # #2B6CB0 Secondary Heading
    DARK_TEXT_HEX = "2D3748"  # #2D3748 Body Text
    MUTED_HEX = "718096"      # #718096 Captions & Subtitles
    BORDER_HEX = "CBD5E0"     # #CBD5E0 Table Borders
    BG_LIGHT_HEX = "F7FAFC"   # #F7FAFC Alternating Table Row
    BG_CALLOUT_HEX = "EDF2F7" # #EDF2F7 Callout Box

    COLOR_NAVY = RGBColor(26, 54, 93)
    COLOR_SLATE = RGBColor(43, 108, 176)
    COLOR_DARK = RGBColor(45, 55, 72)
    COLOR_MUTED = RGBColor(113, 128, 150)
    COLOR_CRITICAL = RGBColor(197, 48, 48)

    # 3. Base Styles Configuration
    normal_style = doc.styles['Normal']
    normal_style.font.name = 'Calibri'
    normal_style.font.size = Pt(11)
    normal_style.font.color.rgb = COLOR_DARK
    normal_style.paragraph_format.line_spacing = 1.15
    normal_style.paragraph_format.space_after = Pt(6)

    # Header and Footer Setup
    header = section.header
    p_head = header.paragraphs[0]
    p_head.text = "CSE495 Part E: Project Plan — ShusthoShathi AI (Team 4)"
    p_head.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    if p_head.runs:
        p_head.runs[0].font.name = 'Calibri'
        p_head.runs[0].font.size = Pt(8.5)
        p_head.runs[0].font.color.rgb = COLOR_MUTED

    footer = section.footer
    p_foot = footer.paragraphs[0]
    p_foot.text = "Department of CSE, East West University | Milestone 2 (M2) Progress Review I"
    p_foot.alignment = WD_ALIGN_PARAGRAPH.LEFT
    if p_foot.runs:
        p_foot.runs[0].font.name = 'Calibri'
        p_foot.runs[0].font.size = Pt(8.5)
        p_foot.runs[0].font.color.rgb = COLOR_MUTED

    # Helpers
    def set_cell_background(cell, fill_hex):
        tcPr = cell._tc.get_or_add_tcPr()
        for child in list(tcPr):
            if child.tag.endswith('shd'):
                tcPr.remove(child)
        tcPr.append(parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>'))

    def set_cell_margins(cell, top=120, bottom=120, left=150, right=150):
        tcPr = cell._tc.get_or_add_tcPr()
        tcMar = parse_xml(f'<w:tcMar {nsdecls("w")}><w:top w:w="{top}" w:type="dxa"/><w:bottom w:w="{bottom}" w:type="dxa"/><w:left w:w="{left}" w:type="dxa"/><w:right w:w="{right}" w:type="dxa"/></w:tcMar>')
        tcPr.append(tcMar)

    def set_table_borders(table, color=BORDER_HEX, sz="4"):
        tblPr = table._tbl.tblPr
        borders = parse_xml(f'''
            <w:tblBorders {nsdecls("w")}>
                <w:top w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>
                <w:bottom w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>
                <w:insideH w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>
                <w:insideV w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>
                <w:left w:val="none"/>
                <w:right w:val="none"/>
            </w:tblBorders>
        ''')
        tblPr.append(borders)

    def style_table(table, col_widths=None, align_center_cols=[]):
        table.alignment = WD_TABLE_ALIGNMENT.CENTER
        set_table_borders(table)
        
        hdr_row = table.rows[0]
        trPr = hdr_row._tr.get_or_add_trPr()
        trPr.append(parse_xml(f'<w:tblHeader {nsdecls("w")}/>'))
        trPr.append(parse_xml(f'<w:cantSplit {nsdecls("w")}/>'))
        for idx, cell in enumerate(hdr_row.cells):
            set_cell_background(cell, NAVY_HEX)
            set_cell_margins(cell, top=140, bottom=140, left=140, right=140)
            cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            for p in cell.paragraphs:
                p.paragraph_format.space_after = Pt(0)
                p.paragraph_format.space_before = Pt(0)
                if idx in align_center_cols:
                    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                else:
                    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
                for run in p.runs:
                    run.font.name = 'Calibri'
                    run.font.bold = True
                    run.font.size = Pt(9.5)
                    run.font.color.rgb = RGBColor(255, 255, 255)

        for r_idx, row in enumerate(table.rows[1:], start=1):
            trPr = row._tr.get_or_add_trPr()
            trPr.append(parse_xml(f'<w:cantSplit {nsdecls("w")}/>'))
            bg = "FFFFFF" if r_idx % 2 != 0 else BG_LIGHT_HEX
            for idx, cell in enumerate(row.cells):
                set_cell_background(cell, bg)
                set_cell_margins(cell, top=90, bottom=90, left=130, right=130)
                cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
                for p in cell.paragraphs:
                    p.paragraph_format.space_after = Pt(0)
                    p.paragraph_format.space_before = Pt(0)
                    if idx in align_center_cols:
                        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                    for run in p.runs:
                        run.font.name = 'Calibri'
                        run.font.size = Pt(9.0)
                        run.font.color.rgb = COLOR_DARK

        if col_widths:
            for row in table.rows:
                for idx, width in enumerate(col_widths):
                    if idx < len(row.cells):
                        row.cells[idx].width = Inches(width)

    def add_h1(text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(16)
        p.paragraph_format.space_after = Pt(6)
        p.paragraph_format.keep_with_next = True
        run = p.add_run(text)
        run.font.name = 'Calibri'
        run.font.size = Pt(16)
        run.font.bold = True
        run.font.color.rgb = COLOR_NAVY
        return p

    def add_h2(text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(12)
        p.paragraph_format.space_after = Pt(4)
        p.paragraph_format.keep_with_next = True
        run = p.add_run(text)
        run.font.name = 'Calibri'
        run.font.size = Pt(13)
        run.font.bold = True
        run.font.color.rgb = COLOR_SLATE
        return p

    def add_h3(text):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(8)
        p.paragraph_format.space_after = Pt(2)
        p.paragraph_format.keep_with_next = True
        run = p.add_run(text)
        run.font.name = 'Calibri'
        run.font.size = Pt(11.5)
        run.font.bold = True
        run.font.color.rgb = COLOR_DARK
        return p

    def add_caption(text):
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.space_before = Pt(4)
        p.paragraph_format.space_after = Pt(8)
        p.paragraph_format.keep_with_next = True
        run = p.add_run(text)
        run.font.name = 'Calibri'
        run.font.size = Pt(9.5)
        run.font.italic = True
        run.font.color.rgb = COLOR_MUTED
        return p

    def add_callout(text, title="NOTE"):
        tbl = doc.add_table(rows=1, cols=1)
        tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        cell = tbl.cell(0, 0)
        set_cell_background(cell, BG_CALLOUT_HEX)
        set_cell_margins(cell, top=120, bottom=120, left=180, right=180)
        tcPr = cell._tc.get_or_add_tcPr()
        borders = parse_xml(f'''
            <w:tcBorders {nsdecls("w")}>
                <w:top w:val="none"/>
                <w:left w:val="single" w:sz="24" w:space="0" w:color="{NAVY_HEX}"/>
                <w:bottom w:val="none"/>
                <w:right w:val="none"/>
            </w:tcBorders>
        ''')
        tcPr.append(borders)
        p = cell.paragraphs[0]
        p.paragraph_format.space_after = Pt(0)
        r_title = p.add_run(f"[{title}] ")
        r_title.bold = True
        r_title.font.color.rgb = COLOR_NAVY
        r_title.font.size = Pt(10)
        r_text = p.add_run(text)
        r_text.font.size = Pt(10)
        r_text.font.color.rgb = COLOR_DARK
        doc.add_paragraph().paragraph_format.space_after = Pt(4)

    # ==========================================
    # COVER PAGE
    # ==========================================
    cov_p1 = doc.add_paragraph()
    cov_p1.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cov_p1.paragraph_format.space_before = Pt(36)
    cov_p1.paragraph_format.space_after = Pt(4)
    r1 = cov_p1.add_run("EAST WEST UNIVERSITY")
    r1.font.name = 'Calibri'
    r1.font.size = Pt(17)
    r1.font.bold = True
    r1.font.color.rgb = COLOR_NAVY

    cov_p2 = doc.add_paragraph()
    cov_p2.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cov_p2.paragraph_format.space_after = Pt(18)
    r2 = cov_p2.add_run("DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING\nCSE495: IT Project Management and Entrepreneurship\nSection 01 — Fall 2026")
    r2.font.name = 'Calibri'
    r2.font.size = Pt(11)
    r2.font.color.rgb = COLOR_MUTED

    cov_div = doc.add_paragraph()
    cov_div.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cov_div.paragraph_format.space_after = Pt(20)
    r_div = cov_div.add_run("—" * 35)
    r_div.font.color.rgb = COLOR_SLATE

    cov_p3 = doc.add_paragraph()
    cov_p3.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cov_p3.paragraph_format.space_after = Pt(6)
    r3 = cov_p3.add_run("MILESTONE 2 (M2) — PROJECT PROGRESS REVIEW I")
    r3.font.name = 'Calibri'
    r3.font.size = Pt(13)
    r3.font.bold = True
    r3.font.color.rgb = COLOR_SLATE

    cov_p4 = doc.add_paragraph()
    cov_p4.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cov_p4.paragraph_format.space_after = Pt(8)
    r4 = cov_p4.add_run("ShusthoShathi AI: A Smart Family Healthcare Assistance Platform")
    r4.font.name = 'Calibri'
    r4.font.size = Pt(22)
    r4.font.bold = True
    r4.font.color.rgb = COLOR_NAVY

    cov_p5 = doc.add_paragraph()
    cov_p5.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cov_p5.paragraph_format.space_after = Pt(20)
    r5 = cov_p5.add_run("Part E: Project Plan (First Evaluated Draft)")
    r5.font.name = 'Calibri'
    r5.font.size = Pt(14)
    r5.font.italic = True
    r5.font.color.rgb = COLOR_MUTED

    # Team Members Table on Cover Page (With Corrected Student ID 2022-3-60-265)
    team_table = doc.add_table(rows=6, cols=4)
    team_headers = ["Student Name", "Student ID", "Designated Role", "Report Responsibility"]
    for i, h in enumerate(team_headers):
        team_table.cell(0, i).paragraphs[0].text = h
    
    team_data = [
        ("Miftahul Islam Tashfin", "2022-3-60-034", "Project Manager (PM)", "Part E Lead (Scope, WBS, Schedule, Control)"),
        ("Nipu Basher", "2022-3-60-265", "Technical Lead", "Part C Lead & Part E Contributor (Tech & PERT)"),
        ("Abu Bokor Siddik", "2022-3-60-044", "Customer & Stakeholder Lead", "Part B Lead & Part E Contributor (User Reqs)"),
        ("Redwan Ahmed", "2022-3-60-155", "Finance Lead", "Part D Lead & Part E Contributor (Budget BDT)"),
        ("Sadia Islam Dia", "2022-3-60-062", "Sustainability Lead", "Part F & G Lead & Part E Contributor (Risks & Ethics)")
    ]
    for r_idx, row in enumerate(team_data, start=1):
        for c_idx, val in enumerate(row):
            team_table.cell(r_idx, c_idx).paragraphs[0].text = val
    style_table(team_table, col_widths=[1.8, 1.2, 1.6, 1.9], align_center_cols=[1])
    add_caption("Table CP.1: Team 4 Identification and Role Allocations")

    cov_p6 = doc.add_paragraph()
    cov_p6.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cov_p6.paragraph_format.space_before = Pt(26)
    cov_p6.paragraph_format.space_after = Pt(2)
    r6 = cov_p6.add_run("Course Instructor: Dr. Shamim H Ripon, Professor")
    r6.font.name = 'Calibri'
    r6.font.bold = True
    r6.font.size = Pt(11)
    r6.font.color.rgb = COLOR_DARK

    cov_p7 = doc.add_paragraph()
    cov_p7.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cov_p7.paragraph_format.space_after = Pt(0)
    r7 = cov_p7.add_run("Date of Submission / Review: 11 November 2026")
    r7.font.name = 'Calibri'
    r7.font.size = Pt(10.5)
    r7.font.color.rgb = COLOR_MUTED

    doc.add_page_break()

    # ==========================================
    # TABLE OF CONTENTS
    # ==========================================
    add_h1("Table of Contents")
    doc.add_paragraph("This document represents the formal first draft of Part E — Project Plan for Milestone 2 (M2) Progress Review I, prepared in accordance with the CSE495 Project Guide.")
    
    toc_full = [
        ("1. Scope and Acceptance Criteria", "Section 1"),
        ("    1.1 Project Objective", "Subsection 1.1"),
        ("    1.2 Project Scope (Five Approved Core Modules)", "Subsection 1.2"),
        ("    1.3 Features Outside the Initial Implementation Scope", "Subsection 1.3"),
        ("    1.4 Measurable Acceptance Criteria & Verification Matrix", "Subsection 1.4"),
        ("    1.5 Assumptions, Constraints and Security Design", "Subsection 1.5"),
        ("    1.6 Expected Project Outcomes", "Subsection 1.6"),
        ("2. Work Breakdown Structure (WBS)", "Section 2"),
        ("    2.1 WBS Overview and Decomposition Strategy", "Subsection 2.1"),
        ("    2.2 Complete 3-Level WBS Structure (Packages 1.1 to 1.8)", "Subsection 2.2"),
        ("    2.3 Work Package Deliverables", "Subsection 2.3"),
        ("    2.4 WBS Responsibility Distribution Across Roles", "Subsection 2.4"),
        ("3. Project Schedule, PERT and Critical Path", "Section 3"),
        ("    3.1 Schedule Overview, Timeline Context and PERT Methodology", "Subsection 3.1"),
        ("    3.2 Implementation Activity List, Dependencies and PERT Estimates", "Subsection 3.2"),
        ("    3.3 Activity-on-Node (AON) Network Diagram", "Subsection 3.3"),
        ("    3.4 Forward and Backward Pass Table (Schedule Logic)", "Subsection 3.4"),
        ("    3.5 Critical Path, Float and Near-Critical Path Analysis", "Subsection 3.5"),
        ("    3.6 Probability and Management Reserve Evaluation", "Subsection 3.6"),
        ("4. Resource Requirements and Preliminary Budget", "Section 4"),
        ("    4.1 Resource Requirements & Workload Distribution (630 Hours)", "Subsection 4.1"),
        ("    4.2 Technical Architecture: Approved Principles vs Proposed Technologies", "Subsection 4.2"),
        ("    4.3 Preliminary Bottom-Up Delivery Budget in BDT (Option A)", "Subsection 4.3"),
        ("    4.4 Delivery Options Comparison (Option A vs Option B)", "Subsection 4.4"),
        ("    4.5 Preferred Option Justification under Rubric R5", "Subsection 4.5"),
        ("5. Risk Management and Project Control", "Section 5"),
        ("    5.1 Prioritized Risk Register with Assigned Role Owners", "Subsection 5.1"),
        ("    5.2 National Emergency Hotlines vs Information Helplines", "Subsection 5.2"),
        ("    5.3 Project Control Cadence and Progress Monitoring", "Subsection 5.3"),
        ("    5.4 Scope Change Control Procedure", "Subsection 5.4"),
        ("6. Team Charter and Contribution Tracking", "Section 6"),
        ("    6.1 Team Charter Overview and Governance Protocols", "Subsection 6.1"),
        ("    6.2 Team Roles and Distribution of Lead Responsibilities", "Subsection 6.2"),
        ("    6.3 Provisional Contribution Tracker (M1 to M2 Review)", "Subsection 6.3"),
        ("    6.4 Peer Review Readiness", "Subsection 6.4"),
        ("7. WBS-to-Schedule-to-Budget Traceability Matrix", "Section 7"),
        ("References, Statutory Guidelines and Source Assumptions", "End of Report")
    ]
    
    t_toc = doc.add_table(rows=len(toc_full)+1, cols=2)
    t_toc.cell(0, 0).paragraphs[0].text = "Report Section / Subsection"
    t_toc.cell(0, 1).paragraphs[0].text = "Document Reference"
    for r_idx, (sec_name, sec_ref) in enumerate(toc_full, start=1):
        t_toc.cell(r_idx, 0).paragraphs[0].text = sec_name
        t_toc.cell(r_idx, 1).paragraphs[0].text = sec_ref
    style_table(t_toc, col_widths=[5.1, 1.4], align_center_cols=[1])
    add_caption("Table TOC.1: Document Outline and Section Reference Map")

    doc.add_page_break()

    # ==========================================
    # SECTION 1: SCOPE AND ACCEPTANCE CRITERIA
    # ==========================================
    add_h1("1. Scope and Acceptance Criteria")

    add_h2("1.1 Project Objective")
    doc.add_paragraph("The objective of ShusthoShathi AI is to plan, design, and develop a bilingual (Bangla and English), responsive web-based family healthcare assistance platform for adult individuals and multi-generational family caregivers in Bangladesh.")
    doc.add_paragraph("The platform will help users organise their family healthcare activities through an AI-powered health information assistant, medicine management and reminders, doctor appointment management, family healthcare profiles, and emergency contact information.")
    doc.add_paragraph("The system is strictly designed to provide general health information and healthcare organisation support. It will not replace professional medical advice, clinical diagnosis, or personalized medical treatment.")

    add_h2("1.2 Project Scope (Five Approved Core Modules)")
    doc.add_paragraph("In strict accordance with our approved M1 Project Proposal and the CSE495 Project Guide, the initial implementation scope focuses exclusively on five approved core modules:")

    mod_table = doc.add_table(rows=6, cols=3)
    mod_headers = ["No.", "Core Module", "Main Deliverables and Functional Scope"]
    for i, h in enumerate(mod_headers):
        mod_table.cell(0, i).paragraphs[0].text = h
    mod_data = [
        ("1", "AI Health Assistant", "Bilingual conversational assistant providing general health information with strict clinical safety restrictions, prompt disclaimers, and emergency redirection."),
        ("2", "Medicine Management and Reminders", "Medicine schedule records, dosage timings, meal relationships, reminder configuration, and adherence logging. Dosage details are entered manually by adult users/caregivers strictly based on their existing doctor prescriptions; the platform strictly organises user-defined schedules and does not recommend, modify, or prescribe medicines or dosages."),
        ("3", "Doctor Appointment Hub", "Doctor directory, chamber timing details, appointment booking request creation, and appointment status tracking using sample/mock chamber data for the prototype."),
        ("4", "Family Healthcare Dashboard", "Multi-member family profiles (self, parents, children) and a centralised view of family healthcare schedules and daily adherence progress."),
        ("5", "Emergency Contacts", "Pre-configured official health hotlines (National 999, Shastho Batayon 16263) and user-saved personal emergency contacts accessible in one tap.")
    ]
    for r_idx, row in enumerate(mod_data, start=1):
        for c_idx, val in enumerate(row):
            mod_table.cell(r_idx, c_idx).paragraphs[0].text = val
    style_table(mod_table, col_widths=[0.6, 2.2, 3.7], align_center_cols=[0])
    add_caption("Table 1.1: Approved Core Modules and Deliverables")

    doc.add_paragraph("Supporting Technical Deliverables:")
    bullets_support = [
        "Responsive web application interface optimized for mobile, tablet, and desktop viewports.",
        "Bangla and English bilingual language support with dynamic UI localization.",
        "Secure user authentication and role-based access control (RBAC) for family profiles.",
        "Database and backend services for schedule persistence and notification dispatch.",
        "Integration of the five core modules into a unified, tested web application prototype.",
        "Complete technical documentation, user guidance, and deployment staging plan."
    ]
    for b in bullets_support:
        p = doc.add_paragraph(style='List Bullet')
        p.paragraph_format.space_after = Pt(2)
        p.add_run(b)

    add_h2("1.3 Features Outside the Initial Implementation Scope")
    doc.add_paragraph("The Figma UI/UX design includes additional exploration modules created to visualize a comprehensive long-term healthcare ecosystem. In accordance with the CSE495 Project Guide, the Figma design serves as an architectural and visual reference; it is not proof of completed implementation, nor must every visual screen be included in the initial prototype.")
    doc.add_paragraph("The following extended features are explicitly excluded from the initial implementation scope:")
    out_features = [
        "Medical records and health history document vault (PDF/image storage).",
        "Prescription archive, digitization, and automated OCR processing.",
        "Digital health card QR code generation and public emergency tokenization.",
        "Hospital and clinic finder directory with live ICU bed indicators.",
        "Pharmacy finder directory and 24/7 medicine delivery tracking.",
        "Health insurance policy comparison hub and claim filing guides.",
        "Telemedicine video consultations and real-time WebRTC calling.",
        "Online medicine purchasing, e-commerce checkout, and payment gateway integration (bKash/Nagad)."
    ]
    for of in out_features:
        p = doc.add_paragraph(style='List Bullet')
        p.paragraph_format.space_after = Pt(2)
        p.add_run(of)

    doc.add_paragraph("The project also enforces strict clinical and operational boundaries:")
    exclusions = [
        "No medical diagnosis or personalised clinical treatment recommendations.",
        "No writing, altering, or validating medical prescriptions.",
        "No replacing doctors, registered pharmacists, or certified healthcare professionals.",
        "No direct integration with proprietary hospital Electronic Health Record (EHR) databases (mock/sample chamber data used instead).",
        "No hosting or dispatching of physical ambulance services."
    ]
    for ex in exclusions:
        p = doc.add_paragraph(style='List Bullet')
        p.paragraph_format.space_after = Pt(2)
        p.add_run(ex)
    
    add_callout("These explicit exclusions prevent regulatory violations under Bangladesh healthcare practice standards (BMDC Act 2010) and protect the team from scope creep, keeping initial implementation achievable within semester resources.", "SCOPE BOUNDARY ENFORCEMENT")

    add_h2("1.4 Measurable Acceptance Criteria & Verification Matrix")
    doc.add_paragraph("To satisfy CSE495 requirements, each deliverable is governed by realistic, testable acceptance criteria and verifiable testing methods:")

    ac_table = doc.add_table(rows=9, cols=3)
    ac_headers = ["Deliverable", "Measurable Acceptance Criteria", "Verification Method"]
    for i, h in enumerate(ac_headers):
        ac_table.cell(0, i).paragraphs[0].text = h
    ac_data = [
        ("Responsive Web Application", "Application functions without horizontal overflow across screen widths from 360px (mobile) to 1920px (desktop); proposed target Lighthouse accessibility score >= 90.", "Multi-device browser testing (Chrome, Safari, Firefox, Edge) and Chrome DevTools automated accessibility audit."),
        ("AI Health Assistant", "Responses adhere to defined informational safety policy; no diagnostic or personalised treatment claims in defined test cases; red-flag emergency symptoms (e.g. chest pain) trigger emergency hotline redirect.", "Functional test suite using 30 defined general health queries and 20 high-risk symptom test cases audited against clinical guidelines."),
        ("Medicine Management & Reminders", "Users can add, edit, and delete medicine schedules (dosage details entered manually by users strictly based on their existing doctor prescriptions, with zero platform dosage recommendations); reminder events are accurately generated at configured times in standard browser environments (subject to OS background restrictions); dispatch responses logged.", "Functional schedule testing, automated cron benchmark logging, and mock/gateway dispatch log verification."),
        ("Doctor Appointment Hub", "Users can view sample/mock doctor profiles, filter by specialty, request appointment slots, and view status transitions (Requested -> Confirmed -> Completed).", "End-to-end workflow execution across user booking view and mock administrative confirmation interface."),
        ("Family Healthcare Dashboard", "Caregivers can switch active profiles without full page reload; daily adherence progress bar calculates accurately based on logged doses; zero cross-family profile contamination.", "Multi-profile functional testing, unit tests for adherence calculation, and database data-isolation audit."),
        ("Emergency Contacts", "Pre-configured official hotlines (999, 16263) and user-saved personal contacts render properly; cached contact data is viewable offline; phone dialer executes subject to device/carrier network capability.", "Offline network simulation in Chrome DevTools and protocol verification on physical mobile devices."),
        ("Bilingual Interface", "Core navigation, module labels, and informational strings dynamically switch between Bangla and English based on user selection without layout breaking.", "Automated i18n key-coverage test suite and manual linguistic validation of Bangla and English views."),
        ("Authentication & Access Control", "Users can securely register, log in, and log out; protected health information is accessible only to authenticated family account holders.", "Authentication workflow testing, session expiration tests, and boundary tests for unauthorized route access.")
    ]
    for r_idx, row in enumerate(ac_data, start=1):
        for c_idx, val in enumerate(row):
            ac_table.cell(r_idx, c_idx).paragraphs[0].text = val
    style_table(ac_table, col_widths=[1.5, 2.7, 2.3])
    add_caption("Table 1.2: Measurable Acceptance Criteria and Verification Methods")

    add_h2("1.5 Assumptions, Constraints and Security Design")
    doc.add_paragraph("Planning Assumptions:")
    assumptions = [
        "The system will be deployed as a responsive web application; Progressive Web App (PWA) offline caching is a proposed technical option subject to evaluation.",
        "The five core modules will receive strict implementation priority; secondary Figma features will be considered only in Phase 2.",
        "Availability of third-party AI LLM APIs (Gemini / OpenAI) and local Bangladesh SMS aggregators (SSL Wireless / Greenweb) during development.",
        "AI responses will remain strictly general and informational, governed by prompt engineering constraints and heuristic filters.",
        "The planned contribution of 15 hours per week per student across the 5 team members (yielding 630 total student-hours over 8.4 working weeks) is an initial baseline planning assumption for effort valuation and schedule modeling. Actual student availability may vary across university exam periods and milestone deadlines, and will be monitored weekly."
    ]
    for a in assumptions:
        p = doc.add_paragraph(style='List Bullet')
        p.paragraph_format.space_after = Pt(2)
        p.add_run(a)

    doc.add_paragraph("Project Constraints:")
    constraints = [
        "Time constraint: Academic semester review timeline requires a validated prototype within the planned 60-working-day delivery window.",
        "Financial constraint: Budget is limited to self-funded student capital, demanding cost minimization in hosting and API consumption.",
        "Regulatory constraint: Must consider applicable Bangladesh healthcare, cybersecurity, and data protection legal frameworks.",
        "Privacy constraint: Healthcare schedules and family data require rigorous role-based access control and encrypted sessions."
    ]
    for c in constraints:
        p = doc.add_paragraph(style='List Bullet')
        p.paragraph_format.space_after = Pt(2)
        p.add_run(c)

    doc.add_paragraph("Proposed Security Architecture:\nAs candidate technical recommendations under WBS 1.2.3 (subject to formal architectural gate review and approval prior to implementation), user passwords are proposed to be hashed using bcrypt (cost factor >= 10), and session security is proposed to utilize encrypted JSON Web Tokens (JWT) with HTTP-only secure cookie storage over Transport Layer Security (TLS/HTTPS).")

    add_h2("1.6 Expected Project Outcomes")
    doc.add_paragraph("The expected outcome is a fully planned, evaluated, and validated bilingual family healthcare assistance web application that delivers the five core modules. The project will yield an operational web prototype, complete technical documentation, schedule and PERT calculations, budget models in BDT, and an empirical stakeholder usability evaluation ready for subsequent milestones.")

    doc.add_page_break()

    # ==========================================
    # SECTION 2: WORK BREAKDOWN STRUCTURE (WBS)
    # ==========================================
    add_h1("2. Work Breakdown Structure (WBS)")

    add_h2("2.1 WBS Overview and Decomposition Strategy")
    doc.add_paragraph("The Work Breakdown Structure divides the implementation of ShusthoShathi AI into manageable, logically ordered work packages. Each package represents a distinct body of work required to plan, design, construct, integrate, test, evaluate, and finalize the web application.")
    doc.add_paragraph("The WBS directly maps to our approved five core modules and supporting technical infrastructure, assigning unambiguous responsibility to the five designated team roles across Level-1 packages 1.1 through 1.8.")

    add_h2("2.2 Complete 3-Level WBS Structure (Packages 1.1 to 1.8)")
    doc.add_paragraph("The complete Work Breakdown Structure is presented below, fully decomposed down to all lowest-level work packages:")

    wbs_table = doc.add_table(rows=50, cols=3)
    wbs_headers = ["WBS ID", "Work Package / Implementation Activity", "Responsible Role"]
    for i, h in enumerate(wbs_headers):
        wbs_table.cell(0, i).paragraphs[0].text = h

    wbs_entries = [
        ("1.1", "Project Planning and Requirements", "Project Manager"),
        ("1.1.1", "Define project scope, core modules, and exclusions", "Project Manager"),
        ("1.1.2", "Identify and analyse user requirements (caregiver personas)", "Customer and Stakeholder Lead"),
        ("1.1.3", "Define deliverables and measurable acceptance criteria", "Project Manager"),
        ("1.1.4", "Prepare project planning documentation (Part E Draft)", "Project Manager"),
        ("1.2", "System Design and Architecture", "Technical Lead"),
        ("1.2.1", "Design overall web application architecture and stack", "Technical Lead"),
        ("1.2.2", "Design relational database schema (proposed candidate: PostgreSQL)", "Technical Lead"),
        ("1.2.3", "Design authentication, session, and RBAC mechanisms", "Technical Lead"),
        ("1.2.4", "Define AI safety guardrails and clinical response boundaries", "Technical Lead & Sustainability Lead"),
        ("1.3", "UI/UX Design and Prototyping", "Technical Lead"),
        ("1.3.1", "Design family dashboard, navigation shell, and theme tokens", "Technical Lead"),
        ("1.3.2", "Design bilingual interface layouts (Bangla and English)", "Technical Lead"),
        ("1.3.3", "Design mobile, tablet, and desktop responsive viewports", "Technical Lead"),
        ("1.3.4", "Review and validate user flows with target caregivers", "Customer and Stakeholder Lead"),
        ("1.4", "Core Module Development", "Technical Lead"),
        ("1.4.1", "Develop authentication, user accounts, and profile services", "Technical Lead"),
        ("1.4.2", "Develop AI Health Assistant and safety filter engine", "Technical Lead"),
        ("1.4.3", "Develop Medicine Management and Reminder dispatcher engine", "Technical Lead"),
        ("1.4.4", "Develop Doctor Appointment Hub with sample chamber data", "Technical Lead"),
        ("1.4.5", "Develop Family Healthcare Dashboard and member switcher", "Technical Lead"),
        ("1.4.6", "Develop Emergency Contacts and quick-dial module", "Technical Lead"),
        ("1.5", "System Integration and Connectivity", "Technical Lead"),
        ("1.5.1", "Integrate frontend and backend services", "Technical Lead"),
        ("1.5.2", "Integrate database services and persistence layer", "Technical Lead"),
        ("1.5.3", "Integrate third-party LLM API endpoint with safety wrapper", "Technical Lead"),
        ("1.5.4", "Integrate notification scheduler with SMS gateway API", "Technical Lead"),
        ("1.5.5", "Integrate dynamic bilingual i18n localization dictionaries", "Technical Lead"),
        ("1.6", "Testing, Quality Assurance and Validation", "Technical Lead & Customer Lead"),
        ("1.6.1", "Perform automated unit, integration, and API testing", "Technical Lead"),
        ("1.6.2", "Perform responsive, cross-browser, and performance testing", "Technical Lead"),
        ("1.6.3", "Perform security, access control, and privacy boundary audit", "Technical Lead & Sustainability Lead"),
        ("1.6.4", "Conduct usability evaluation with caregiver sample group", "Customer and Stakeholder Lead"),
        ("1.6.5", "Resolve identified bugs and defect fixes", "Technical Lead"),
        ("1.7", "Project Evaluation and Financial Modeling", "Finance Lead"),
        ("1.7.1", "Estimate one-off delivery budget and ongoing costs in BDT", "Finance Lead"),
        ("1.7.2", "Compare alternative delivery options (Option A vs Option B)", "Finance Lead"),
        ("1.7.3", "Identify, score, and prioritize project risks", "Project Manager & Sustainability Lead"),
        ("1.7.4", "Evaluate social, environmental, and ethical considerations", "Sustainability Lead"),
        ("1.8", "Project Finalisation and Staging", "Project Manager"),
        ("1.8.1", "Prepare technical documentation and architecture manual", "Technical Lead"),
        ("1.8.2", "Prepare user documentation and onboarding guide", "Project Manager"),
        ("1.8.3", "Prepare deployment plan and staging configuration", "Technical Lead"),
        ("1.8.4", "Conduct final project review and milestone closure", "Project Manager")
    ]
    for r_idx, row in enumerate(wbs_entries, start=1):
        for c_idx, val in enumerate(row):
            wbs_table.cell(r_idx, c_idx).paragraphs[0].text = val
    style_table(wbs_table, col_widths=[0.9, 3.8, 1.8], align_center_cols=[0])
    add_caption("Table 2.1: Complete Work Breakdown Structure (WBS) and Role Ownership")

    add_h2("2.3 Work Package Deliverables")
    doc.add_paragraph("Each Level-1 Work Package produces concrete, verifiable outputs that serve as evidence for milestone evaluation:")

    deliv_table = doc.add_table(rows=9, cols=3)
    deliv_headers = ["WBS ID", "Work Package Name", "Expected Verifiable Deliverables"]
    for i, h in enumerate(deliv_headers):
        deliv_table.cell(0, i).paragraphs[0].text = h
    deliv_data = [
        ("1.1", "Project Planning and Requirements", "Approved scope baseline, user persona briefs, acceptance criteria matrix, and Part E draft document."),
        ("1.2", "System Design and Architecture", "Architectural specification diagram, relational entity-relationship schema (ERD), and AI safety protocol document."),
        ("1.3", "UI/UX Design and Prototyping", "Bilingual component library, responsive Figma design tokens, and validated caregiver user journey maps."),
        ("1.4", "Core Module Development", "Fully functional source code for the five core modules with automated unit test suites."),
        ("1.5", "System Integration", "Integrated full-stack application connecting frontend, database, AI API, and SMS reminder scheduler."),
        ("1.6", "Testing and Validation", "Automated test execution reports, security vulnerability audit log, and caregiver usability evaluation report (SUS)."),
        ("1.7", "Project Evaluation", "Bottom-up delivery budget in BDT, delivery options comparison matrix, and prioritized Risk Register."),
        ("1.8", "Project Finalisation", "Technical architecture guide, end-user onboarding manual, candidate Docker staging deployment script, and milestone defense deck.")
    ]
    for r_idx, row in enumerate(deliv_data, start=1):
        for c_idx, val in enumerate(row):
            deliv_table.cell(r_idx, c_idx).paragraphs[0].text = val
    style_table(deliv_table, col_widths=[0.8, 2.3, 3.4], align_center_cols=[0])
    add_caption("Table 2.2: WBS Expected Deliverables")

    add_h2("2.4 WBS Responsibility Distribution Across Roles")
    doc.add_paragraph("In accordance with Section 2 of the CSE495 Project Guide, work is distributed across the five established team roles, ensuring balanced leadership and mutual accountability:")

    resp_table = doc.add_table(rows=6, cols=3)
    resp_headers = ["Team Member", "Designated Role", "Primary Work Package Responsibilities"]
    for i, h in enumerate(resp_headers):
        resp_table.cell(0, i).paragraphs[0].text = h
    resp_data = [
        ("Miftahul Islam Tashfin", "Project Manager", "Leads WBS 1.1, 1.7.3, and 1.8; coordinates project schedule, critical path control, meeting records, and Part E integration."),
        ("Nipu Basher", "Technical Lead", "Leads WBS 1.2, 1.3, 1.4, 1.5, and 1.6; architects system design, database schema, module development, integration, and automated testing."),
        ("Abu Bokor Siddik", "Customer and Stakeholder Lead", "Leads WBS 1.1.2 and 1.6.4; directs stakeholder survey research (N >= 50), user journey mapping, and caregiver usability evaluation."),
        ("Redwan Ahmed", "Finance Lead", "Leads WBS 1.7.1 and 1.7.2; formulates bottom-up delivery budget in BDT, tracks volunteer hours valuation, and models delivery options comparison."),
        ("Sadia Islam Dia", "Sustainability Lead", "Leads WBS 1.2.4, 1.6.3, and 1.7.4; establishes AI clinical safety guardrails, privacy auditing, healthcare legal compliance, and risk register management.")
    ]
    for r_idx, row in enumerate(resp_data, start=1):
        for c_idx, val in enumerate(row):
            resp_table.cell(r_idx, c_idx).paragraphs[0].text = val
    style_table(resp_table, col_widths=[1.6, 1.6, 3.3])
    add_caption("Table 2.3: Team Member Responsibilities Across WBS Packages")

    doc.add_page_break()

    # ==========================================
    # SECTION 3: SCHEDULE, PERT AND CRITICAL PATH
    # ==========================================
    add_h1("3. Project Schedule, PERT and Critical Path")

    add_h2("3.1 Schedule Overview, Timeline Context and PERT Methodology")
    doc.add_paragraph("The implementation schedule translates the Work Breakdown Structure into discrete, sequenced activities with explicit dependencies, responsible leads, and estimated durations.")
    doc.add_paragraph("Durations are measured in working days (5 working days per week). In accordance with the CSE495 Project Guide, activity durations are estimated using three-point PERT analysis to account for engineering uncertainty:")
    
    doc.add_paragraph("• Optimistic duration (a): Minimal time assuming ideal conditions and zero technical roadblocks.\n• Most likely duration (m): Realistic duration under normal working conditions.\n• Pessimistic duration (b): Maximum time required if foreseeable technical difficulties occur.")
    
    doc.add_paragraph("The expected activity duration (te) and variance (σ²) are calculated as:")
    p_math = doc.add_paragraph()
    p_math.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_math = p_math.add_run("te = (a + 4m + b) / 6                  σ² = ((b - a) / 6)²")
    r_math.font.bold = True
    r_math.font.color.rgb = COLOR_NAVY

    doc.add_paragraph("Semester Timeline vs Project Baseline Context:\nIt is critical to distinguish the estimated engineering duration from the overall academic semester planning window:\n• PERT Expected Critical-Path Duration: 42 working days (approx. 8.4 working weeks).\n• Planned Delivery Window: 60 working days (12 working weeks / approx. 3 months).\n• Schedule Reserve: 18 working days (buffer beyond the expected duration to absorb unexpected technical roadblocks, user feedback iterations, and milestone preparation).\n• Available Semester Window: Approximately 60–80 working days (12–16 weeks / 3–4 months), depending on university calendar dates and examination periods.")

    add_h2("3.2 Implementation Activity List, Dependencies and PERT Estimates")
    doc.add_paragraph("The implementation of the five core modules and supporting technical architecture comprises 13 discrete activities (A through M) directly mapped to lowest-level WBS packages:")

    pert_table = doc.add_table(rows=14, cols=10)
    pert_headers = ["ID", "WBS Ref", "Activity Description", "Role", "Pred", "a", "m", "b", "te", "σ²"]
    for i, h in enumerate(pert_headers):
        pert_table.cell(0, i).paragraphs[0].text = h
    pert_data = [
        ("A", "1.1", "Planning & Requirements Spec", "PM / Customer", "—", "3", "5", "7", "5.00", "0.44"),
        ("B", "1.2.1-3", "Architecture & DB Schema Design", "Tech Lead", "A", "4", "6", "8", "6.00", "0.44"),
        ("C", "1.2.4", "AI Safety & Guardrails Spec", "Tech / Sustain", "A", "3", "4", "5", "4.00", "0.11"),
        ("D", "1.3", "Bilingual UI/UX Design & Shell", "Tech / Customer", "A", "3", "5", "7", "5.00", "0.44"),
        ("E", "1.4.1,5", "Auth, Profiles & Family Dashboard", "Tech Lead", "B, D", "4", "6", "8", "6.00", "0.44"),
        ("F", "1.4.3", "Medicine Reminders & Alert Engine", "Tech Lead", "E", "5", "7", "15", "8.00", "2.78"),
        ("G", "1.4.2", "AI Health Assistant & Safety Filter", "Tech Lead", "C, E", "6", "9", "12", "9.00", "1.00"),
        ("H", "1.4.4", "Doctor Appointment Hub Module", "Tech Lead", "E", "4", "6", "8", "6.00", "0.44"),
        ("I", "1.4.6", "Emergency Contacts Module", "Tech Lead", "E", "2", "3", "4", "3.00", "0.11"),
        ("J", "1.5", "System Integration & Service Wiring", "Tech Lead", "F,G,H,I", "5", "7", "9", "7.00", "0.44"),
        ("K", "1.6.3, 1.7.3 (Risk Audit), 1.7.4", "Security, Privacy & Safety Audit", "Sustainability", "J", "3", "4", "5", "4.00", "0.11"),
        ("L", "1.6.1-2,4-5", "Testing, Usability & Defect Fixes", "Customer / Tech", "J", "4", "6", "8", "6.00", "0.44"),
        ("M", "1.7.1-2, 1.7.3 (Risk Register), 1.8", "Documentation, Deployment & Review", "PM / Finance", "K, L", "2", "3", "4", "3.00", "0.11")
    ]
    for r_idx, row in enumerate(pert_data, start=1):
        for c_idx, val in enumerate(row):
            pert_table.cell(r_idx, c_idx).paragraphs[0].text = val
    style_table(pert_table, col_widths=[0.4, 0.7, 2.0, 0.9, 0.6, 0.3, 0.3, 0.3, 0.5, 0.5], align_center_cols=[0, 1, 4, 5, 6, 7, 8, 9])
    add_caption("Table 3.1: Implementation Activity List and Three-Point PERT Duration Estimates")

    add_h2("3.3 Activity-on-Node (AON) Network Diagram")
    doc.add_paragraph("The Activity-on-Node (AON) network diagram below illustrates the complete precedence logic, parallel workflows, the identified Critical Path (in red), and the dual near-critical paths (in amber) across all 13 activities (A through M):")

    if os.path.exists("aon_network_diagram.png"):
        img_p = doc.add_paragraph()
        img_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        img_p.paragraph_format.space_before = Pt(8)
        img_p.paragraph_format.space_after = Pt(2)
        run_img = img_p.add_run()
        run_img.add_picture("aon_network_diagram.png", width=Inches(6.5))
        add_caption("Figure 3.1: Activity-on-Node (AON) Network Diagram Showing Critical Path (Red) and Near-Critical Activities (Amber)")
    else:
        doc.add_paragraph("[AON Network Diagram Image]")

    add_h2("3.4 Forward and Backward Pass Table (Schedule Logic)")
    doc.add_paragraph("Using the forward pass to establish Earliest Start (ES) and Earliest Finish (EF), and the backward pass for Latest Start (LS), Latest Finish (LF), and Total Float (TF = LS - ES = LF - EF):")

    pass_table = doc.add_table(rows=14, cols=10)
    pass_headers = ["Act", "Pred", "te", "ES", "EF", "LS", "LF", "TF", "FF", "Critical Status"]
    for i, h in enumerate(pass_headers):
        pass_table.cell(0, i).paragraphs[0].text = h
    pass_data = [
        ("A", "—", "5", "0", "5", "0", "5", "0", "0", "CRITICAL"),
        ("B", "A", "6", "5", "11", "5", "11", "0", "0", "CRITICAL"),
        ("C", "A", "4", "5", "9", "13", "17", "8", "8", "Non-critical"),
        ("D", "A", "5", "5", "10", "6", "11", "1", "1", "Near-critical"),
        ("E", "B, D", "6", "11", "17", "11", "17", "0", "0", "CRITICAL"),
        ("F", "E", "8", "17", "25", "18", "26", "1", "1", "Near-critical"),
        ("G", "C, E", "9", "17", "26", "17", "26", "0", "0", "CRITICAL"),
        ("H", "E", "6", "17", "23", "20", "26", "3", "3", "Non-critical"),
        ("I", "E", "3", "17", "20", "23", "26", "6", "6", "Non-critical"),
        ("J", "F,G,H,I", "7", "26", "33", "26", "33", "0", "0", "CRITICAL"),
        ("K", "J", "4", "33", "37", "35", "39", "2", "2", "Non-critical"),
        ("L", "J", "6", "33", "39", "33", "39", "0", "0", "CRITICAL"),
        ("M", "K, L", "3", "39", "42", "39", "42", "0", "0", "CRITICAL")
    ]
    for r_idx, row in enumerate(pass_data, start=1):
        for c_idx, val in enumerate(row):
            pass_table.cell(r_idx, c_idx).paragraphs[0].text = val
    style_table(pass_table, col_widths=[0.4, 0.7, 0.4, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 1.2], align_center_cols=[0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
    add_caption("Table 3.2: Forward Pass, Backward Pass, Total Float, and Activity Status")

    add_h2("3.5 Critical Path, Float and Near-Critical Path Analysis")
    doc.add_paragraph("1. Identified Critical Path: The sequence of activities with zero total float is:")
    p_cp = doc.add_paragraph()
    p_cp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_cp = p_cp.add_run("A → B → E → G → J → L → M")
    r_cp.font.bold = True
    r_cp.font.size = Pt(12)
    r_cp.font.color.rgb = COLOR_CRITICAL

    doc.add_paragraph("2. Total Expected Duration (Te): Exactly 42 working days (approx. 8.4 working weeks).\n3. Critical Path Variance (σ²_CP):")
    p_var = doc.add_paragraph()
    p_var.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_var = p_var.add_run("σ²_CP = 4/9 + 4/9 + 4/9 + 9/9 + 4/9 + 4/9 + 1/9 = 30/9 ≈ 3.3333 days²")
    r_var.font.bold = True

    doc.add_paragraph("4. Standard Deviation (σ_CP):")
    p_std = doc.add_paragraph()
    p_std.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_std = p_std.add_run("σ_CP = √(3.3333) ≈ 1.83 working days")
    r_std.font.bold = True

    add_callout("Two activities are near-critical with only 1 working day of total float (TF = 1):\n• Activity D (Bilingual UI/UX Design & Layouts): ES=5, EF=10, LS=6, LF=11, TF=1.\n• Activity F (Medicine Reminders Engine): ES=17, EF=25, LS=18, LF=26, TF=1.\nA delay exceeding 1 working day in either UI design completion or reminder scheduler development will immediately create a parallel critical path.", "SCHEDULE RISK WARNING: NEAR-CRITICAL ACTIVITIES D AND F")

    add_h2("3.6 Probability and Management Reserve Evaluation")
    doc.add_paragraph("The PERT schedule model establishes an expected critical path duration of Te = 42.0 working days (approx. 8.4 working weeks) with a critical path variance of σ²_CP = 3.333 days² (standard deviation σ_CP = 1.83 working days). Under the standard PERT normal distribution approximation (Z = (Ts - Te) / σ_CP), the estimated probability of completing the critical path within the expected 42 working days (Ts = 42, Z = 0.00) is P ≈ 50.0%.")
    doc.add_paragraph("Planned Delivery Baseline and Schedule Reserve:\nTo account for real-world project execution uncertainties, the project adopts a 60-working-day planned delivery baseline (approx. 12 working weeks / 3 months), establishing an explicit 18-working-day management schedule reserve beyond the 42-day PERT expected duration.")
    add_callout("The 18-working-day reserve is designed as a practical managerial buffer rather than an absolute statistical guarantee. In practice, student availability variations and near-critical paths (specifically Activity D [UI Design, TF = 1.0 day] and Activity F [Medicine Engine, TF = 1.0 day]) introduce potential schedule shifts that theoretical normal distribution models cannot fully capture. The 18-day reserve absorbs defect resolution from usability trials, clinical feedback iterations, and semester academic obligations, ensuring final project delivery comfortably within the 60–80 working-day (12–16 week) semester timeframe.", "MANAGEMENT RESERVE CLARIFICATION")

    doc.add_page_break()

    # ==========================================
    # SECTION 4: RESOURCES AND BUDGET
    # ==========================================
    add_h1("4. Resource Requirements and Preliminary Budget")

    add_h2("4.1 Resource Requirements & Workload Distribution (630 Hours)")
    doc.add_paragraph("Implementation effort is modeled based on a baseline planning assumption of an average contribution of 15 hours per week per student across the 5 team members over the 8.4-working-week PERT duration (630 total student-hours). This estimate serves as an academic planning benchmark rather than a rigid quota, providing a traceable foundation for economic effort valuation and role responsibility allocation:")
    p_hrs = doc.add_paragraph()
    p_hrs.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_hrs = p_hrs.add_run("5 students × 15 hours/week × 8.4 working weeks = 630 student-hours")
    r_hrs.font.bold = True

    doc.add_paragraph("To prevent double-counting, the 630 student-hours are systematically distributed across the Work Breakdown Structure as follows:")
    dist_items = [
        "WBS 1.1 Project Planning & Requirements: 50 hours (PM & Customer Lead)",
        "WBS 1.2 System Design & Architecture: 60 hours (Tech Lead & Sustainability Lead)",
        "WBS 1.3 UI/UX Design & Prototyping: 65 hours (Tech Lead & Customer Lead)",
        "WBS 1.4 Core Module Development: 250 hours (Tech Lead with team assistance across 5 modules)",
        "WBS 1.5 System Integration & Connectivity: 75 hours (Tech Lead)",
        "WBS 1.6 Testing, QA & Usability Validation: 70 hours (Tech Lead, Customer Lead, Sustainability Lead)",
        "WBS 1.7 Project Evaluation & Cost Modeling: 30 hours (Finance Lead & Sustainability Lead)",
        "WBS 1.8 Documentation & Staging Finalisation: 30 hours (PM & Tech Lead)",
        "Total Distributed Effort: Exactly 630 hours."
    ]
    for d in dist_items:
        p = doc.add_paragraph(style='List Bullet')
        p.paragraph_format.space_after = Pt(2)
        p.add_run(d)

    add_h2("4.2 Technical Architecture: Approved Project Principles vs Proposed Candidate Technologies")
    doc.add_paragraph("To maintain engineering rigor and avoid premature implementation commitments prior to formal Milestone 3 architectural sign-off, the report strictly distinguishes approved project design principles from proposed candidate technologies:")
    doc.add_paragraph("• Formally Approved Architectural Principles: Responsive web application accessible across desktop, tablet, and mobile viewports; strict zero-diagnosis AI health information boundary with emergency redirection; relational data modeling ensuring data isolation between distinct family accounts; client-side dynamic internationalization (i18n) for real-time Bangla and English switching; role-based access control (RBAC) governing family profiles.")
    doc.add_paragraph("• Proposed Candidate Technologies (Subject to Milestone 3 Architecture Gate Approval): Relational database proposed using PostgreSQL (evaluated for ACID compliance, row-level security, and structured schema support); session management proposed using encrypted JSON Web Tokens (JWT) with HTTP-only cookies; password security proposed via bcrypt hashing (cost factor >= 10); staging deployment and environment isolation proposed using Docker containers on Linux VPS; frontend candidate using Next.js / React; backend service candidate using Node.js (Express/NestJS) or Python (FastAPI); task queue candidate using Redis / BullMQ; SMS delivery candidate via local Bangladesh aggregators (SSL Wireless / Greenweb).")

    add_h2("4.3 Preliminary Bottom-Up Delivery Budget in BDT (Option A)")
    doc.add_paragraph("In accordance with the CSE495 Project Guide, the implementation budget represents the one-off delivery expenditure to design, build, and test the proposed system. Volunteer student engineering effort is tracked and valued separately from out-of-pocket cash disbursements:")

    bgt_table = doc.add_table(rows=8, cols=7)
    bgt_headers = ["WBS", "Cost Item", "Traceable Estimation Basis", "Cash (BDT)", "Hours", "Effort Val. (BDT)", "Total Econ. (BDT)"]
    for i, h in enumerate(bgt_headers):
        bgt_table.cell(0, i).paragraphs[0].text = h
    bgt_data = [
        ("1.2, 1.5", "Cloud VPS & Domain", "6 mo VPS (~$18/mo = BDT 13,500) + .com.bd domain & SSL (BDT 2,000)", "15,500", "20", "5,000", "20,500"),
        ("1.4.2, 1.5.3", "AI API Tokens", "Pilot LLM token quota (~10M tokens) for bilingual prompt testing", "15,000", "40", "10,000", "25,000"),
        ("1.4.3, 1.5.4", "Bangladesh SMS Gateway", "Proposed SMS quota (5,000 SMS @ BDT 0.45/SMS) + setup fee", "4,500", "15", "3,750", "8,250"),
        ("1.2.4, 1.6.3", "Clinical Safety Review", "Estimated honorarium for 3 sessions with registered MBBS physicians", "15,000", "20", "5,000", "20,000"),
        ("1.6.4", "Usability Incentives", "Modest travel/snack stipend for 20 volunteer caregivers @ BDT 300", "6,000", "40", "10,000", "16,000"),
        ("1.1-1.8", "Student Engineering", "Core engineering, UI/UX, testing across 5 student roles (495 remaining hrs)", "—", "495", "123,750", "123,750"),
        ("1.7.3", "Contingency Reserve", "10% cash reserve on base expenses (10% of BDT 56,000) for price shifts", "5,600", "—", "—", "5,600")
    ]
    for r_idx, row in enumerate(bgt_data, start=1):
        for c_idx, val in enumerate(row):
            bgt_table.cell(r_idx, c_idx).paragraphs[0].text = val
    
    tot_row = bgt_table.add_row()
    tot_row.cells[0].paragraphs[0].text = "TOTAL"
    tot_row.cells[1].paragraphs[0].text = "Option A Delivery"
    tot_row.cells[2].paragraphs[0].text = "One-off implementation total"
    tot_row.cells[3].paragraphs[0].text = "BDT 61,600"
    tot_row.cells[4].paragraphs[0].text = "630 hrs"
    tot_row.cells[5].paragraphs[0].text = "BDT 157,500"
    tot_row.cells[6].paragraphs[0].text = "BDT 219,100"
    
    style_table(bgt_table, col_widths=[0.6, 1.4, 2.1, 0.8, 0.5, 0.9, 0.9], align_center_cols=[0, 3, 4, 5, 6])
    add_caption("Table 4.1: Corrected Bottom-Up Delivery Budget for Option A (BDT)")

    doc.add_paragraph("Budget Notes & Traceable Calculations:\n1. Base Cash Subtotal: BDT 15,500 + 15,000 + 4,500 + 15,000 + 6,000 = BDT 56,000.\n2. Contingency Reserve: Exactly 10% of BDT 56,000 = BDT 5,600 (corrected from BDT 5,900).\n3. Total Cash Outlay: BDT 56,000 + BDT 5,600 = BDT 61,600.\n4. Student Effort Valuation: 630 hours benchmarked at BDT 250/hour = BDT 157,500 (academic coursework, zero cash outlay).\n5. Total Economic Value: BDT 61,600 + BDT 157,500 = BDT 219,100.\n6. All figures are transparent planning estimates, not verified commercial quotations.")

    add_h2("4.4 Delivery Options Comparison (Option A vs Option B)")
    doc.add_paragraph("To satisfy CSE495 Rubric Criteria R2 and R5, two alternative project delivery strategies are evaluated:")

    comp_table = doc.add_table(rows=9, cols=3)
    comp_headers = ["Comparison Dimension", "Option A: Phased Implementation (Recommended MVP)", "Option B: Single Integrated Launch (Preliminary Estimate)"]
    for i, h in enumerate(comp_headers):
        comp_table.cell(0, i).paragraphs[0].text = h
    comp_data = [
        ("Delivery Scope", "Five approved core modules (AI Assistant, Medicine Reminders, Appointment Hub, Family Dashboard, Emergency Contacts).", "Full 12 Figma modules (including Medical Vault, Prescription OCR, Pharmacy Finder, Insurance Hub)."),
        ("Development Duration", "42 working days PERT / 60-day planned window (8.4 to 12 working weeks).", "Estimated 68 working days (approx. 13.6 working weeks) based on preliminary scope modeling."),
        ("Cash Outlay (BDT)", "BDT 61,600 (fully self-fundable by student team).", "BDT 164,450 (preliminary comparative estimate requiring external sponsorship)."),
        ("Internal Student Effort", "630 hours (valued at BDT 157,500).", "Estimated 1,050 hours (valued at BDT 262,500)."),
        ("Total Economic Value", "BDT 219,100.", "BDT 426,950."),
        ("Cash Savings with Option A", "Base baseline.", "Option A yields cash savings of BDT 102,850 (approx. 62.5% cash reduction)."),
        ("Clinical & Legal Risk", "Low: Focused validation of AI zero-diagnosis safety filters and reminder reliability.", "High: Extensive liability regarding unverified clinic data, doctor credentials, and OCR errors."),
        ("Coursework Feasibility", "High Feasibility: Perfectly aligned with the 60-working-day planned baseline and the 60–80 working-day semester window, preserving an 18-day schedule reserve for defect remediation and academic milestones.", "Elevated Schedule Risk: Although its estimated 68 working days falls within the 60–80 working-day semester window, it exceeds the 60-day planned delivery baseline and eliminates virtually all schedule reserve (leaving negligible buffer for defects or delays across 12 modules), creating severe exposure to coursework submission deadlines.")
    ]
    for r_idx, row in enumerate(comp_data, start=1):
        for c_idx, val in enumerate(row):
            comp_table.cell(r_idx, c_idx).paragraphs[0].text = val
    style_table(comp_table, col_widths=[1.5, 2.5, 2.5])
    add_caption("Table 4.2: Delivery Options Comparison Matrix (Option A vs Option B)")

    add_h2("4.5 Preferred Option Justification under Rubric R5")
    doc.add_paragraph("Option A (Phased Implementation) is selected as the justified sustainable choice because:\n1. Financial Sustainability: It reduces initial cash expenditure by 62.5% (saving BDT 102,850), keeping initial spending feasible under an academic budget.\n2. Clinical Safety & Governance: Focused validation on the AI Assistant and Medicine Reminder engine avoids the ethical and legal exposure of prescription digitization and unverified clinic listings.\n3. Schedule Feasibility: Option A achieves an expected PERT completion of 42 working days and fits comfortably within the 60-day planned baseline, preserving an 18-day schedule reserve. In contrast, Option B's 68-day estimate exceeds the 60-day planned baseline, exhausting the available schedule reserve and leaving the team vulnerable to semester cutoff deadlines.")

    doc.add_page_break()

    # ==========================================
    # SECTION 5: RISK MANAGEMENT AND PROJECT CONTROL
    # ==========================================
    add_h1("5. Risk Management and Project Control")

    add_h2("5.1 Prioritized Risk Register with Assigned Role Owners")
    doc.add_paragraph("Project risks were identified across technical, clinical, operational, financial, and schedule dimensions. Risks are scored using Probability (P, 1–5) and Impact (I, 1–5) to determine Severity (P × I):")

    risk_table = doc.add_table(rows=7, cols=7)
    risk_headers = ["ID", "Risk Description", "Category", "P", "I", "Sev", "Owner & Mitigation Strategy"]
    for i, h in enumerate(risk_headers):
        risk_table.cell(0, i).paragraphs[0].text = h
    risk_data = [
        ("R-01", "AI Medical Misinformation: AI generates inaccurate, misleading, or harmful advice in Bangla.", "Clinical", "2", "5", "10", "Sustainability Lead: Enforce prompt constraints prohibiting diagnosis; regex interceptor for acute symptoms with instant redirect to 999/16263; clinical review of sample outputs by MBBS doctors."),
        ("R-02", "Reminder Notification Throttling: Mobile OS battery savers terminate background push alerts.", "Technical", "4", "4", "16", "Technical Lead: Hybrid architecture pairing in-app push notifications with proposed SMS fallback subject to feasibility; provide clear onboarding guide for whitelisting notifications."),
        ("R-03", "Caregiver Data Privacy Breach: Unauthorized viewing of sensitive family medical records or profiles.", "Security", "2", "4", "8", "Technical Lead: Server-side Role-Based Access Control (RBAC); encrypted JWT sessions; row-level tenant security in PostgreSQL; secure password hashing with bcrypt."),
        ("R-04", "Stakeholder Survey Shortfall: Failure to collect N >= 50 valid survey responses before M3.", "Operational", "3", "3", "9", "Customer Lead: Multi-channel survey deployment (university networks, community clinics, social media); active screening log with clear inclusion/exclusion criteria to guarantee N >= 50."),
        ("R-05", "Critical Path Schedule Slippage: Delays in AI development (Act G) or integration (Act J).", "Schedule", "3", "4", "12", "Project Manager: Weekly burndown tracking; rely on 18-day schedule reserve within the 60-day planned window; activate scope-shedding protocol to simplify appointment booking if integration slips."),
        ("R-06", "Third-Party API Cost Surge: Excessive LLM token consumption or SMS usage exhausts budget.", "Financial", "2", "3", "6", "Finance Lead: Enforce proposed monthly billing caps ($15/mo on LLM API); user rate limiting per IP and phone number; maintain 10% contingency reserve (BDT 5,600).")
    ]
    for r_idx, row in enumerate(risk_data, start=1):
        for c_idx, val in enumerate(row):
            risk_table.cell(r_idx, c_idx).paragraphs[0].text = val
    style_table(risk_table, col_widths=[0.4, 2.0, 0.7, 0.3, 0.3, 0.4, 2.4], align_center_cols=[0, 2, 3, 4, 5])
    add_caption("Table 5.1: Prioritized Project Risk Register and Mitigation Plans")

    add_h2("5.2 National Emergency Hotlines vs Information Helplines")
    doc.add_paragraph("In accordance with official Directorate General of Health Services (DGHS) classifications, the platform strictly distinguishes emergency response hotlines from government information helplines:")
    doc.add_paragraph("• 999: National Emergency Service — Operational 24/7 for acute police, fire, and ambulance emergencies.\n• 16263: Shastho Batayon — Official National Health Call Centre under DGHS, providing round-the-clock doctor advice and ambulance information.\n• 333: National Government Information & Services Helpline — Dedicated to citizen information regarding public services, social safety nets, and administrative queries. Labelled as an information helpline, NOT an acute medical emergency hotline.")

    add_h2("5.3 Project Control Cadence and Progress Monitoring")
    doc.add_paragraph("1. Progress Monitoring Cadence:\n• Weekly Sprint Review: Held every Monday evening to assess task completion against the WBS and update the shared tracker.\n• Weekly Work Tracker: A centralized shared spreadsheet logging: Work Package ID, Assigned Owner, Target Date, Actual Hours Spent, Verifiable Output Link, and Peer Reviewer.")
    doc.add_paragraph("2. Team Communication Protocols:\n• Daily Standup / Discord Channel: Used for rapid blockers, API updates, and technical clarification.\n• GitHub Repository: Single source of truth for technical documentation and planning artifacts; all documentation changes require one peer review approval.")

    add_h2("5.4 Scope Change Control Procedure")
    doc.add_paragraph("To prevent feature creep, any proposed modification to the approved scope must follow a formal 4-step procedure:\nStep 1: Change Request (CR) Submission — Team member documents the proposed change, rationale, and affected modules.\nStep 2: Technical Feasibility Assessment — Technical Lead evaluates architectural impact, implementation effort, and technical debt.\nStep 3: Schedule & Budget Impact Assessment — Project Manager and Finance Lead evaluate impact on critical path float and cash budget.\nStep 4: Team Approval & Baseline Update — Formal unanimous agreement required before updating the project baseline.")

    doc.add_page_break()

    # ==========================================
    # SECTION 6: TEAM CHARTER AND CONTRIBUTION
    # ==========================================
    add_h1("6. Team Charter and Contribution Tracking")

    add_h2("6.1 Team Charter Overview and Governance Protocols")
    doc.add_paragraph("Team 4 operates under an agreed Team Charter:\n• Decision-Making: Technical choices are led by the Technical Lead; scope, schedule, and process decisions are managed by the Project Manager. Disagreements are resolved through discussion and consensus, or by majority vote if necessary.\n• Participation & Conduct: All five members attend mandatory weekly coordination sessions. Notice of absence must be given at least 24 hours in advance with valid academic justification.\n• Review Standards: Every deliverable must be reviewed and approved by a designated peer before final inclusion.")

    add_h2("6.2 Team Roles and Distribution of Lead Responsibilities")
    doc.add_paragraph("The five team members contribute according to their specialized functional roles:")

    role_table = doc.add_table(rows=6, cols=3)
    role_headers = ["Team Member", "Assigned Role", "Primary Focus & Lead Responsibilities"]
    for i, h in enumerate(role_headers):
        role_table.cell(0, i).paragraphs[0].text = h
    role_data = [
        ("Miftahul Islam Tashfin", "Project Manager", "Scope baseline, WBS decomposition, schedule development, PERT critical path calculation, progress tracking, meeting minutes, and project control (Part E Lead)."),
        ("Nipu Basher", "Technical Lead", "Figma UI/UX architecture analysis, technical stack specification, activity duration estimates, module engineering, and testing (Part C Lead, Part E Contributor)."),
        ("Abu Bokor Siddik", "Customer & Stakeholder Lead", "Stakeholder research design (N >= 50 survey), user requirements identification, user persona definitions, and usability acceptance criteria (Part B Lead, Part E Contributor)."),
        ("Redwan Ahmed", "Finance Lead", "Delivery budget formulation, BDT cost estimation, delivery options comparison, and financial assumption modeling (Part D Lead, Part E Contributor)."),
        ("Sadia Islam Dia", "Sustainability Lead", "Clinical safety governance, AI response guardrails, ethical considerations, legal/IP compliance, and risk register management (Part F & G Lead, Part E Contributor).")
    ]
    for r_idx, row in enumerate(role_data, start=1):
        for c_idx, val in enumerate(row):
            role_table.cell(r_idx, c_idx).paragraphs[0].text = val
    style_table(role_table, col_widths=[1.6, 1.6, 3.3])
    add_caption("Table 6.1: Functional Role Distribution")

    add_h2("6.3 Provisional Contribution Tracker (M1 to M2 Review)")
    doc.add_paragraph("The following contribution log records provisional work completed by each team member from project initiation (Lecture 1) through Milestone 2 (Lecture 9), subject to final verification against shared team records:")

    trac_table = doc.add_table(rows=6, cols=6)
    trac_headers = ["Member Name", "Role", "Completed M1-M2 Coursework Tasks", "Prov. Hours", "Verifiable Deliverable Link", "Reviewer"]
    for i, h in enumerate(trac_headers):
        trac_table.cell(0, i).paragraphs[0].text = h
    trac_data = [
        ("Miftahul Islam Tashfin", "Project Manager", "Defined scope baseline; structured 3-level WBS; formulated PERT schedule logic, forward/backward pass, and critical path; coordinated team meetings.", "32 hrs (prov.)", "Part E Sections 1.1-1.6, 2.1-2.4, 3.1-3.6, and meeting minutes.", "Nipu Basher"),
        ("Nipu Basher", "Technical Lead", "Conducted Figma architecture analysis; defined tech stack options, DB schema, and component structure; estimated PERT durations; designed AON network diagram.", "34 hrs (prov.)", "WBS technical packages (1.2, 1.4, 1.5), network diagram, and stack spec.", "Redwan Ahmed"),
        ("Abu Bokor Siddik", "Customer Lead", "Designed bilingual survey questionnaire; conducted pilot testing with caregivers; formulated usability acceptance criteria and user journey maps.", "30 hrs (prov.)", "WBS 1.1.2, acceptance criteria verification methods, and survey draft.", "Sadia Islam Dia"),
        ("Redwan Ahmed", "Finance Lead", "Formulated bottom-up delivery budget in BDT from WBS; gathered traceable pricing for VPS, SMS, and AI tokens; modeled delivery options comparison.", "28 hrs (prov.)", "Part E Sections 4.3-4.5, budget table, and cost comparison matrix.", "M. I. Tashfin"),
        ("Sadia Islam Dia", "Sustainability Lead", "Researched Bangladesh healthcare legal boundaries; formulated zero-diagnosis AI safety guardrails; constructed Risk Register; audited privacy controls.", "28 hrs (prov.)", "WBS 1.2.4, Risk Register (5.1), and ethical safeguard specification.", "Abu Bokor Siddik")
    ]
    for r_idx, row in enumerate(trac_data, start=1):
        for c_idx, val in enumerate(row):
            trac_table.cell(r_idx, c_idx).paragraphs[0].text = val
    style_table(trac_table, col_widths=[1.2, 0.9, 1.9, 0.5, 1.3, 0.7], align_center_cols=[3, 5])
    add_caption("Table 6.2: Provisional Coursework Contribution Log (M1 to M2)")

    add_h2("6.4 Peer Review Readiness")
    doc.add_paragraph("Following the M2 Progress Review I presentation, all five team members will independently submit confidential peer review ratings within 24 hours via the department portal, evaluating task fulfillment, reliability, coordination, and inclusive conduct as a planned future milestone activity.")

    doc.add_page_break()

    # ==========================================
    # SECTION 7: TRACEABILITY MATRIX & REFERENCES
    # ==========================================
    add_h1("7. WBS-to-Schedule-to-Budget Traceability Matrix")
    doc.add_paragraph("To satisfy CSE495 Rubric Criteria R1 and R2, the table below provides a full cross-reconciliation of lowest-level WBS work packages with schedule activities, financial allocations, and assigned roles:")

    mat_table = doc.add_table(rows=16, cols=6)
    mat_headers = ["WBS ID", "Work Package Name", "Responsible Role", "Activity", "te", "Budget Allocation"]
    for i, h in enumerate(mat_headers):
        mat_table.cell(0, i).paragraphs[0].text = h
    mat_data = [
        ("1.1", "Project Planning & Requirements", "PM / Customer Lead", "Activity A", "5 days", "Volunteer Effort"),
        ("1.2", "System Design & Architecture", "Technical Lead", "Activity B, C", "6d, 4d", "BDT 15,000 (Clinical Review in 1.2.4)"),
        ("1.3", "UI/UX Design & Layouts", "Technical Lead / Customer", "Activity D", "5 days", "Volunteer Effort"),
        ("1.4.1", "Auth & User Profiles", "Technical Lead", "Activity E", "6 days", "Volunteer Effort"),
        ("1.4.2", "AI Health Assistant Module", "Technical Lead", "Activity G", "9 days", "BDT 15,000 (LLM API Tokens)"),
        ("1.4.3", "Medicine Reminders Engine", "Technical Lead", "Activity F", "8 days", "BDT 4,500 (Local SMS Gateway)"),
        ("1.4.4", "Doctor Appointment Hub", "Technical Lead", "Activity H", "6 days", "Volunteer Effort"),
        ("1.4.5", "Family Healthcare Dashboard", "Technical Lead", "Activity E", "(incl.)", "Volunteer Effort"),
        ("1.4.6", "Emergency Contacts Module", "Technical Lead", "Activity I", "3 days", "Volunteer Effort"),
        ("1.5", "System Integration", "Technical Lead", "Activity J", "7 days", "BDT 15,500 (Cloud Hosting)"),
        ("1.6", "Testing & Validation", "Tech / Customer / Sustain", "Activity K, L", "4d, 6d", "BDT 6,000 (Usability Trials in 1.6.4)"),
        ("1.7.1, 1.7.2", "Feasibility & Delivery Options Comparison", "PM / Finance Lead", "Activity M", "3 days", "BDT 5,600 (10% Contingency Reserve) + Volunteer (15 hrs)"),
        ("1.7.3", "Risk Assessment & Prioritization", "PM & Sustainability Lead", "Activity K & M", "(incl.)", "Volunteer Effort (Activity K audit + Activity M register sign-off)"),
        ("1.7.4", "Social, Ethical & Sustainability Evaluation", "Sustainability Lead", "Activity K", "(incl. in 4d)", "Volunteer Effort (15 hrs in WBS 1.7)"),
        ("1.8", "Project Finalisation", "PM / Technical Lead", "Activity M", "(incl.)", "Volunteer Effort (30 hrs)")
    ]
    for r_idx, row in enumerate(mat_data, start=1):
        for c_idx, val in enumerate(row):
            mat_table.cell(r_idx, c_idx).paragraphs[0].text = val
    style_table(mat_table, col_widths=[0.6, 2.2, 1.4, 0.8, 0.5, 1.0], align_center_cols=[0, 3, 4])
    add_caption("Table 7.1: WBS-to-Schedule-to-Budget Traceability Matrix")

    add_h2("References, Statutory Guidelines and Source Assumptions")
    doc.add_paragraph("1. BAETE Bangladesh Accreditation Criteria ACC-MAN-02 Version 3.0, Section 5.2 and Tables 6.1–6.3 (Complex Engineering Problems WP1, WP2, WP6, WP7).\n2. CSE495 Project Guide: IT Project Management and Entrepreneurship, East West University, Department of Computer Science and Engineering, Course Instructor: Dr. Shamim H Ripon.\n3. Bangladesh Medical and Dental Council (BMDC) Act (Act No. LXI of 2010) and Code of Medical Ethics regarding digital health guidance and medical practice boundaries.\n4. Cyber Security Act (CSA) 2026, including amendments, Legislative and Parliamentary Affairs Division, Ministry of Law, Justice and Parliamentary Affairs / Information and Communication Technology Division, Government of Bangladesh.\n5. Personal Data Protection Act (PDPA) 2026, Information and Communication Technology Division, Ministry of Posts, Telecommunications and Information Technology, Government of Bangladesh.\n6. Directorate General of Health Services (DGHS) National Telemedicine Guidelines, Ministry of Health and Family Welfare, Government of Bangladesh.\n7. Bangladesh Telecommunication Regulatory Commission (BTRC) Guidelines on Application-to-Person (A2P) Local SMS Aggregators and Gateway Pricing.\n8. DigitalOcean and Amazon Web Services (AWS) Lightsail Cloud Compute and PostgreSQL Managed Service Pricing Benchmarks (2026).\n9. Google Gemini API and OpenAI Developer Platform Token Economics and Per-Million-Token Cost Benchmarks (2026).\n10. Brooke, J. (1996). SUS: A 'quick and dirty' usability scale. Usability Evaluation in Industry, Taylor & Francis.\n\nStatutory Notice: The project does not claim certified regulatory compliance; applicable data protection, cybersecurity, and healthcare requirements will be actively considered during system design and evaluation.")

    try:
        doc.save(filename)
        print(f"Successfully generated DOCX: {filename}")
    except PermissionError as pe:
        alt_filename = "CSE495_M2_Project_Plan_ShusthoShathi_AI_Updated.docx"
        print(f"Notice: '{filename}' is currently open in Microsoft Word or locked ({pe}).")
        print(f"Saving to '{alt_filename}' instead...")
        doc.save(alt_filename)
        print(f"Successfully generated DOCX: {alt_filename}")

if __name__ == '__main__':
    build_docx()
