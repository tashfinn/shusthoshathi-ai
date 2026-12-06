import os
import pymupdf

def build_pdf(output_pdf="CSE495_M2_Project_Plan_ShusthoShathi_AI.pdf"):
    html_content = """<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
@page {
    size: letter;
    margin: 0.8in 0.8in 0.8in 0.8in;
}
body {
    font-family: Helvetica, Arial, sans-serif;
    font-size: 10pt;
    line-height: 1.35;
    color: #2D3748;
}
.cover-page {
    text-align: center;
    padding-top: 40px;
}
.cover-univ {
    font-size: 16pt;
    font-weight: bold;
    color: #1A365D;
    margin-bottom: 4px;
}
.cover-dept {
    font-size: 10.5pt;
    color: #718096;
    margin-bottom: 24px;
    line-height: 1.4;
}
.cover-divider {
    width: 60%;
    margin: 0 auto 24px auto;
    border-top: 2px solid #2B6CB0;
}
.cover-milestone {
    font-size: 12pt;
    font-weight: bold;
    color: #2B6CB0;
    margin-bottom: 8px;
}
.cover-title {
    font-size: 20pt;
    font-weight: bold;
    color: #1A365D;
    margin-bottom: 6px;
    line-height: 1.25;
}
.cover-subtitle {
    font-size: 13pt;
    font-style: italic;
    color: #718096;
    margin-bottom: 28px;
}
.cover-meta {
    margin-top: 35px;
    font-size: 10pt;
    color: #2D3748;
}
h1 {
    font-size: 15pt;
    font-weight: bold;
    color: #1A365D;
    border-bottom: 1.5px solid #1A365D;
    padding-bottom: 4px;
    margin-top: 22px;
    margin-bottom: 10px;
    page-break-after: avoid;
}
h2 {
    font-size: 12pt;
    font-weight: bold;
    color: #2B6CB0;
    margin-top: 16px;
    margin-bottom: 6px;
    page-break-after: avoid;
}
h3 {
    font-size: 10.5pt;
    font-weight: bold;
    color: #2D3748;
    margin-top: 12px;
    margin-bottom: 4px;
    page-break-after: avoid;
}
p {
    margin-top: 0;
    margin-bottom: 7px;
}
ul {
    margin-top: 0;
    margin-bottom: 8px;
    padding-left: 20px;
}
li {
    margin-bottom: 3px;
}
table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 8px;
    margin-bottom: 12px;
    font-size: 8.5pt;
    page-break-inside: avoid;
}
th, td {
    border: 1px solid #CBD5E0;
    padding: 5px 6px;
    text-align: left;
    vertical-align: top;
}
th {
    background-color: #1A365D;
    color: #FFFFFF;
    font-weight: bold;
    font-size: 8.5pt;
}
tr:nth-child(even) td {
    background-color: #F7FAFC;
}
.center {
    text-align: center;
}
.caption {
    font-size: 8.5pt;
    font-style: italic;
    color: #718096;
    text-align: center;
    margin-top: -6px;
    margin-bottom: 12px;
}
.callout {
    background-color: #EDF2F7;
    border-left: 4px solid #1A365D;
    padding: 8px 12px;
    margin: 10px 0;
    font-size: 9pt;
}
.callout-title {
    font-weight: bold;
    color: #1A365D;
}
.callout-warn {
    background-color: #FFF5F5;
    border-left: 4px solid #C53030;
    padding: 8px 12px;
    margin: 10px 0;
    font-size: 9pt;
}
.callout-warn-title {
    font-weight: bold;
    color: #C53030;
}
.math-box {
    text-align: center;
    font-family: "Courier New", monospace;
    font-weight: bold;
    font-size: 10pt;
    color: #1A365D;
    background-color: #F7FAFC;
    border: 1px dashed #CBD5E0;
    padding: 6px;
    margin: 8px 0;
}
.page-break {
    page-break-after: always;
}
.img-container {
    text-align: center;
    margin: 10px 0 6px 0;
}
.img-container img {
    width: 500px;
    max-width: 100%;
    height: auto;
    display: block;
    margin: 0 auto;
}
</style>
</head>
<body>

<!-- COVER PAGE -->
<div class="cover-page">
    <div class="cover-univ">EAST WEST UNIVERSITY</div>
    <div class="cover-dept">
        DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING<br>
        CSE495: IT Project Management and Entrepreneurship<br>
        Section 01 — Fall 2026
    </div>
    <div class="cover-divider"></div>
    <div class="cover-milestone">MILESTONE 2 (M2) — PROJECT PROGRESS REVIEW I</div>
    <div class="cover-title">ShusthoShathi AI: A Smart Family Healthcare Assistance Platform</div>
    <div class="cover-subtitle">Part E: Project Plan (First Evaluated Draft)</div>

    <table>
        <thead>
            <tr>
                <th>Student Name</th>
                <th class="center">Student ID</th>
                <th>Designated Role</th>
                <th>Report Responsibility</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><b>Miftahul Islam Tashfin</b></td>
                <td class="center">2022-3-60-034</td>
                <td>Project Manager (PM)</td>
                <td>Part E Lead (Scope, WBS, Schedule, Control)</td>
            </tr>
            <tr>
                <td><b>Nipu Basher</b></td>
                <td class="center">2022-3-60-265</td>
                <td>Technical Lead</td>
                <td>Part C Lead & Part E Contributor (Tech & PERT)</td>
            </tr>
            <tr>
                <td><b>Abu Bokor Siddik</b></td>
                <td class="center">2022-3-60-044</td>
                <td>Customer & Stakeholder Lead</td>
                <td>Part B Lead & Part E Contributor (User Reqs)</td>
            </tr>
            <tr>
                <td><b>Redwan Ahmed</b></td>
                <td class="center">2022-3-60-155</td>
                <td>Finance Lead</td>
                <td>Part D Lead & Part E Contributor (Budget BDT)</td>
            </tr>
            <tr>
                <td><b>Sadia Islam Dia</b></td>
                <td class="center">2022-3-60-062</td>
                <td>Sustainability Lead</td>
                <td>Part F & G Lead & Part E Contributor (Risks & Ethics)</td>
            </tr>
        </tbody>
    </table>
    <div class="caption">Table CP.1: Team 4 Identification and Role Allocations</div>

    <div class="cover-meta">
        <p><b>Course Instructor:</b> Dr. Shamim H Ripon, Professor</p>
        <p><b>Date of Submission / Review:</b> 11 November 2026</p>
    </div>
</div>

<div class="page-break"></div>

<!-- TABLE OF CONTENTS -->
<h1>Table of Contents</h1>
<p>This document represents the formal first draft of Part E — Project Plan for Milestone 2 (M2) Progress Review I, prepared in accordance with the CSE495 Project Guide.</p>

<table>
    <thead>
        <tr>
            <th>Report Section / Subsection</th>
            <th class="center" style="width: 25%;">Document Reference</th>
        </tr>
    </thead>
    <tbody>
        <tr><td><b>1. Scope and Acceptance Criteria</b></td><td class="center">Section 1</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;1.1 Project Objective</td><td class="center">Subsection 1.1</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;1.2 Project Scope (Five Approved Core Modules)</td><td class="center">Subsection 1.2</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;1.3 Features Outside the Initial Implementation Scope</td><td class="center">Subsection 1.3</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;1.4 Measurable Acceptance Criteria & Verification Matrix</td><td class="center">Subsection 1.4</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;1.5 Assumptions, Constraints and Security Design</td><td class="center">Subsection 1.5</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;1.6 Expected Project Outcomes</td><td class="center">Subsection 1.6</td></tr>
        <tr><td><b>2. Work Breakdown Structure (WBS)</b></td><td class="center">Section 2</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;2.1 WBS Overview and Decomposition Strategy</td><td class="center">Subsection 2.1</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;2.2 Complete 3-Level WBS Structure (Packages 1.1 to 1.8)</td><td class="center">Subsection 2.2</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;2.3 Work Package Deliverables</td><td class="center">Subsection 2.3</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;2.4 WBS Responsibility Distribution Across Roles</td><td class="center">Subsection 2.4</td></tr>
        <tr><td><b>3. Project Schedule, PERT and Critical Path</b></td><td class="center">Section 3</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;3.1 Schedule Overview, Timeline Context and PERT Methodology</td><td class="center">Subsection 3.1</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;3.2 Implementation Activity List, Dependencies and PERT Estimates</td><td class="center">Subsection 3.2</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;3.3 Activity-on-Node (AON) Network Diagram</td><td class="center">Subsection 3.3</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;3.4 Forward and Backward Pass Table (Schedule Logic)</td><td class="center">Subsection 3.4</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;3.5 Critical Path, Float and Near-Critical Path Analysis</td><td class="center">Subsection 3.5</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;3.6 Probability and Management Reserve Evaluation</td><td class="center">Subsection 3.6</td></tr>
        <tr><td><b>4. Resource Requirements and Preliminary Budget</b></td><td class="center">Section 4</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;4.1 Resource Requirements & Workload Distribution (630 Hours)</td><td class="center">Subsection 4.1</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;4.2 Technical Architecture: Approved Principles vs Proposed Technologies</td><td class="center">Subsection 4.2</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;4.3 Preliminary Bottom-Up Delivery Budget in BDT (Option A)</td><td class="center">Subsection 4.3</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;4.4 Delivery Options Comparison (Option A vs Option B)</td><td class="center">Subsection 4.4</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;4.5 Preferred Option Justification under Rubric R5</td><td class="center">Subsection 4.5</td></tr>
        <tr><td><b>5. Risk Management and Project Control</b></td><td class="center">Section 5</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;5.1 Prioritized Risk Register with Assigned Role Owners</td><td class="center">Subsection 5.1</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;5.2 National Emergency Hotlines vs Information Helplines</td><td class="center">Subsection 5.2</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;5.3 Project Control Cadence and Progress Monitoring</td><td class="center">Subsection 5.3</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;5.4 Scope Change Control Procedure</td><td class="center">Subsection 5.4</td></tr>
        <tr><td><b>6. Team Charter and Contribution Tracking</b></td><td class="center">Section 6</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;6.1 Team Charter Overview and Governance Protocols</td><td class="center">Subsection 6.1</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;6.2 Team Roles and Distribution of Lead Responsibilities</td><td class="center">Subsection 6.2</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;6.3 Provisional Contribution Tracker (M1 to M2 Review)</td><td class="center">Subsection 6.3</td></tr>
        <tr><td>&nbsp;&nbsp;&nbsp;&nbsp;6.4 Peer Review Readiness</td><td class="center">Subsection 6.4</td></tr>
        <tr><td><b>7. WBS-to-Schedule-to-Budget Traceability Matrix</b></td><td class="center">Section 7</td></tr>
        <tr><td><b>References, Statutory Guidelines and Source Assumptions</b></td><td class="center">End of Report</td></tr>
    </tbody>
</table>
<div class="caption">Table TOC.1: Document Outline and Section Reference Map</div>

<div class="page-break"></div>

<!-- SECTION 1 -->
<h1>1. Scope and Acceptance Criteria</h1>

<h2>1.1 Project Objective</h2>
<p>The objective of ShusthoShathi AI is to plan, design, and develop a bilingual (Bangla and English), responsive web-based family healthcare assistance platform for adult individuals and multi-generational family caregivers in Bangladesh.</p>
<p>The platform will help users organise their family healthcare activities through an AI-powered health information assistant, medicine management and reminders, doctor appointment management, family healthcare profiles, and emergency contact information.</p>
<p>The system is strictly designed to provide general health information and healthcare organisation support. It will not replace professional medical advice, clinical diagnosis, or active medical treatment.</p>

<h2>1.2 Project Scope (Five Approved Core Modules)</h2>
<p>In strict accordance with our approved M1 Project Proposal and the CSE495 Project Guide, the initial implementation scope focuses exclusively on five approved core modules:</p>

<table>
    <thead>
        <tr>
            <th class="center" style="width: 8%;">No.</th>
            <th style="width: 32%;">Core Module</th>
            <th>Main Deliverables and Functional Scope</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td class="center"><b>1</b></td>
            <td><b>AI Health Assistant</b></td>
            <td>Bilingual conversational assistant providing general health information with strict clinical safety restrictions, prompt disclaimers, and emergency redirection.</td>
        </tr>
        <tr>
            <td class="center"><b>2</b></td>
            <td><b>Medicine Management and Reminders</b></td>
            <td>Medicine schedule records, dosage timings, meal relationships, reminder configuration, and adherence logging. Dosage details are entered manually by adult users/caregivers strictly based on their existing doctor prescriptions; the platform strictly organises user-defined schedules and does not recommend, modify, or prescribe medicines or dosages.</td>
        </tr>
        <tr>
            <td class="center"><b>3</b></td>
            <td><b>Doctor Appointment Hub</b></td>
            <td>Doctor directory, chamber timing details, appointment booking request creation, and appointment status tracking using sample/mock chamber data for the prototype.</td>
        </tr>
        <tr>
            <td class="center"><b>4</b></td>
            <td><b>Family Healthcare Dashboard</b></td>
            <td>Multi-member family profiles (self, parents, children) and a centralised view of family healthcare schedules and daily adherence progress.</td>
        </tr>
        <tr>
            <td class="center"><b>5</b></td>
            <td><b>Emergency Contacts</b></td>
            <td>Pre-configured official health hotlines (National 999, Shastho Batayon 16263) and user-saved personal emergency contacts accessible in one tap.</td>
        </tr>
    </tbody>
</table>
<div class="caption">Table 1.1: Approved Core Modules and Deliverables</div>

<p><b>Supporting Technical Deliverables:</b></p>
<ul>
    <li>Responsive web application interface optimized for mobile, tablet, and desktop viewports.</li>
    <li>Bangla and English bilingual language support with dynamic UI localization.</li>
    <li>Secure user authentication and role-based access control (RBAC) for family profiles.</li>
    <li>Database and backend services for schedule persistence and notification dispatch.</li>
    <li>Integration of the five core modules into a unified, tested web application prototype.</li>
    <li>Complete technical documentation, user guidance, and deployment staging plan.</li>
</ul>

<h2>1.3 Features Outside the Initial Implementation Scope</h2>
<p>The Figma UI/UX design includes additional exploration modules created to visualize a comprehensive long-term healthcare ecosystem. In accordance with the CSE495 Project Guide, the Figma design serves as an architectural and visual reference; it is not proof of completed implementation, nor must every visual screen be included in the initial prototype.</p>
<p>The following extended features are explicitly excluded from the initial implementation scope:</p>
<ul>
    <li>Medical records and health history document vault (PDF/image storage).</li>
    <li>Prescription archive, digitization, and automated OCR processing.</li>
    <li>Digital health card QR code generation and public emergency tokenization.</li>
    <li>Hospital and clinic finder directory with live ICU bed indicators.</li>
    <li>Pharmacy finder directory and 24/7 medicine delivery tracking.</li>
    <li>Health insurance policy comparison hub and claim filing guides.</li>
    <li>Telemedicine video consultations and real-time WebRTC calling.</li>
    <li>Online medicine purchasing, e-commerce checkout, and payment gateway integration (bKash/Nagad).</li>
</ul>

<p>The project also enforces strict clinical and operational boundaries:</p>
<ul>
    <li>No medical diagnosis or personalised clinical treatment recommendations.</li>
    <li>No writing, altering, or validating medical prescriptions.</li>
    <li>No replacing doctors, registered pharmacists, or certified healthcare professionals.</li>
    <li>No direct integration with proprietary hospital Electronic Health Record (EHR) databases (mock/sample chamber data used instead).</li>
    <li>No hosting or dispatching of physical ambulance services.</li>
</ul>

<div class="callout">
    <span class="callout-title">[SCOPE BOUNDARY ENFORCEMENT]</span> These explicit exclusions prevent regulatory violations under Bangladesh healthcare practice standards (BMDC Act 2010) and protect the team from scope creep, keeping initial implementation achievable within semester resources.
</div>

<h2>1.4 Measurable Acceptance Criteria & Verification Matrix</h2>
<p>To satisfy CSE495 requirements, each deliverable is governed by realistic, testable acceptance criteria and verifiable testing methods:</p>

<table>
    <thead>
        <tr>
            <th style="width: 25%;">Deliverable</th>
            <th>Measurable Acceptance Criteria</th>
            <th style="width: 35%;">Verification Method</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><b>Responsive Web Application</b></td>
            <td>Application functions without horizontal overflow across screen widths from 360px (mobile) to 1920px (desktop); proposed target Lighthouse accessibility score &ge; 90.</td>
            <td>Multi-device browser testing (Chrome, Safari, Firefox, Edge) and Chrome DevTools automated accessibility audit.</td>
        </tr>
        <tr>
            <td><b>AI Health Assistant</b></td>
            <td>Responses adhere to defined informational safety policy; no diagnostic or personalised treatment claims in defined test cases; red-flag emergency symptoms (e.g. chest pain) trigger emergency hotline redirect.</td>
            <td>Functional test suite using 30 defined general health queries and 20 high-risk symptom test cases audited against clinical guidelines.</td>
        </tr>
        <tr>
            <td><b>Medicine Management & Reminders</b></td>
            <td>Users can add, edit, and delete medicine schedules (dosage details entered manually by users strictly based on their existing doctor prescriptions, with zero platform dosage recommendations); reminder events are accurately generated at configured times in standard browser environments (subject to OS background restrictions); dispatch responses logged.</td>
            <td>Functional schedule testing, automated cron benchmark logging, and mock/gateway dispatch log verification.</td>
        </tr>
        <tr>
            <td><b>Doctor Appointment Hub</b></td>
            <td>Users can view sample/mock doctor profiles, filter by specialty, request appointment slots, and view status transitions (Requested &rarr; Confirmed &rarr; Completed).</td>
            <td>End-to-end workflow execution across user booking view and mock administrative confirmation interface.</td>
        </tr>
        <tr>
            <td><b>Family Healthcare Dashboard</b></td>
            <td>Caregivers can switch active profiles without full page reload; daily adherence progress bar calculates accurately based on logged doses; zero cross-family profile contamination.</td>
            <td>Multi-profile functional testing, unit tests for adherence calculation, and database data-isolation audit.</td>
        </tr>
        <tr>
            <td><b>Emergency Contacts</b></td>
            <td>Pre-configured official hotlines (999, 16263) and user-saved personal contacts render properly; cached contact data is viewable offline; phone dialer executes subject to device/carrier network capability.</td>
            <td>Offline network simulation in Chrome DevTools and protocol verification on physical mobile devices.</td>
        </tr>
        <tr>
            <td><b>Bilingual Interface</b></td>
            <td>Core navigation, module labels, and informational strings dynamically switch between Bangla and English based on user selection without layout breaking.</td>
            <td>Automated i18n key-coverage test suite and manual linguistic validation of Bangla and English views.</td>
        </tr>
        <tr>
            <td><b>Authentication & Access Control</b></td>
            <td>Users can securely register, log in, and log out; protected health information is accessible only to authenticated family account holders.</td>
            <td>Authentication workflow testing, session expiration tests, and boundary tests for unauthorized route access.</td>
        </tr>
    </tbody>
</table>
<div class="caption">Table 1.2: Measurable Acceptance Criteria and Verification Methods</div>

<h2>1.5 Assumptions, Constraints and Security Design</h2>
<p><b>Planning Assumptions:</b></p>
<ul>
    <li>The system will be deployed as a responsive web application; Progressive Web App (PWA) offline caching is a proposed technical option subject to evaluation.</li>
    <li>The five core modules will receive strict implementation priority; secondary Figma features will be considered only in Phase 2.</li>
    <li>Availability of third-party AI LLM APIs (Gemini / OpenAI) and local Bangladesh SMS aggregators (SSL Wireless / Greenweb) during development.</li>
    <li>AI responses will remain strictly general and informational, governed by prompt engineering constraints and heuristic filters.</li>
    <li>The planned contribution of 15 hours per week per student across the 5 team members (yielding 630 total student-hours over 8.4 working weeks) is an initial baseline planning assumption for effort valuation and schedule modeling. Actual student availability may vary across university exam periods and milestone deadlines, and will be monitored weekly.</li>
</ul>

<p><b>Project Constraints:</b></p>
<ul>
    <li>Time constraint: Academic semester review timeline requires a validated prototype within the planned 60-working-day delivery window.</li>
    <li>Financial constraint: Budget is limited to self-funded student capital, demanding cost minimization in hosting and API consumption.</li>
    <li>Regulatory constraint: Must consider applicable Bangladesh healthcare, cybersecurity, and data protection legal frameworks.</li>
    <li>Privacy constraint: Healthcare schedules and family data require rigorous role-based access control and encrypted sessions.</li>
</ul>

<p><b>Proposed Security Architecture:</b><br>
As candidate technical recommendations under WBS 1.2.3 (subject to formal architectural gate review and approval prior to implementation), user passwords are proposed to be hashed using bcrypt (cost factor &ge; 10), and session security is proposed to utilize encrypted JSON Web Tokens (JWT) with HTTP-only secure cookie storage over Transport Layer Security (TLS/HTTPS).</p>

<h2>1.6 Expected Project Outcomes</h2>
<p>The expected outcome is a fully planned, evaluated, and validated bilingual family healthcare assistance web application that delivers the five core modules. The project will yield an operational web prototype, complete technical documentation, schedule and PERT calculations, budget models in BDT, and an empirical stakeholder usability evaluation ready for subsequent milestones.</p>

<div class="page-break"></div>

<!-- SECTION 2 -->
<h1>2. Work Breakdown Structure (WBS)</h1>

<h2>2.1 WBS Overview and Decomposition Strategy</h2>
<p>The Work Breakdown Structure divides the implementation of ShusthoShathi AI into manageable, logically ordered work packages. Each package represents a distinct body of work required to plan, design, construct, integrate, test, evaluate, and finalize the web application.</p>
<p>The WBS directly maps to our approved five core modules and supporting technical infrastructure, assigning unambiguous responsibility to the five designated team roles across Level-1 packages 1.1 through 1.8.</p>

<h2>2.2 Complete 3-Level WBS Structure (Packages 1.1 to 1.8)</h2>
<p>The complete Work Breakdown Structure is presented below, fully decomposed down to all lowest-level work packages:</p>

<table>
    <thead>
        <tr>
            <th class="center" style="width: 12%;">WBS ID</th>
            <th>Work Package / Implementation Activity</th>
            <th style="width: 32%;">Responsible Role</th>
        </tr>
    </thead>
    <tbody>
        <tr><td class="center"><b>1.1</b></td><td><b>Project Planning and Requirements</b></td><td><b>Project Manager</b></td></tr>
        <tr><td class="center">1.1.1</td><td>Define project scope, core modules, and exclusions</td><td>Project Manager</td></tr>
        <tr><td class="center">1.1.2</td><td>Identify and analyse user requirements (caregiver personas)</td><td>Customer and Stakeholder Lead</td></tr>
        <tr><td class="center">1.1.3</td><td>Define deliverables and measurable acceptance criteria</td><td>Project Manager</td></tr>
        <tr><td class="center">1.1.4</td><td>Prepare project planning documentation (Part E Draft)</td><td>Project Manager</td></tr>
        <tr><td class="center"><b>1.2</b></td><td><b>System Design and Architecture</b></td><td><b>Technical Lead</b></td></tr>
        <tr><td class="center">1.2.1</td><td>Design overall web application architecture and stack</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.2.2</td><td>Design relational database schema (proposed candidate: PostgreSQL)</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.2.3</td><td>Design authentication, session, and RBAC mechanisms</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.2.4</td><td>Define AI safety guardrails and clinical response boundaries</td><td>Technical Lead & Sustainability Lead</td></tr>
        <tr><td class="center"><b>1.3</b></td><td><b>UI/UX Design and Prototyping</b></td><td><b>Technical Lead</b></td></tr>
        <tr><td class="center">1.3.1</td><td>Design family dashboard, navigation shell, and theme tokens</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.3.2</td><td>Design bilingual interface layouts (Bangla and English)</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.3.3</td><td>Design mobile, tablet, and desktop responsive viewports</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.3.4</td><td>Review and validate user flows with target caregivers</td><td>Customer and Stakeholder Lead</td></tr>
        <tr><td class="center"><b>1.4</b></td><td><b>Core Module Development</b></td><td><b>Technical Lead</b></td></tr>
        <tr><td class="center">1.4.1</td><td>Develop authentication, user accounts, and profile services</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.4.2</td><td>Develop AI Health Assistant and safety filter engine</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.4.3</td><td>Develop Medicine Management and Reminder dispatcher engine</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.4.4</td><td>Develop Doctor Appointment Hub with sample chamber data</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.4.5</td><td>Develop Family Healthcare Dashboard and member switcher</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.4.6</td><td>Develop Emergency Contacts and quick-dial module</td><td>Technical Lead</td></tr>
        <tr><td class="center"><b>1.5</b></td><td><b>System Integration and Connectivity</b></td><td><b>Technical Lead</b></td></tr>
        <tr><td class="center">1.5.1</td><td>Integrate frontend and backend services</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.5.2</td><td>Integrate database services and persistence layer</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.5.3</td><td>Integrate third-party LLM API endpoint with safety wrapper</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.5.4</td><td>Integrate notification scheduler with SMS gateway API</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.5.5</td><td>Integrate dynamic bilingual i18n localization dictionaries</td><td>Technical Lead</td></tr>
        <tr><td class="center"><b>1.6</b></td><td><b>Testing, Quality Assurance and Validation</b></td><td><b>Technical Lead & Customer Lead</b></td></tr>
        <tr><td class="center">1.6.1</td><td>Perform automated unit, integration, and API testing</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.6.2</td><td>Perform responsive, cross-browser, and performance testing</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.6.3</td><td>Perform security, access control, and privacy boundary audit</td><td>Technical Lead & Sustainability Lead</td></tr>
        <tr><td class="center">1.6.4</td><td>Conduct usability evaluation with caregiver sample group</td><td>Customer and Stakeholder Lead</td></tr>
        <tr><td class="center">1.6.5</td><td>Resolve identified bugs and defect fixes</td><td>Technical Lead</td></tr>
        <tr><td class="center"><b>1.7</b></td><td><b>Project Evaluation and Financial Modeling</b></td><td><b>Finance Lead</b></td></tr>
        <tr><td class="center">1.7.1</td><td>Estimate one-off delivery budget and ongoing costs in BDT</td><td>Finance Lead</td></tr>
        <tr><td class="center">1.7.2</td><td>Compare alternative delivery options (Option A vs Option B)</td><td>Finance Lead</td></tr>
        <tr><td class="center">1.7.3</td><td>Identify, score, and prioritize project risks</td><td>Project Manager & Sustainability Lead</td></tr>
        <tr><td class="center">1.7.4</td><td>Evaluate social, environmental, and ethical considerations</td><td>Sustainability Lead</td></tr>
        <tr><td class="center"><b>1.8</b></td><td><b>Project Finalisation and Staging</b></td><td><b>Project Manager</b></td></tr>
        <tr><td class="center">1.8.1</td><td>Prepare technical documentation and architecture manual</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.8.2</td><td>Prepare user documentation and onboarding guide</td><td>Project Manager</td></tr>
        <tr><td class="center">1.8.3</td><td>Prepare deployment plan and staging configuration</td><td>Technical Lead</td></tr>
        <tr><td class="center">1.8.4</td><td>Conduct final project review and milestone closure</td><td>Project Manager</td></tr>
    </tbody>
</table>
<div class="caption">Table 2.1: Complete Work Breakdown Structure (WBS) and Role Ownership</div>

<h2>2.3 Work Package Deliverables</h2>
<p>Each Level-1 Work Package produces concrete, verifiable outputs that serve as evidence for milestone evaluation:</p>

<table>
    <thead>
        <tr>
            <th class="center" style="width: 12%;">WBS ID</th>
            <th style="width: 33%;">Work Package Name</th>
            <th>Expected Verifiable Deliverables</th>
        </tr>
    </thead>
    <tbody>
        <tr><td class="center"><b>1.1</b></td><td>Project Planning and Requirements</td><td>Approved scope baseline, user persona briefs, acceptance criteria matrix, and Part E draft document.</td></tr>
        <tr><td class="center"><b>1.2</b></td><td>System Design and Architecture</td><td>Architectural specification diagram, relational entity-relationship schema (ERD), and AI safety protocol document.</td></tr>
        <tr><td class="center"><b>1.3</b></td><td>UI/UX Design and Prototyping</td><td>Bilingual component library, responsive Figma design tokens, and validated caregiver user journey maps.</td></tr>
        <tr><td class="center"><b>1.4</b></td><td>Core Module Development</td><td>Fully functional source code for the five core modules with automated unit test suites.</td></tr>
        <tr><td class="center"><b>1.5</b></td><td>System Integration</td><td>Integrated full-stack application connecting frontend, database, AI API, and SMS reminder scheduler.</td></tr>
        <tr><td class="center"><b>1.6</b></td><td>Testing and Validation</td><td>Automated test execution reports, security vulnerability audit log, and caregiver usability evaluation report (SUS).</td></tr>
        <tr><td class="center"><b>1.7</b></td><td>Project Evaluation</td><td>Bottom-up delivery budget in BDT, delivery options comparison matrix, and prioritized Risk Register.</td></tr>
        <tr><td class="center"><b>1.8</b></td><td>Project Finalisation</td><td>Technical architecture guide, end-user onboarding manual, candidate Docker staging deployment script, and milestone defense deck.</td></tr>
    </tbody>
</table>
<div class="caption">Table 2.2: WBS Expected Deliverables</div>

<h2>2.4 WBS Responsibility Distribution Across Roles</h2>
<p>In accordance with Section 2 of the CSE495 Project Guide, work is distributed across the five established team roles, ensuring balanced leadership and mutual accountability:</p>

<table>
    <thead>
        <tr>
            <th style="width: 25%;">Team Member</th>
            <th style="width: 25%;">Designated Role</th>
            <th>Primary Work Package Responsibilities</th>
        </tr>
    </thead>
    <tbody>
        <tr><td><b>Miftahul Islam Tashfin</b></td><td>Project Manager</td><td>Leads WBS 1.1, 1.7.3, and 1.8; coordinates project schedule, critical path control, meeting records, and Part E integration.</td></tr>
        <tr><td><b>Nipu Basher</b></td><td>Technical Lead</td><td>Leads WBS 1.2, 1.3, 1.4, 1.5, and 1.6; architects system design, database schema, module development, integration, and automated testing.</td></tr>
        <tr><td><b>Abu Bokor Siddik</b></td><td>Customer and Stakeholder Lead</td><td>Leads WBS 1.1.2 and 1.6.4; directs stakeholder survey research (N &ge; 50), user journey mapping, and caregiver usability evaluation.</td></tr>
        <tr><td><b>Redwan Ahmed</b></td><td>Finance Lead</td><td>Leads WBS 1.7.1 and 1.7.2; formulates bottom-up delivery budget in BDT, tracks volunteer hours valuation, and models delivery options comparison.</td></tr>
        <tr><td><b>Sadia Islam Dia</b></td><td>Sustainability Lead</td><td>Leads WBS 1.2.4, 1.6.3, and 1.7.4; establishes AI clinical safety guardrails, privacy auditing, healthcare legal compliance, and risk register management.</td></tr>
    </tbody>
</table>
<div class="caption">Table 2.3: Team Member Responsibilities Across WBS Packages</div>

<div class="page-break"></div>

<!-- SECTION 3 -->
<h1>3. Project Schedule, PERT and Critical Path</h1>

<h2>3.1 Schedule Overview, Timeline Context and PERT Methodology</h2>
<p>The implementation schedule translates the Work Breakdown Structure into discrete, sequenced activities with explicit dependencies, responsible leads, and estimated durations.</p>
<p>Durations are measured in <b>working days</b> (5 working days per week). In accordance with the CSE495 Project Guide, activity durations are estimated using three-point PERT analysis to account for engineering uncertainty:</p>
<ul>
    <li><b>Optimistic duration (a):</b> Minimal time assuming ideal conditions and zero technical roadblocks.</li>
    <li><b>Most likely duration (m):</b> Realistic duration under normal working conditions.</li>
    <li><b>Pessimistic duration (b):</b> Maximum time required if foreseeable technical difficulties occur.</li>
</ul>

<div class="math-box">
    Expected Duration: te = (a + 4m + b) / 6 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Variance: &sigma;&sup2; = ((b - a) / 6)&sup2;
</div>

<p><b>Semester Timeline vs Project Baseline Context:</b><br>
It is critical to distinguish the estimated engineering duration from the overall academic semester planning window:</p>
<ul>
    <li><b>PERT Expected Critical-Path Duration:</b> <b>42 working days</b> (approx. 8.4 working weeks at 5 days/week).</li>
    <li><b>Planned Delivery Window:</b> <b>60 working days</b> (12 working weeks / approx. 3 months).</li>
    <li><b>Schedule Reserve:</b> <b>18 working days</b> (management reserve buffer beyond the expected duration to absorb technical roadblocks, user feedback iterations, and milestone preparation).</li>
    <li><b>Available Semester Window:</b> Approximately <b>60–80 working days</b> (12–16 weeks / 3–4 months), depending on university calendar dates and examination periods.</li>
</ul>

<h2>3.2 Implementation Activity List, Dependencies and PERT Estimates</h2>
<p>The implementation of the five core modules and supporting technical architecture comprises 13 discrete activities (A through M) directly mapped to lowest-level WBS packages:</p>

<table>
    <thead>
        <tr>
            <th class="center" style="width: 5%;">ID</th>
            <th class="center" style="width: 10%;">WBS Ref</th>
            <th>Activity Description</th>
            <th style="width: 16%;">Role</th>
            <th class="center" style="width: 8%;">Pred</th>
            <th class="center" style="width: 4%;">a</th>
            <th class="center" style="width: 4%;">m</th>
            <th class="center" style="width: 4%;">b</th>
            <th class="center" style="width: 7%;">te</th>
            <th class="center" style="width: 7%;">&sigma;&sup2;</th>
        </tr>
    </thead>
    <tbody>
        <tr><td class="center"><b>A</b></td><td class="center">1.1</td><td>Planning & Requirements Spec</td><td>PM / Customer</td><td class="center">—</td><td class="center">3</td><td class="center">5</td><td class="center">7</td><td class="center"><b>5.00</b></td><td class="center">0.44</td></tr>
        <tr><td class="center"><b>B</b></td><td class="center">1.2.1-3</td><td>Architecture & DB Schema Design</td><td>Tech Lead</td><td class="center">A</td><td class="center">4</td><td class="center">6</td><td class="center">8</td><td class="center"><b>6.00</b></td><td class="center">0.44</td></tr>
        <tr><td class="center"><b>C</b></td><td class="center">1.2.4</td><td>AI Safety & Guardrails Spec</td><td>Tech / Sustain</td><td class="center">A</td><td class="center">3</td><td class="center">4</td><td class="center">5</td><td class="center"><b>4.00</b></td><td class="center">0.11</td></tr>
        <tr><td class="center"><b>D</b></td><td class="center">1.3</td><td>Bilingual UI/UX Design & Shell</td><td>Tech / Customer</td><td class="center">A</td><td class="center">3</td><td class="center">5</td><td class="center">7</td><td class="center"><b>5.00</b></td><td class="center">0.44</td></tr>
        <tr><td class="center"><b>E</b></td><td class="center">1.4.1,5</td><td>Auth, Profiles & Family Dashboard</td><td>Tech Lead</td><td class="center">B, D</td><td class="center">4</td><td class="center">6</td><td class="center">8</td><td class="center"><b>6.00</b></td><td class="center">0.44</td></tr>
        <tr><td class="center"><b>F</b></td><td class="center">1.4.3</td><td>Medicine Reminders & Alert Engine</td><td>Tech Lead</td><td class="center">E</td><td class="center">5</td><td class="center">7</td><td class="center">15</td><td class="center"><b>8.00</b></td><td class="center">2.78</td></tr>
        <tr><td class="center"><b>G</b></td><td class="center">1.4.2</td><td>AI Health Assistant & Safety Filter</td><td>Tech Lead</td><td class="center">C, E</td><td class="center">6</td><td class="center">9</td><td class="center">12</td><td class="center"><b>9.00</b></td><td class="center">1.00</td></tr>
        <tr><td class="center"><b>H</b></td><td class="center">1.4.4</td><td>Doctor Appointment Hub Module</td><td>Tech Lead</td><td class="center">E</td><td class="center">4</td><td class="center">6</td><td class="center">8</td><td class="center"><b>6.00</b></td><td class="center">0.44</td></tr>
        <tr><td class="center"><b>I</b></td><td class="center">1.4.6</td><td>Emergency Contacts Module</td><td>Tech Lead</td><td class="center">E</td><td class="center">2</td><td class="center">3</td><td class="center">4</td><td class="center"><b>3.00</b></td><td class="center">0.11</td></tr>
        <tr><td class="center"><b>J</b></td><td class="center">1.5</td><td>System Integration & Service Wiring</td><td>Tech Lead</td><td class="center">F,G,H,I</td><td class="center">5</td><td class="center">7</td><td class="center">9</td><td class="center"><b>7.00</b></td><td class="center">0.44</td></tr>
        <tr><td class="center"><b>K</b></td><td class="center">1.6.3, 1.7.3 (Risk Audit), 1.7.4</td><td>Security, Privacy & Safety Audit</td><td>Sustainability</td><td class="center">J</td><td class="center">3</td><td class="center">4</td><td class="center">5</td><td class="center"><b>4.00</b></td><td class="center">0.11</td></tr>
        <tr><td class="center"><b>L</b></td><td class="center">1.6.1-2,4-5</td><td>Testing, Usability & Defect Fixes</td><td>Customer / Tech</td><td class="center">J</td><td class="center">4</td><td class="center">6</td><td class="center">8</td><td class="center"><b>6.00</b></td><td class="center">0.44</td></tr>
        <tr><td class="center"><b>M</b></td><td class="center">1.7.1-2, 1.7.3 (Risk Register), 1.8</td><td>Documentation, Deployment & Review</td><td>PM / Finance</td><td class="center">K, L</td><td class="center">2</td><td class="center">3</td><td class="center">4</td><td class="center"><b>3.00</b></td><td class="center">0.11</td></tr>
    </tbody>
</table>
<div class="caption">Table 3.1: Implementation Activity List and Three-Point PERT Duration Estimates</div>

<div class="page-break"></div>

<h2>3.3 Activity-on-Node (AON) Network Diagram</h2>
<p>The Activity-on-Node (AON) network diagram below illustrates the complete precedence logic, parallel workflows, the identified Critical Path (in red), and the dual near-critical paths (in amber) across all 13 activities (A through M):</p>

<div class="img-container">
    <img src="aon_network_diagram.png" alt="AON Network Diagram">
</div>
<div class="caption">Figure 3.1: Activity-on-Node (AON) Network Diagram Showing Critical Path (Red) and Near-Critical Activities (Amber)</div>

<h2>3.4 Forward and Backward Pass Table (Schedule Logic)</h2>
<p>Using the forward pass to establish Earliest Start (ES) and Earliest Finish (EF), and the backward pass for Latest Start (LS), Latest Finish (LF), and Total Float (TF = LS - ES = LF - EF):</p>

<table>
    <thead>
        <tr>
            <th class="center">Act</th>
            <th class="center">Pred</th>
            <th class="center">te</th>
            <th class="center">ES</th>
            <th class="center">EF</th>
            <th class="center">LS</th>
            <th class="center">LF</th>
            <th class="center">TF</th>
            <th class="center">FF</th>
            <th class="center">Critical Status</th>
        </tr>
    </thead>
    <tbody>
        <tr><td class="center"><b>A</b></td><td class="center">—</td><td class="center">5</td><td class="center">0</td><td class="center">5</td><td class="center">0</td><td class="center">5</td><td class="center"><b>0</b></td><td class="center">0</td><td class="center"><b>CRITICAL</b></td></tr>
        <tr><td class="center"><b>B</b></td><td class="center">A</td><td class="center">6</td><td class="center">5</td><td class="center">11</td><td class="center">5</td><td class="center">11</td><td class="center"><b>0</b></td><td class="center">0</td><td class="center"><b>CRITICAL</b></td></tr>
        <tr><td class="center"><b>C</b></td><td class="center">A</td><td class="center">4</td><td class="center">5</td><td class="center">9</td><td class="center">13</td><td class="center">17</td><td class="center">8</td><td class="center">8</td><td class="center">Non-critical</td></tr>
        <tr><td class="center"><b>D</b></td><td class="center">A</td><td class="center">5</td><td class="center">5</td><td class="center">10</td><td class="center">6</td><td class="center">11</td><td class="center"><b>1</b></td><td class="center">1</td><td class="center"><b>Near-critical</b></td></tr>
        <tr><td class="center"><b>E</b></td><td class="center">B, D</td><td class="center">6</td><td class="center">11</td><td class="center">17</td><td class="center">11</td><td class="center">17</td><td class="center"><b>0</b></td><td class="center">0</td><td class="center"><b>CRITICAL</b></td></tr>
        <tr><td class="center"><b>F</b></td><td class="center">E</td><td class="center">8</td><td class="center">17</td><td class="center">25</td><td class="center">18</td><td class="center">26</td><td class="center"><b>1</b></td><td class="center">1</td><td class="center"><b>Near-critical</b></td></tr>
        <tr><td class="center"><b>G</b></td><td class="center">C, E</td><td class="center">9</td><td class="center">17</td><td class="center">26</td><td class="center">17</td><td class="center">26</td><td class="center"><b>0</b></td><td class="center">0</td><td class="center"><b>CRITICAL</b></td></tr>
        <tr><td class="center"><b>H</b></td><td class="center">E</td><td class="center">6</td><td class="center">17</td><td class="center">23</td><td class="center">20</td><td class="center">26</td><td class="center">3</td><td class="center">3</td><td class="center">Non-critical</td></tr>
        <tr><td class="center"><b>I</b></td><td class="center">E</td><td class="center">3</td><td class="center">17</td><td class="center">20</td><td class="center">23</td><td class="center">26</td><td class="center">6</td><td class="center">6</td><td class="center">Non-critical</td></tr>
        <tr><td class="center"><b>J</b></td><td class="center">F,G,H,I</td><td class="center">7</td><td class="center">26</td><td class="center">33</td><td class="center">26</td><td class="center">33</td><td class="center"><b>0</b></td><td class="center">0</td><td class="center"><b>CRITICAL</b></td></tr>
        <tr><td class="center"><b>K</b></td><td class="center">J</td><td class="center">4</td><td class="center">33</td><td class="center">37</td><td class="center">35</td><td class="center">39</td><td class="center">2</td><td class="center">2</td><td class="center">Non-critical</td></tr>
        <tr><td class="center"><b>L</b></td><td class="center">J</td><td class="center">6</td><td class="center">33</td><td class="center">39</td><td class="center">33</td><td class="center">39</td><td class="center"><b>0</b></td><td class="center">0</td><td class="center"><b>CRITICAL</b></td></tr>
        <tr><td class="center"><b>M</b></td><td class="center">K, L</td><td class="center">3</td><td class="center">39</td><td class="center">42</td><td class="center">39</td><td class="center">42</td><td class="center"><b>0</b></td><td class="center">0</td><td class="center"><b>CRITICAL</b></td></tr>
    </tbody>
</table>
<div class="caption">Table 3.2: Forward Pass, Backward Pass, Total Float, and Activity Status</div>

<h2>3.5 Critical Path, Float and Near-Critical Path Analysis</h2>
<p>1. <b>Identified Critical Path:</b> The sequence of activities with zero total float is:</p>
<div class="math-box" style="color: #C53030;">
    A &rarr; B &rarr; E &rarr; G &rarr; J &rarr; L &rarr; M
</div>

<p>2. <b>Total Expected Duration (Te):</b> Exactly <b>42 working days</b> (approx. 8.4 working weeks).<br>
3. <b>Critical Path Variance (&sigma;&sup2;_CP):</b></p>
<div class="math-box">
    &sigma;&sup2;_CP = 4/9 + 4/9 + 4/9 + 9/9 + 4/9 + 4/9 + 1/9 = 30/9 &asymp; 3.3333 days&sup2;
</div>

<p>4. <b>Standard Deviation (&sigma;_CP):</b></p>
<div class="math-box">
    &sigma;_CP = &radic;(3.3333) &asymp; 1.83 working days
</div>

<div class="callout-warn">
    <span class="callout-warn-title">[SCHEDULE RISK WARNING: NEAR-CRITICAL ACTIVITIES D AND F]</span><br>
    Two activities are near-critical with only 1 working day of total float (TF = 1):<br>
    • <b>Activity D (Bilingual UI/UX Design & Layouts):</b> ES=5, EF=10, LS=6, LF=11, TF=1.<br>
    • <b>Activity F (Medicine Reminders Engine):</b> ES=17, EF=25, LS=18, LF=26, TF=1.<br>
    A delay exceeding 1 working day in either UI design completion or reminder scheduler development will immediately create a parallel critical path.
</div>

<h2>3.6 Probability and Management Reserve Evaluation</h2>
<p>The PERT schedule model establishes an expected critical path duration of <b>Te = 42.0 working days</b> (approx. 8.4 working weeks) with a critical path variance of &sigma;&sup2;_CP = 3.333 days&sup2; (standard deviation &sigma;_CP = 1.83 working days). Under the standard PERT normal distribution approximation (Z = (Ts - Te) / &sigma;_CP), the estimated probability of completing the critical path within the expected 42 working days (Ts = 42, Z = 0.00) is P &asymp; 50.0%.</p>

<p><b>Planned Delivery Baseline and Schedule Reserve:</b><br>
To account for real-world project execution uncertainties, the project adopts a <b>60-working-day planned delivery baseline</b> (approx. 12 working weeks / 3 months), establishing an explicit <b>18-working-day management schedule reserve</b> beyond the 42-day PERT expected duration.</p>

<div class="callout">
    <span class="callout-title">[MANAGEMENT RESERVE CLARIFICATION]</span> The 18-working-day reserve is designed as a practical managerial buffer rather than an absolute statistical guarantee. In practice, student availability variations and near-critical paths (specifically Activity D [UI Design, TF = 1.0 day] and Activity F [Medicine Engine, TF = 1.0 day]) introduce potential schedule shifts that theoretical normal distribution models cannot fully capture. The 18-day reserve absorbs defect resolution from usability trials, clinical feedback iterations, and semester academic obligations, ensuring final project delivery comfortably within the 60–80 working-day (12–16 week) semester timeframe.
</div>

<div class="page-break"></div>

<!-- SECTION 4 -->
<h1>4. Resource Requirements and Preliminary Budget</h1>

<h2>4.1 Resource Requirements & Workload Distribution (630 Hours)</h2>
<p>Implementation effort is modeled based on a baseline planning assumption of an average contribution of 15 hours per week per student across the 5 team members over the 8.4-working-week PERT duration (630 total student-hours). This estimate serves as an academic planning benchmark rather than a rigid quota, providing a traceable foundation for economic effort valuation and role responsibility allocation:</p>
<div class="math-box">
    5 students &times; 15 hours/week &times; 8.4 working weeks = 630 student-hours
</div>

<p>To prevent double-counting, the 630 student-hours are systematically distributed across the Work Breakdown Structure as follows:</p>
<ul>
    <li>WBS 1.1 Project Planning & Requirements: 50 hours (PM & Customer Lead)</li>
    <li>WBS 1.2 System Design & Architecture: 60 hours (Tech Lead & Sustainability Lead)</li>
    <li>WBS 1.3 UI/UX Design & Prototyping: 65 hours (Tech Lead & Customer Lead)</li>
    <li>WBS 1.4 Core Module Development: 250 hours (Tech Lead with team assistance across 5 modules)</li>
    <li>WBS 1.5 System Integration & Connectivity: 75 hours (Tech Lead)</li>
    <li>WBS 1.6 Testing, QA & Usability Validation: 70 hours (Tech Lead, Customer Lead, Sustainability Lead)</li>
    <li>WBS 1.7 Project Evaluation & Cost Modeling: 30 hours (Finance Lead & Sustainability Lead)</li>
    <li>WBS 1.8 Documentation & Staging Finalisation: 30 hours (PM & Tech Lead)</li>
    <li><b>Total Distributed Effort: Exactly 630 hours.</b></li>
</ul>

<h2>4.2 Technical Architecture: Approved Project Principles vs Proposed Candidate Technologies</h2>
<p>To maintain engineering rigor and avoid premature implementation commitments prior to formal Milestone 3 architectural sign-off, the report strictly distinguishes approved project design principles from proposed candidate technologies:</p>
<p>&bull; <b>Formally Approved Architectural Principles:</b> Responsive web application accessible across desktop, tablet, and mobile viewports; strict zero-diagnosis AI health information boundary with emergency redirection; relational data modeling ensuring data isolation between distinct family accounts; client-side dynamic internationalization (i18n) for real-time Bangla and English switching; role-based access control (RBAC) governing family profiles.</p>
<p>&bull; <b>Proposed Candidate Technologies (Subject to Milestone 3 Architecture Gate Approval):</b> Relational database proposed using PostgreSQL (evaluated for ACID compliance, row-level security, and structured schema support); session management proposed using encrypted JSON Web Tokens (JWT) with HTTP-only cookies; password security proposed via bcrypt hashing (cost factor &ge; 10); staging deployment and environment isolation proposed using Docker containers on Linux VPS; frontend candidate using Next.js / React; backend service candidate using Node.js (Express/NestJS) or Python (FastAPI); task queue candidate using Redis / BullMQ; SMS delivery candidate via local Bangladesh aggregators (SSL Wireless / Greenweb).</p>

<h2>4.3 Preliminary Bottom-Up Delivery Budget in BDT (Option A)</h2>
<p>In accordance with the CSE495 Project Guide, the implementation budget represents the one-off delivery expenditure to design, build, and test the proposed system. Volunteer student engineering effort is tracked and valued separately from out-of-pocket cash disbursements:</p>

<table>
    <thead>
        <tr>
            <th class="center" style="width: 8%;">WBS</th>
            <th style="width: 22%;">Cost Item</th>
            <th>Traceable Estimation Basis</th>
            <th class="center" style="width: 12%;">Cash (BDT)</th>
            <th class="center" style="width: 8%;">Hours</th>
            <th class="center" style="width: 14%;">Effort (BDT)</th>
            <th class="center" style="width: 14%;">Total (BDT)</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td class="center">1.2, 1.5</td>
            <td><b>Cloud VPS & Domain</b></td>
            <td>6 mo VPS (~$18/mo = BDT 13,500) + .com.bd domain & SSL (BDT 2,000)</td>
            <td class="center">15,500</td>
            <td class="center">20</td>
            <td class="center">5,000</td>
            <td class="center">20,500</td>
        </tr>
        <tr>
            <td class="center">1.4.2, 1.5.3</td>
            <td><b>AI API Tokens</b></td>
            <td>Pilot LLM token quota (~10M tokens) for bilingual prompt testing</td>
            <td class="center">15,000</td>
            <td class="center">40</td>
            <td class="center">10,000</td>
            <td class="center">25,000</td>
        </tr>
        <tr>
            <td class="center">1.4.3, 1.5.4</td>
            <td><b>Bangladesh SMS Gateway</b></td>
            <td>Proposed SMS quota (5,000 SMS @ BDT 0.45/SMS) + setup fee</td>
            <td class="center">4,500</td>
            <td class="center">15</td>
            <td class="center">3,750</td>
            <td class="center">8,250</td>
        </tr>
        <tr>
            <td class="center">1.2.4, 1.6.3</td>
            <td><b>Clinical Safety Review</b></td>
            <td>Estimated honorarium for 3 sessions with registered MBBS physicians</td>
            <td class="center">15,000</td>
            <td class="center">20</td>
            <td class="center">5,000</td>
            <td class="center">20,000</td>
        </tr>
        <tr>
            <td class="center">1.6.4</td>
            <td><b>Usability Incentives</b></td>
            <td>Modest travel/snack stipend for 20 volunteer caregivers @ BDT 300</td>
            <td class="center">6,000</td>
            <td class="center">40</td>
            <td class="center">10,000</td>
            <td class="center">16,000</td>
        </tr>
        <tr>
            <td class="center">1.1-1.8</td>
            <td><b>Student Engineering</b></td>
            <td>Core engineering, UI/UX, testing across 5 student roles (495 remaining hrs)</td>
            <td class="center">—</td>
            <td class="center">495</td>
            <td class="center">123,750</td>
            <td class="center">123,750</td>
        </tr>
        <tr>
            <td class="center">1.7.3</td>
            <td><b>Contingency Reserve</b></td>
            <td>10% cash reserve on base expenses (10% of BDT 56,000) for price shifts</td>
            <td class="center">5,600</td>
            <td class="center">—</td>
            <td class="center">—</td>
            <td class="center">5,600</td>
        </tr>
        <tr>
            <td class="center"><b>TOTAL</b></td>
            <td><b>Option A Delivery</b></td>
            <td><b>One-off implementation total</b></td>
            <td class="center"><b>BDT 61,600</b></td>
            <td class="center"><b>630 hrs</b></td>
            <td class="center"><b>BDT 157,500</b></td>
            <td class="center"><b>BDT 219,100</b></td>
        </tr>
    </tbody>
</table>
<div class="caption">Table 4.1: Corrected Bottom-Up Delivery Budget for Option A (BDT)</div>

<p><b>Budget Notes & Traceable Calculations:</b><br>
1. Base Cash Subtotal: BDT 15,500 + 15,000 + 4,500 + 15,000 + 6,000 = BDT 56,000.<br>
2. Contingency Reserve: Exactly 10% of BDT 56,000 = BDT 5,600 (corrected from BDT 5,900).<br>
3. Total Cash Outlay: BDT 56,000 + BDT 5,600 = BDT 61,600.<br>
4. Student Effort Valuation: 630 hours benchmarked at BDT 250/hour = BDT 157,500 (academic coursework, zero cash outlay).<br>
5. Total Economic Value: BDT 61,600 + BDT 157,500 = BDT 219,100.<br>
6. All figures are transparent planning estimates, not verified commercial quotations.</p>

<h2>4.4 Delivery Options Comparison (Option A vs Option B)</h2>
<p>To satisfy CSE495 Rubric Criteria R2 and R5, two alternative project delivery strategies are evaluated:</p>

<table>
    <thead>
        <tr>
            <th style="width: 25%;">Comparison Dimension</th>
            <th>Option A: Phased Implementation (Recommended MVP)</th>
            <th>Option B: Single Integrated Launch (Preliminary Estimate)</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><b>Delivery Scope</b></td>
            <td>Five approved core modules (AI Assistant, Medicine Reminders, Appointment Hub, Family Dashboard, Emergency Contacts).</td>
            <td>Full 12 Figma modules (including Medical Vault, Prescription OCR, Pharmacy Finder, Insurance Hub).</td>
        </tr>
        <tr>
            <td><b>Development Duration</b></td>
            <td>42 working days PERT / 60-day planned window (8.4 to 12 working weeks).</td>
            <td>Estimated 68 working days (approx. 13.6 working weeks) based on preliminary scope modeling.</td>
        </tr>
        <tr>
            <td><b>Cash Outlay (BDT)</b></td>
            <td><b>BDT 61,600</b> (fully self-fundable by student team).</td>
            <td><b>BDT 164,450</b> (preliminary comparative estimate requiring external sponsorship).</td>
        </tr>
        <tr>
            <td><b>Internal Student Effort</b></td>
            <td>630 hours (valued at BDT 157,500).</td>
            <td>Estimated 1,050 hours (valued at BDT 262,500).</td>
        </tr>
        <tr>
            <td><b>Total Economic Value</b></td>
            <td>BDT 219,100.</td>
            <td>BDT 426,950.</td>
        </tr>
        <tr>
            <td><b>Cash Savings with Option A</b></td>
            <td>Base baseline.</td>
            <td>Option A yields cash savings of <b>BDT 102,850 (approx. 62.5% cash reduction)</b>.</td>
        </tr>
        <tr>
            <td><b>Clinical & Legal Risk</b></td>
            <td>Low: Focused validation of AI zero-diagnosis safety filters and reminder reliability.</td>
            <td>High: Extensive liability regarding unverified clinic data, doctor credentials, and OCR errors.</td>
        </tr>
        <tr>
            <td><b>Coursework Feasibility</b></td>
            <td>High Feasibility: Perfectly aligned with the 60-working-day planned baseline and the 60–80 working-day semester window, preserving an 18-day schedule reserve for defect remediation and academic milestones.</td>
            <td>Elevated Schedule Risk: Although its estimated 68 working days falls within the 60–80 working-day semester window, it exceeds the 60-day planned delivery baseline and eliminates virtually all schedule reserve (leaving negligible buffer for defects or delays across 12 modules), creating severe exposure to coursework submission deadlines.</td>
        </tr>
    </tbody>
</table>
<div class="caption">Table 4.2: Delivery Options Comparison Matrix (Option A vs Option B)</div>

<h2>4.5 Preferred Option Justification under Rubric R5</h2>
<p><b>Option A (Phased Implementation)</b> is selected as the justified sustainable choice because:<br>
1. <b>Financial Sustainability:</b> It reduces initial cash expenditure by 62.5% (saving BDT 102,850), keeping initial spending feasible under an academic budget.<br>
2. <b>Clinical Safety & Governance:</b> Focused validation on the AI Assistant and Medicine Reminder engine avoids the ethical and legal exposure of prescription digitization and unverified clinic listings.<br>
3. <b>Schedule Feasibility:</b> Option A achieves an expected PERT completion of 42 working days and fits comfortably within the 60-day planned baseline, preserving an 18-day schedule reserve. In contrast, Option B's 68-day estimate exceeds the 60-day planned baseline, exhausting the available schedule reserve and leaving the team vulnerable to semester cutoff deadlines.</p>

<div class="page-break"></div>

<!-- SECTION 5 -->
<h1>5. Risk Management and Project Control</h1>

<h2>5.1 Prioritized Risk Register with Assigned Role Owners</h2>
<p>Project risks were identified across technical, clinical, operational, financial, and schedule dimensions. Risks are scored using Probability (P, 1–5) and Impact (I, 1–5) to determine Severity (P &times; I):</p>

<table>
    <thead>
        <tr>
            <th class="center" style="width: 6%;">ID</th>
            <th style="width: 25%;">Risk Description</th>
            <th class="center" style="width: 10%;">Category</th>
            <th class="center" style="width: 4%;">P</th>
            <th class="center" style="width: 4%;">I</th>
            <th class="center" style="width: 5%;">Sev</th>
            <th>Owner & Mitigation Strategy</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td class="center"><b>R-01</b></td>
            <td><b>AI Medical Misinformation:</b> AI generates inaccurate, misleading, or harmful advice in Bangla.</td>
            <td class="center">Clinical</td>
            <td class="center">2</td>
            <td class="center">5</td>
            <td class="center"><b>10</b></td>
            <td><b>Sustainability Lead:</b> Enforce prompt constraints prohibiting diagnosis; regex interceptor for acute symptoms with instant redirect to 999/16263; clinical review of sample outputs by MBBS doctors.</td>
        </tr>
        <tr>
            <td class="center"><b>R-02</b></td>
            <td><b>Reminder Notification Throttling:</b> Mobile OS battery savers terminate background push alerts.</td>
            <td class="center">Technical</td>
            <td class="center">4</td>
            <td class="center">4</td>
            <td class="center"><b>16</b></td>
            <td><b>Technical Lead:</b> Hybrid architecture pairing in-app push notifications with proposed SMS fallback subject to feasibility; provide clear onboarding guide for whitelisting notifications.</td>
        </tr>
        <tr>
            <td class="center"><b>R-03</b></td>
            <td><b>Caregiver Data Privacy Breach:</b> Unauthorized viewing of sensitive family medical records or profiles.</td>
            <td class="center">Security</td>
            <td class="center">2</td>
            <td class="center">4</td>
            <td class="center"><b>8</b></td>
            <td><b>Technical Lead:</b> Server-side Role-Based Access Control (RBAC); encrypted JWT sessions; row-level tenant security in PostgreSQL; secure password hashing with bcrypt.</td>
        </tr>
        <tr>
            <td class="center"><b>R-04</b></td>
            <td><b>Stakeholder Survey Shortfall:</b> Failure to collect N &ge; 50 valid survey responses before M3.</td>
            <td class="center">Operational</td>
            <td class="center">3</td>
            <td class="center">3</td>
            <td class="center"><b>9</b></td>
            <td><b>Customer Lead:</b> Multi-channel survey deployment (university networks, community clinics, social media); active screening log with clear inclusion/exclusion criteria to guarantee N &ge; 50.</td>
        </tr>
        <tr>
            <td class="center"><b>R-05</b></td>
            <td><b>Critical Path Schedule Slippage:</b> Delays in AI development (Act G) or integration (Act J).</td>
            <td class="center">Schedule</td>
            <td class="center">3</td>
            <td class="center">4</td>
            <td class="center"><b>12</b></td>
            <td><b>Project Manager:</b> Weekly burndown tracking; rely on 18-day schedule reserve within the 60-day planned window; activate scope-shedding protocol to simplify appointment booking if integration slips.</td>
        </tr>
        <tr>
            <td class="center"><b>R-06</b></td>
            <td><b>Third-Party API Cost Surge:</b> Excessive LLM token consumption or SMS usage exhausts budget.</td>
            <td class="center">Financial</td>
            <td class="center">2</td>
            <td class="center">3</td>
            <td class="center"><b>6</b></td>
            <td><b>Finance Lead:</b> Enforce proposed monthly billing caps ($15/mo on LLM API); user rate limiting per IP and phone number; maintain 10% contingency reserve (BDT 5,600).</td>
        </tr>
    </tbody>
</table>
<div class="caption">Table 5.1: Prioritized Project Risk Register and Mitigation Plans</div>

<h2>5.2 National Emergency Hotlines vs Information Helplines</h2>
<p>In accordance with official Directorate General of Health Services (DGHS) classifications, the platform strictly distinguishes emergency response hotlines from government information helplines:</p>
<ul>
    <li><b>999: National Emergency Service</b> — Operational 24/7 for acute police, fire, and ambulance emergencies.</li>
    <li><b>16263: Shastho Batayon</b> — Official National Health Call Centre under DGHS, providing round-the-clock doctor advice and ambulance information.</li>
    <li><b>333: National Government Information & Services Helpline</b> — Dedicated to citizen information regarding public services, social safety nets, and administrative queries. Labelled as an information helpline, NOT an acute medical emergency hotline.</li>
</ul>

<h2>5.3 Project Control Cadence and Progress Monitoring</h2>
<p><b>1. Progress Monitoring Cadence:</b><br>
• Weekly Sprint Review: Held every Monday evening to assess task completion against the WBS and update the shared tracker.<br>
• Weekly Work Tracker: A centralized shared spreadsheet logging: Work Package ID, Assigned Owner, Target Date, Actual Hours Spent, Verifiable Output Link, and Peer Reviewer.</p>
<p><b>2. Team Communication Protocols:</b><br>
• Daily Standup / Discord Channel: Used for rapid blockers, API updates, and technical clarification.<br>
• GitHub Repository: Single source of truth for technical documentation and planning artifacts; all documentation changes require one peer review approval.</p>

<h2>5.4 Scope Change Control Procedure</h2>
<p>To prevent feature creep, any proposed modification to the approved scope must follow a formal 4-step procedure:<br>
<b>Step 1: Change Request (CR) Submission</b> — Team member documents the proposed change, rationale, and affected modules.<br>
<b>Step 2: Technical Feasibility Assessment</b> — Technical Lead evaluates architectural impact, implementation effort, and technical debt.<br>
<b>Step 3: Schedule & Budget Impact Assessment</b> — Project Manager and Finance Lead evaluate impact on critical path float and cash budget.<br>
<b>Step 4: Team Approval & Baseline Update</b> — Formal unanimous agreement required before updating the project baseline.</p>

<div class="page-break"></div>

<!-- SECTION 6 -->
<h1>6. Team Charter and Contribution Tracking</h1>

<h2>6.1 Team Charter Overview and Governance Protocols</h2>
<p>Team 4 operates under an agreed Team Charter:<br>
• <b>Decision-Making:</b> Technical choices are led by the Technical Lead; scope, schedule, and process decisions are managed by the Project Manager. Disagreements are resolved through discussion and consensus, or by majority vote if necessary.<br>
• <b>Participation & Conduct:</b> All five members attend mandatory weekly coordination sessions. Notice of absence must be given at least 24 hours in advance with valid academic justification.<br>
• <b>Review Standards:</b> Every deliverable must be reviewed and approved by a designated peer before final inclusion.</p>

<h2>6.2 Team Roles and Distribution of Lead Responsibilities</h2>
<p>The five team members contribute according to their specialized functional roles:</p>

<table>
    <thead>
        <tr>
            <th style="width: 25%;">Team Member</th>
            <th style="width: 25%;">Assigned Role</th>
            <th>Primary Focus & Lead Responsibilities</th>
        </tr>
    </thead>
    <tbody>
        <tr><td><b>Miftahul Islam Tashfin</b></td><td>Project Manager</td><td>Scope baseline, WBS decomposition, schedule development, PERT critical path calculation, progress tracking, meeting minutes, and project control (Part E Lead).</td></tr>
        <tr><td><b>Nipu Basher</b></td><td>Technical Lead</td><td>Figma UI/UX architecture analysis, technical stack specification, activity duration estimates, module engineering, and testing (Part C Lead, Part E Contributor).</td></tr>
        <tr><td><b>Abu Bokor Siddik</b></td><td>Customer & Stakeholder Lead</td><td>Stakeholder research design (N &ge; 50 survey), user requirements identification, user persona definitions, and usability acceptance criteria (Part B Lead, Part E Contributor).</td></tr>
        <tr><td><b>Redwan Ahmed</b></td><td>Finance Lead</td><td>Delivery budget formulation, BDT cost estimation, delivery options comparison, and financial assumption modeling (Part D Lead, Part E Contributor).</td></tr>
        <tr><td><b>Sadia Islam Dia</b></td><td>Sustainability Lead</td><td>Clinical safety governance, AI response guardrails, ethical considerations, legal/IP compliance, and risk register management (Part F & G Lead, Part E Contributor).</td></tr>
    </tbody>
</table>
<div class="caption">Table 6.1: Functional Role Distribution</div>

<h2>6.3 Provisional Contribution Tracker (M1 to M2 Review)</h2>
<p>The following contribution log records provisional work completed by each team member from project initiation (Lecture 1) through Milestone 2 (Lecture 9), subject to final verification against shared team records:</p>

<table>
    <thead>
        <tr>
            <th style="width: 18%;">Member Name</th>
            <th style="width: 15%;">Role</th>
            <th>Completed M1-M2 Coursework Tasks</th>
            <th class="center" style="width: 10%;">Prov. Hours</th>
            <th style="width: 22%;">Verifiable Deliverable Link</th>
            <th class="center" style="width: 12%;">Reviewer</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><b>Miftahul Islam Tashfin</b></td>
            <td>Project Manager</td>
            <td>Defined scope baseline; structured 3-level WBS; formulated PERT schedule logic, forward/backward pass, and critical path; coordinated team meetings.</td>
            <td class="center">32 hrs (prov.)</td>
            <td>Part E Sections 1.1-1.6, 2.1-2.4, 3.1-3.6, and meeting minutes.</td>
            <td class="center">Nipu Basher</td>
        </tr>
        <tr>
            <td><b>Nipu Basher</b></td>
            <td>Technical Lead</td>
            <td>Conducted Figma architecture analysis; defined tech stack options, DB schema, and component structure; estimated PERT durations; designed AON network diagram.</td>
            <td class="center">34 hrs (prov.)</td>
            <td>WBS technical packages (1.2, 1.4, 1.5), network diagram, and stack spec.</td>
            <td class="center">Redwan Ahmed</td>
        </tr>
        <tr>
            <td><b>Abu Bokor Siddik</b></td>
            <td>Customer Lead</td>
            <td>Designed bilingual survey questionnaire; conducted pilot testing with caregivers; formulated usability acceptance criteria and user journey maps.</td>
            <td class="center">30 hrs (prov.)</td>
            <td>WBS 1.1.2, acceptance criteria verification methods, and survey draft.</td>
            <td class="center">Sadia Islam Dia</td>
        </tr>
        <tr>
            <td><b>Redwan Ahmed</b></td>
            <td>Finance Lead</td>
            <td>Formulated bottom-up delivery budget in BDT from WBS; gathered traceable pricing for VPS, SMS, and AI tokens; modeled delivery options comparison.</td>
            <td class="center">28 hrs (prov.)</td>
            <td>Part E Sections 4.3-4.5, budget table, and cost comparison matrix.</td>
            <td class="center">M. I. Tashfin</td>
        </tr>
        <tr>
            <td><b>Sadia Islam Dia</b></td>
            <td>Sustainability Lead</td>
            <td>Researched Bangladesh healthcare legal boundaries; formulated zero-diagnosis AI safety guardrails; constructed Risk Register; audited privacy controls.</td>
            <td class="center">28 hrs (prov.)</td>
            <td>WBS 1.2.4, Risk Register (5.1), and ethical safeguard specification.</td>
            <td class="center">Abu Bokor Siddik</td>
        </tr>
    </tbody>
</table>
<div class="caption">Table 6.2: Provisional Coursework Contribution Log (M1 to M2)</div>

<h2>6.4 Peer Review Readiness</h2>
<p>Following the M2 Progress Review I presentation, all five team members will independently submit confidential peer review ratings within 24 hours via the department portal, evaluating task fulfillment, reliability, coordination, and inclusive conduct as a planned future milestone activity.</p>

<div class="page-break"></div>

<!-- SECTION 7 -->
<h1>7. WBS-to-Schedule-to-Budget Traceability Matrix</h1>
<p>To satisfy CSE495 Rubric Criteria R1 and R2, the table below provides a full cross-reconciliation of lowest-level WBS work packages with schedule activities, financial allocations, and assigned roles:</p>

<table>
    <thead>
        <tr>
            <th class="center" style="width: 10%;">WBS ID</th>
            <th style="width: 32%;">Work Package Name</th>
            <th style="width: 20%;">Responsible Role</th>
            <th class="center" style="width: 12%;">Activity</th>
            <th class="center" style="width: 8%;">te</th>
            <th>Budget Allocation</th>
        </tr>
    </thead>
    <tbody>
        <tr><td class="center">1.1</td><td>Project Planning & Requirements</td><td>PM / Customer Lead</td><td class="center">Activity A</td><td class="center">5 days</td><td>Volunteer Effort (50 hrs)</td></tr>
        <tr><td class="center">1.2</td><td>System Design & Architecture</td><td>Technical Lead</td><td class="center">Activity B, C</td><td class="center">6d, 4d</td><td>BDT 15,000 (Clinical Review in 1.2.4) + Volunteer (60 hrs)</td></tr>
        <tr><td class="center">1.3</td><td>UI/UX Design & Layouts</td><td>Technical Lead / Customer</td><td class="center">Activity D</td><td class="center">5 days</td><td>Volunteer Effort (65 hrs)</td></tr>
        <tr><td class="center">1.4.1</td><td>Auth & User Profiles</td><td>Technical Lead</td><td class="center">Activity E</td><td class="center">6 days</td><td>Volunteer Effort (Part of 250 hrs in 1.4)</td></tr>
        <tr><td class="center">1.4.2</td><td>AI Health Assistant Module</td><td>Technical Lead</td><td class="center">Activity G</td><td class="center">9 days</td><td>BDT 15,000 (LLM API Tokens) + Volunteer</td></tr>
        <tr><td class="center">1.4.3</td><td>Medicine Reminders Engine</td><td>Technical Lead</td><td class="center">Activity F</td><td class="center">8 days</td><td>BDT 4,500 (Local SMS Gateway) + Volunteer</td></tr>
        <tr><td class="center">1.4.4</td><td>Doctor Appointment Hub</td><td>Technical Lead</td><td class="center">Activity H</td><td class="center">6 days</td><td>Volunteer Effort (Mock Data)</td></tr>
        <tr><td class="center">1.4.5</td><td>Family Healthcare Dashboard</td><td>Technical Lead</td><td class="center">Activity E</td><td class="center">(incl.)</td><td>Volunteer Effort</td></tr>
        <tr><td class="center">1.4.6</td><td>Emergency Contacts Module</td><td>Technical Lead</td><td class="center">Activity I</td><td class="center">3 days</td><td>Volunteer Effort</td></tr>
        <tr><td class="center">1.5</td><td>System Integration</td><td>Technical Lead</td><td class="center">Activity J</td><td class="center">7 days</td><td>BDT 15,500 (Cloud VPS & Domain) + Volunteer (75 hrs)</td></tr>
        <tr><td class="center">1.6</td><td>Testing & Validation</td><td>Tech / Customer / Sustain</td><td class="center">Activity K, L</td><td class="center">4d, 6d</td><td>BDT 6,000 (Usability Trials in 1.6.4) + Volunteer (70 hrs)</td></tr>
        <tr><td class="center">1.7.1, 1.7.2</td><td>Feasibility & Delivery Options Comparison</td><td>PM / Finance Lead</td><td class="center">Activity M</td><td class="center">3 days</td><td>BDT 5,600 (10% Contingency Reserve) + Volunteer (15 hrs)</td></tr>
        <tr><td class="center">1.7.3</td><td>Risk Assessment & Prioritization</td><td>PM & Sustainability Lead</td><td class="center">Activity K & M</td><td class="center">(incl.)</td><td>Volunteer Effort (Activity K audit + Activity M register sign-off)</td></tr>
        <tr><td class="center">1.7.4</td><td>Social, Ethical & Sustainability Evaluation</td><td>Sustainability Lead</td><td class="center">Activity K</td><td class="center">(incl. in 4d)</td><td>Volunteer Effort (15 hrs in WBS 1.7)</td></tr>
        <tr><td class="center">1.8</td><td>Project Finalisation</td><td>PM / Technical Lead</td><td class="center">Activity M</td><td class="center">(incl.)</td><td>Volunteer Effort (30 hrs)</td></tr>
    </tbody>
</table>
<div class="caption">Table 7.1: WBS-to-Schedule-to-Budget Traceability Matrix</div>

<h2>References, Statutory Guidelines and Source Assumptions</h2>
<p>1. BAETE Bangladesh Accreditation Criteria ACC-MAN-02 Version 3.0, Section 5.2 and Tables 6.1–6.3 (Complex Engineering Problems WP1, WP2, WP6, WP7).<br>
2. CSE495 Project Guide: IT Project Management and Entrepreneurship, East West University, Department of Computer Science and Engineering, Course Instructor: Dr. Shamim H Ripon.<br>
3. Bangladesh Medical and Dental Council (BMDC) Act (Act No. LXI of 2010) and Code of Medical Ethics regarding digital health guidance and medical practice boundaries.<br>
4. Cyber Security Act (CSA) 2026, including amendments, Legislative and Parliamentary Affairs Division, Ministry of Law, Justice and Parliamentary Affairs / Information and Communication Technology Division, Government of Bangladesh.<br>
5. Personal Data Protection Act (PDPA) 2026, Information and Communication Technology Division, Ministry of Posts, Telecommunications and Information Technology, Government of Bangladesh.<br>
6. Directorate General of Health Services (DGHS) National Telemedicine Guidelines, Ministry of Health and Family Welfare, Government of Bangladesh.<br>
7. Bangladesh Telecommunication Regulatory Commission (BTRC) Guidelines on Application-to-Person (A2P) Local SMS Aggregators and Gateway Pricing.<br>
8. DigitalOcean and Amazon Web Services (AWS) Lightsail Cloud Compute and PostgreSQL Managed Service Pricing Benchmarks (2026).<br>
9. Google Gemini API and OpenAI Developer Platform Token Economics and Per-Million-Token Cost Benchmarks (2026).<br>
10. Brooke, J. (1996). SUS: A 'quick and dirty' usability scale. Usability Evaluation in Industry, Taylor & Francis.</p>

<div class="callout">
    <span class="callout-title">[STATUTORY NOTICE]</span> The project does not claim certified regulatory compliance; applicable data protection, cybersecurity, and healthcare requirements will be actively considered during system design and evaluation.
</div>

</body>
</html>
"""

    import base64
    with open("aon_network_diagram.png", "rb") as f:
        aon_b64 = base64.b64encode(f.read()).decode("utf-8")

    html_content = html_content.replace('src="aon_network_diagram.png"', f'src="data:image/png;base64,{aon_b64}"')

    raw_temp = "temp_raw_story.pdf"
    if os.path.exists(raw_temp):
        try: os.remove(raw_temp)
        except Exception: pass

    story = pymupdf.Story(html=html_content, archive=pymupdf.Archive('.'))
    writer = pymupdf.DocumentWriter(raw_temp)
    
    # Page rectangle (Letter 8.5 x 11 in points: 612 x 792)
    # Margins: 45 pt
    rect = pymupdf.Rect(45, 45, 612 - 45, 792 - 45)

    more = 1
    page_num = 1
    while more:
        device = writer.begin_page(pymupdf.Rect(0, 0, 612, 792))
        more, _ = story.place(rect)
        story.draw(device)
        writer.end_page()
        page_num += 1

    writer.close()
    
    # Now let's open the generated PDF and add running headers and footers using PyMuPDF!
    doc_final = pymupdf.open(raw_temp)
    total_pages = doc_final.page_count
    
    # Add running headers/footers to pages 2+
    for p_idx in range(1, total_pages):
        page = doc_final[p_idx]
        # Header (top right)
        header_text = "CSE495 Part E: Project Plan — ShusthoShathi AI (Team 4)"
        page.insert_text((612 - 45 - 240, 32), header_text, fontsize=8, color=(0.44, 0.50, 0.59))
        page.draw_line((45, 38), (612 - 45, 38), color=(0.80, 0.83, 0.88), width=0.5)
        
        # Footer (bottom left: University, bottom right: page number)
        footer_left = "Department of CSE, East West University | Milestone 2 (M2) Review"
        footer_right = f"Page {p_idx + 1} of {total_pages}"
        page.draw_line((45, 792 - 38), (612 - 45, 792 - 38), color=(0.80, 0.83, 0.88), width=0.5)
        page.insert_text((45, 792 - 26), footer_left, fontsize=8, color=(0.44, 0.50, 0.59))
        page.insert_text((612 - 45 - 55, 792 - 26), footer_right, fontsize=8, color=(0.44, 0.50, 0.59))

    try:
        doc_final.save(output_pdf)
        print(f"Successfully generated {output_pdf} ({total_pages} pages)")
    except Exception as e:
        alt_output = "CSE495_M2_Project_Plan_ShusthoShathi_AI_Updated.pdf"
        print(f"Primary output {output_pdf} locked ({e}), saving to {alt_output}")
        doc_final.save(alt_output)
        print(f"Successfully generated {alt_output} ({total_pages} pages)")
    finally:
        doc_final.close()
        if os.path.exists(raw_temp):
            try: os.remove(raw_temp)
            except Exception: pass
        if os.path.exists(output_pdf + ".tmp.pdf"):
            try: os.remove(output_pdf + ".tmp.pdf")
            except Exception: pass
        if os.path.exists("report_print.html"):
            try: os.remove("report_print.html")
            except Exception: pass

if __name__ == '__main__':
    build_pdf()
