# CSE495 — IT Project Management and Entrepreneurship
# Milestone 2 (M2): Project Progress Review I
## Part E – Project Plan (Complete First Draft)

**Project Title:** ShusthoShathi AI: A Smart Family Healthcare Assistance Platform  
**Course & Section:** CSE495 — Section 01  
**Team ID:** Team 4  
**Date of Submission / Review:** 11 November 2026  
**Instructor:** Dr. Shamim H Ripon, Professor, Department of Computer Science and Engineering, East West University  

---

### Team Members and Assigned Roles

| Student Name | Student ID | Designated Team Role | Main Report Responsibilities |
| :--- | :--- | :--- | :--- |
| **Miftahul Islam Tashfin** | 2022-3-60-034 | **Project Manager (PM)** | Planning, scope, WBS, schedule, critical path, coordination, and project control (Part E Lead) |
| **Nipu Basher** | 2022-3-60-265 | **Technical Lead** | System architecture, technical design, implementation activities, stack specification, and testing (Part C Lead, Part E Contributor) |
| **Abu Bokor Siddik** | 2022-3-60-044 | **Customer and Stakeholder Lead** | User requirements, stakeholder communication, survey design, and usability evaluation (Part B Lead, Part E Contributor) |
| **Redwan Ahmed** | 2022-3-60-155 | **Finance Lead** | Delivery budget estimation, BDT cost modeling, and delivery-option comparison (Part D Lead, Part E Contributor) |
| **Sadia Islam Dia** | 2022-3-60-062 | **Sustainability Lead** | Ethical, social, environmental, clinical safety, and sustainability considerations (Part F & G Lead, Part E Contributor) |

---

## 1. Scope and Acceptance Criteria

### 1.1 Project Objective
The objective of ShusthoShathi AI is to plan and develop a bilingual (Bangla and English), responsive web-based family healthcare assistance platform for individuals and caregivers in Bangladesh.

The platform will help users organise their family healthcare activities through an AI-powered health information assistant, medicine management and reminders, doctor appointment management, family healthcare profiles, and emergency contact information.

The system will provide general health information and healthcare organisation support. It will not replace professional medical advice, diagnosis, or treatment.

### 1.2 Project Scope
The initial implementation will focus on five core modules.

| No. | Core Module | Main Deliverables |
| :---: | :--- | :--- |
| **1** | **AI Health Assistant** | Bilingual AI assistant providing general health information with safety restrictions. |
| **2** | **Medicine Management and Reminders** | Medicine records, dosage schedules, reminder configuration and adherence tracking. |
| **3** | **Doctor Appointment Hub** | Doctor/appointment information and appointment creation and management. |
| **4** | **Family Healthcare Dashboard** | Family member profiles and a centralised view of healthcare information and activities. |
| **5** | **Emergency Contacts** | Saved emergency contact information that users can quickly access. |

**Supporting Deliverables:**
- Responsive web application interface.
- Bangla and English language support.
- User authentication and access control.
- Database and backend services.
- Integration of the five core modules.
- Testing, documentation and deployment planning.

### 1.3 Features Outside the Initial Scope
The following features may appear in the Figma design or be considered for future development, but they are not mandatory deliverables for the initial implementation:
- Medical records and health history vault.
- Prescription archive and management.
- Digital health card and QR code.
- Hospital and clinic finder.
- Pharmacy finder.
- Health insurance information.
- Telemedicine or video consultations.
- Online medicine purchasing and payment.

**The project will also exclude:**
- Medical diagnosis or personalised treatment recommendations.
- Writing or modifying medical prescriptions.
- Replacing doctors or other healthcare professionals.
- Direct integration with hospital electronic health record systems.
- Ambulance dispatch services.

These exclusions help keep the initial project achievable within the available time and resources.

### 1.4 Acceptance Criteria
The following criteria will be used to determine whether each main deliverable meets its requirements:

| Deliverable | Acceptance Criteria | Verification Method |
| :--- | :--- | :--- |
| **Responsive web application** | The application must work properly on desktop, tablet and mobile screen sizes. | Responsive testing on different screen sizes and browsers. |
| **AI Health Assistant** | Users must be able to ask general health-related questions in Bangla and English and receive informational responses with appropriate safety restrictions. | Functional testing using sample questions in both languages and safety-related test cases. |
| **Medicine Management and Reminders** | Users must be able to add, edit and manage medicine information, configure schedules and receive reminders at the selected times. | Functional testing of medicine records, schedules and reminder behaviour. |
| **Doctor Appointment Hub** | Users must be able to view available doctor/appointment information and create, view or manage appointment records. | Testing the complete appointment management workflow. |
| **Family Healthcare Dashboard** | Users must be able to manage family member profiles and view relevant healthcare information from a central dashboard. | Testing profile management and dashboard information display. |
| **Emergency Contacts** | Users must be able to save, update and access emergency contact information easily. | Functional testing of contact creation, editing and access. |
| **Bilingual interface** | Users must be able to switch between Bangla and English, with the main interface content displayed in the selected language. | Language-switching and interface testing. |
| **Authentication and access control** | Users must be able to access their accounts securely, and protected information must only be available to authorised users. | Authentication and access-control testing. |

### 1.5 Assumptions and Constraints

**Assumptions:**
- The initial solution will be developed as a responsive web application rather than separate native Android and iOS applications.
- The five core modules will receive implementation priority.
- External AI, notification or other third-party services will depend on their availability and cost.
- AI responses will be limited to general health information.
- Additional features will only be considered after evaluating project requirements, feasibility and available resources.

**Constraints:**
- Limited project time and student resources.
- Limited implementation budget.
- Dependence on external services for certain functionalities.
- Need to maintain user privacy and responsible handling of healthcare information.

### 1.6 Expected Project Outcome
The expected outcome is a planned and evaluated bilingual family healthcare assistance web application that provides the five core modules. The project will also produce the necessary technical documentation, implementation schedule, budget estimates, risk assessment and project evaluation.

---

## 2. Work Breakdown Structure (WBS)

### 2.1 WBS Overview
The Work Breakdown Structure divides the implementation of ShusthoShathi AI into manageable work packages. Each package represents a major area of work required to plan, design, implement, test and finalise the proposed system.

The WBS follows the five approved core modules and includes the supporting activities required to deliver the complete web application.

### 2.2 WBS Structure and Responsible Roles
Responsibility is assigned according to the five team roles defined in the M1 proposal. The responsible person coordinates the work and may collaborate with other team members.

| WBS ID | Work Package / Activity | Responsible Role |
| :---: | :--- | :--- |
| **1.1** | **Project Planning and Requirements** | |
| 1.1.1 | Define project scope and objectives | Project Manager |
| 1.1.2 | Identify and analyse user requirements | Customer and Stakeholder Lead |
| 1.1.3 | Define deliverables and acceptance criteria | Project Manager |
| 1.1.4 | Prepare project documentation | Project Manager |
| **1.2** | **System Design and Architecture** | |
| 1.2.1 | Design overall system architecture | Technical Lead |
| 1.2.2 | Design database structure | Technical Lead |
| 1.2.3 | Design authentication and access control | Technical Lead |
| 1.2.4 | Define AI safety and response boundaries | Technical Lead |
| **1.3** | **UI/UX Design** | |
| 1.3.1 | Design dashboard and navigation | Technical Lead |
| 1.3.2 | Design Bangla and English interfaces | Technical Lead |
| 1.3.3 | Design responsive layouts | Technical Lead |
| 1.3.4 | Review and validate user flows | Customer and Stakeholder Lead |
| **1.4** | **Core Module Development** | |
| 1.4.1 | Develop authentication and user profiles | Technical Lead |
| 1.4.2 | Develop AI Health Assistant | Technical Lead |
| 1.4.3 | Develop Medicine Management and Reminders | Technical Lead |
| 1.4.4 | Develop Doctor Appointment Hub | Technical Lead |
| 1.4.5 | Develop Family Healthcare Dashboard | Technical Lead |
| 1.4.6 | Develop Emergency Contacts | Technical Lead |
| **1.5** | **System Integration** | |
| 1.5.1 | Integrate frontend and backend | Technical Lead |
| 1.5.2 | Integrate database services | Technical Lead |
| 1.5.3 | Integrate AI services | Technical Lead |
| 1.5.4 | Integrate medicine reminder functionality | Technical Lead |
| 1.5.5 | Integrate bilingual functionality | Technical Lead |
| **1.6** | **Testing and Validation** | |
| 1.6.1 | Perform functional testing | Technical Lead |
| 1.6.2 | Perform responsive testing | Technical Lead |
| 1.6.3 | Perform security and access-control testing | Technical Lead |
| 1.6.4 | Conduct usability evaluation | Customer and Stakeholder Lead |
| 1.6.5 | Resolve identified issues | Technical Lead |
| **1.7** | **Project Evaluation** | |
| 1.7.1 | Estimate implementation costs | Finance Lead |
| 1.7.2 | Compare alternative delivery options | Finance Lead |
| 1.7.3 | Identify and evaluate project risks | Project Manager |
| 1.7.4 | Evaluate social, environmental and ethical considerations | Sustainability Lead |
| **1.8** | **Project Finalisation** | |
| 1.8.1 | Prepare technical documentation | Technical Lead |
| 1.8.2 | Prepare user documentation | Project Manager |
| 1.8.3 | Prepare deployment plan | Technical Lead |
| 1.8.4 | Conduct final project review | Project Manager |

### 2.3 WBS Deliverables
Each major work package will produce the following outputs:

| WBS ID | Expected Output |
| :---: | :--- |
| **1.1** | Approved project scope, requirements and acceptance criteria. |
| **1.2** | System architecture, database design and security plan. |
| **1.3** | Responsive bilingual UI/UX design and validated user flows. |
| **1.4** | Five developed core application modules. |
| **1.5** | Integrated application components and connected services. |
| **1.6** | Testing results, usability feedback and resolved issues. |
| **1.7** | Preliminary budget, delivery-option comparison and risk evaluation. |
| **1.8** | Technical documentation, user documentation and deployment plan. |

---

## 3. Schedule, PERT and Critical Path

### 3.1 Schedule Overview and Estimation Methodology
The implementation schedule translates the WBS work packages into discrete, sequenced activities. Durations are measured in **working days** (5 working days per week).

To model engineering uncertainty realistically, activity durations are estimated using three-point PERT estimation:
- **Optimistic duration ($a$)**: Minimal completion time under ideal conditions.
- **Most likely duration ($m$)**: Realistic completion time under normal conditions.
- **Pessimistic duration ($b$)**: Maximum completion time if technical challenges arise.

The PERT expected duration ($t_e$) and variance ($\sigma^2$) are calculated as:

$$t_e = \frac{a + 4m + b}{6}, \qquad \sigma^2 = \left(\frac{b - a}{6}\right)^2$$

### 3.2 Activity List, Dependencies and PERT Estimates
The implementation is broken down into **13 discrete activities (A through M)** directly mapped to the WBS work packages:

| Act ID | WBS Ref | Activity Description | Responsible Role | Predecessors | $a$ | $m$ | $b$ | Expected $t_e$ (Days) | Variance $\sigma^2$ (Days$^2$) |
| :---: | :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **A** | 1.1 | Project Planning & Requirements Analysis | Project Manager / Customer Lead | — | 3 | 5 | 7 | **5.00** | 0.4444 (4/9) |
| **B** | 1.2.1–3 | System Architecture & Database Structure Design | Technical Lead | A | 4 | 6 | 8 | **6.00** | 0.4444 (4/9) |
| **C** | 1.2.4 | AI Safety & Response Boundary Specification | Technical Lead / Sustainability Lead | A | 3 | 4 | 5 | **4.00** | 0.1111 (1/9) |
| **D** | 1.3 | Bilingual UI/UX Design & Responsive Layouts | Technical Lead / Customer Lead | A | 3 | 5 | 7 | **5.00** | 0.4444 (4/9) |
| **E** | 1.4.1, 1.4.5 | Authentication, User Profiles & Family Dashboard Dev | Technical Lead | B, D | 4 | 6 | 8 | **6.00** | 0.4444 (4/9) |
| **F** | 1.4.3 | Medicine Management & Reminders Engine Dev | Technical Lead | E | 5 | 7 | 15 | **8.00** | 2.7778 (25/9) |
| **G** | 1.4.2 | AI Health Assistant Module & Safety Filter Dev | Technical Lead | C, E | 6 | 9 | 12 | **9.00** | 1.0000 (9/9) |
| **H** | 1.4.4 | Doctor Appointment Hub Module Dev | Technical Lead | E | 4 | 6 | 8 | **6.00** | 0.4444 (4/9) |
| **I** | 1.4.6 | Emergency Contacts Module Dev | Technical Lead | E | 2 | 3 | 4 | **3.00** | 0.1111 (1/9) |
| **J** | 1.5 | System Integration & Service Connection | Technical Lead | F, G, H, I | 5 | 7 | 9 | **7.00** | 0.4444 (4/9) |
| **K** | 1.6.3, 1.7.4 | Security, Access-Control & Clinical Safety Audit | Sustainability Lead / Tech Lead | J | 3 | 4 | 5 | **4.00** | 0.1111 (1/9) |
| **L** | 1.6.1, 1.6.4 | Functional, Responsive & Usability Evaluation | Customer Lead / Tech Lead | J | 4 | 6 | 8 | **6.00** | 0.4444 (4/9) |
| **M** | 1.7, 1.8 | Technical Documentation, Deployment & Review | Project Manager / Finance Lead | K, L | 2 | 3 | 4 | **3.00** | 0.1111 (1/9) |

### 3.3 Activity-on-Node (AON) Network Diagram

```mermaid
flowchart LR
    Start([Start Day 0]) --> A["A: Planning & Requirements (5d)"]
    A --> B["B: Architecture & DB Design (6d)"]
    A --> C["C: AI Safety Spec (4d)"]
    A --> D["D: Bilingual UI/UX (5d)"]
    
    B --> E["E: Auth & Family Dashboard (6d)"]
    D --> E
    
    E --> F["F: Medicine Reminders (8d)"]
    C --> G["G: AI Health Assistant (9d)"]
    E --> G
    E --> H["H: Doctor Appointment Hub (6d)"]
    E --> I["I: Emergency Contacts (3d)"]
    
    F --> J["J: System Integration (7d)"]
    G --> J
    H --> J
    I --> J
    
    J --> K["K: Security & Safety Audit (4d)"]
    J --> L["L: Usability & Functional Testing (6d)"]
    
    K --> M["M: Deployment & Final Review (3d)"]
    L --> M
    M --> Finish([Finish: Day 42])

    classDef critical fill:#ffcccc,stroke:#cc0000,stroke-width:3px,font-weight:bold;
    classDef noncritical fill:#e6f3ff,stroke:#3366cc,stroke-width:1px;
    
    class A,B,E,G,J,L,M critical;
    class C,D,F,H,I,K noncritical;
```

### 3.4 Forward and Backward Pass Table (Schedule Logic)

Using the forward pass to establish Earliest Start ($ES$) and Earliest Finish ($EF$), and the backward pass for Latest Start ($LS$), Latest Finish ($LF$), and Total Float ($TF = LS - ES = LF - EF$):

| Act ID | Predecessors | $t_e$ | $ES$ | $EF$ | $LS$ | $LF$ | Total Float ($TF$) | Free Float ($FF$) | Critical Status |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **A** | — | 5 | 0 | 5 | 0 | 5 | **0** | 0 | **CRITICAL** |
| **B** | A | 6 | 5 | 11 | 5 | 11 | **0** | 0 | **CRITICAL** |
| **C** | A | 4 | 5 | 9 | 13 | 17 | **8** | 8 | Non-critical |
| **D** | A | 5 | 5 | 10 | 6 | 11 | **1** | 1 | Non-critical |
| **E** | B, D | 6 | 11 | 17 | 11 | 17 | **0** | 0 | **CRITICAL** |
| **F** | E | 8 | 17 | 25 | 18 | 26 | **1** | 1 | Near-critical |
| **G** | C, E | 9 | 17 | 26 | 17 | 26 | **0** | 0 | **CRITICAL** |
| **H** | E | 6 | 17 | 23 | 20 | 26 | **3** | 3 | Non-critical |
| **I** | E | 3 | 17 | 20 | 23 | 26 | **6** | 6 | Non-critical |
| **J** | F, G, H, I | 7 | 26 | 33 | 26 | 33 | **0** | 0 | **CRITICAL** |
| **K** | J | 4 | 33 | 37 | 35 | 39 | **2** | 2 | Non-critical |
| **L** | J | 6 | 33 | 39 | 33 | 39 | **0** | 0 | **CRITICAL** |
| **M** | K, L | 3 | 39 | 42 | 39 | 42 | **0** | 0 | **CRITICAL** |

### 3.5 Critical Path and Schedule Risk Analysis

1. **Critical Path**:
   $$\mathbf{A \rightarrow B \rightarrow E \rightarrow G \rightarrow J \rightarrow L \rightarrow M}$$
2. **Total Project Duration ($T_e$)**: **42 working days** (~8.4 weeks).
3. **Critical Path Variance ($\sigma^2_{CP}$)**:
   $$\sigma^2_{CP} = \frac{4}{9} + \frac{4}{9} + \frac{4}{9} + \frac{9}{9} + \frac{4}{9} + \frac{4}{9} + \frac{1}{9} = \frac{30}{9} \approx 3.3333 \text{ days}^2$$
4. **Standard Deviation ($\sigma_{CP}$)**:
   $$\sigma_{CP} = \sqrt{3.3333} \approx 1.83 \text{ working days}$$
5. **Schedule Reserve & Normal Approximation**:
   - Under standard PERT normal distribution approximation ($Z = \frac{T_s - T_e}{\sigma_{CP}}$), the probability of completing within expected duration ($T_s = 42$, $Z = 0$) is $\mathbf{P \approx 50.0\%}$.
   - **Planned Delivery Baseline**: **60 working days** (~12 working weeks / 3 months), establishing an explicit **18-working-day management schedule reserve** beyond the 42-day PERT expected duration, well within the available 60–80 working-day (12–16 week) semester window.
   - **Management Reserve Clarification**: The 18-working-day reserve is designed as a practical managerial buffer rather than an absolute statistical guarantee. In practice, student availability variations and near-critical paths introduce potential schedule shifts that theoretical normal distribution models cannot fully capture.

> **Near-Critical Activity Alert**: Two activities are near-critical with only **1 day of float** ($TF = 1$):
> - **Activity D** (Bilingual UI/UX Design & Shell): $TF = 1$ day.
> - **Activity F** (Medicine Reminders Engine): $TF = 1$ day.
> Any delay exceeding 1 day in either activity will immediately create a parallel critical path.

---

## 4. Resources and Budget

### 4.1 Resource Requirements & Workload Distribution (630 Hours)

1. **Human Resources**:
   - Implementation effort is modeled based on a baseline planning assumption of an average contribution of 15 hours per week per student across the 5 team members over the 8.4-working-week PERT duration (630 total student-hours). This estimate serves as an academic planning benchmark rather than a rigid quota.
   - Effort is distributed across WBS: 1.1 (50h), 1.2 (60h), 1.3 (65h), 1.4 (250h), 1.5 (75h), 1.6 (70h), 1.7 (30h), 1.8 (30h) = Exactly 630 hours.

### 4.2 Technical Architecture: Approved Project Principles vs Proposed Candidate Technologies

- **Formally Approved Architectural Principles**: Responsive web application accessible across desktop, tablet, and mobile viewports; strict zero-diagnosis AI health information boundary with emergency redirection; relational data modeling ensuring data isolation between distinct family accounts; client-side dynamic internationalization (i18n) for real-time Bangla and English switching; role-based access control (RBAC) governing family profiles.
- **Proposed Candidate Technologies (Subject to Milestone 3 Architecture Gate Approval)**: Relational database proposed using PostgreSQL; session management proposed using encrypted JWT with HTTP-only cookies; password security proposed via bcrypt hashing (cost factor >= 10); staging deployment proposed using Docker containers on Linux VPS; frontend candidate using Next.js / React; backend candidate using Node.js / FastAPI; task queue candidate using Redis / BullMQ; SMS delivery candidate via local Bangladesh aggregators (SSL Wireless / Greenweb).

### 4.3 Preliminary Bottom-Up Delivery Budget in BDT (Option A)

In accordance with the CSE495 Project Guide, the implementation budget represents the **one-off delivery expenditure** to design, build, and test the proposed system. Volunteer student engineering effort is tracked and valued separately from out-of-pocket cash disbursements:

| WBS Ref | Cost Category / Line Item | Description & Traceable Assumptions | Cash Outlay (BDT) | Internal Effort (Hours) | Volunteer Effort Valuation (BDT @ 250/hr) | Total Economic Cost (BDT) |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: |
| **1.2, 1.5** | **Cloud Hosting & Infrastructure** | 6 months VPS hosting (4GB RAM, 2 vCPU on DigitalOcean / AWS Lightsail @ \$18/mo) + `.com.bd` domain and SSL certificate | 15,500 | 20 | 5,000 | 20,500 |
| **1.4.2, 1.5.3** | **AI API Tokens & NLP Services** | Pilot LLM tokens for bilingual query evaluation, system prompt testing, and safety filter validation (~10M tokens) | 15,000 | 40 | 10,000 | 25,000 |
| **1.4.3, 1.5.4** | **Bangladesh SMS Gateway** | Local SMS gateway (SSL Wireless / Greenweb) for critical medicine reminders and OTP (5,000 SMS @ BDT 0.45/SMS + setup fee) | 4,500 | 15 | 3,750 | 8,250 |
| **1.2.4, 1.6.3** | **Clinical Safety Review** | Honorarium for 3 review sessions with registered MBBS physicians to audit AI response safety boundaries and disclaimer accuracy | 15,000 | 20 | 5,000 | 20,000 |
| **1.6.4** | **Usability Evaluation Incentives** | Travel stipend & token honorarium for 20 caregiver field trial participants (BDT 300 / participant) | 6,000 | 40 | 10,000 | 16,000 |
| **1.1–1.8** | **Software Engineering & Management** | Requirements, UI/UX, core development, integration, and project management across 5 roles (495 hours) | — | 495 | 123,750 | 123,750 |
| **1.7.3** | **Contingency Reserve** | Exactly 10% cash reserve on base cash expenses (10% of BDT 56,000) for price shifts | 5,600 | — | — | 5,600 |
| **TOTALS** | **Option A (Phased Implementation)** | **One-off delivery costs** | **BDT 61,600** | **630 hrs** | **BDT 157,500** | **BDT 219,100** |

*Note: Student labor is performed as university coursework; its economic value is benchmarked at BDT 250/hour for junior software engineering effort.*

### 4.4 Comparison of Delivery Options

| Comparison Dimension | Option A: Phased Implementation (Recommended MVP) | Option B: Single Integrated Launch (Big-Bang All Modules) |
| :--- | :--- | :--- |
| **Delivery Scope** | Five core modules (AI Assistant, Medicine Reminders, Appointment Hub, Family Dashboard, Emergency Contacts) | Full 12 modules (including Medical Vault, Pharmacy Finder, Insurance Hub, Hospital Finder, OCR) |
| **Implementation Duration** | **42 working days** PERT / 60-day planned window (8.4 to 12 working weeks) | **68 working days** (approx. 13.6 working weeks) |
| **Cash Outlay (BDT)** | **BDT 61,600** (fully self-fundable by student team) | **BDT 164,450** (preliminary comparative estimate requiring external sponsorship) |
| **Internal Student Effort** | **630 hours** (valued at BDT 157,500) | **1,050 hours** (valued at BDT 262,500) |
| **Total Economic Cost** | **BDT 219,100** | **BDT 426,950** |
| **Cash Savings with Option A** | Base baseline | Option A yields cash savings of **BDT 102,850 (approx. 62.5% cash reduction)** |
| **Clinical & Safety Risk** | **Low**: Safety focus concentrated on AI prompt boundaries and reminder reliability | **High**: Expanded liability regarding unverified clinic data, doctor credentials, and prescription OCR errors |
| **Coursework Feasibility** | **High Feasibility**: Perfectly aligned with the 60-working-day planned baseline and 60–80 working-day semester window, preserving an 18-day schedule reserve for defect remediation and academic milestones | **Elevated Schedule Risk**: Although its estimated 68 working days falls within the 60–80 working-day semester window, it exceeds the 60-day planned delivery baseline and eliminates virtually all schedule reserve (leaving negligible buffer for defects or delays across 12 modules), creating severe exposure to coursework submission deadlines |

### 4.5 Preferred Option Justification (R5 Sustainable Choice)
**Option A (Phased Implementation)** is selected as the preferred delivery strategy because:
1. **Financial Sustainability**: It reduces upfront cash expenditure by **62.5%** (saving BDT 102,850), keeping initial spending feasible under an academic budget.
2. **Clinical Safety & Governance**: Focused validation on the AI Assistant and Medicine Reminder engine avoids the ethical and legal exposure of prescription digitization and unverified clinic listings.
3. **Schedule Feasibility**: Option A achieves an expected PERT completion of 42 working days and fits comfortably within the 60-day planned baseline, preserving an 18-day schedule reserve. In contrast, Option B's 68-day estimate exceeds the 60-day planned baseline, exhausting the available schedule reserve and leaving the team vulnerable to semester cutoff deadlines.

---

## 5. Risk and Project Control

### 5.1 Prioritized Risk Register

| Risk ID | Risk Description | Category | Prob ($P$) | Impact ($I$) | Severity ($P \times I$) | Responsible Role | Preventative & Contingency Mitigation Strategy |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- | :--- |
| **R-01** | **AI Medical Hallucination**: AI Assistant generates inaccurate, clinically misleading, or harmful advice in Bangla. | Clinical / Ethical | 2 | 5 | **10 (High)** | Sustainability Lead | Implement deterministic system prompt guardrails enforcing zero diagnosis; rule-based regex interceptor for red-flag emergency symptoms (e.g., chest pain) with instant redirection to 999/16263; clinical review by registered MBBS doctors. |
| **R-02** | **Reminder Notification Drop**: Mobile OS battery savers terminate background web push notifications, causing missed medicine doses. | Technical | 4 | 4 | **16 (High)** | Technical Lead | Hybrid notification architecture: pairing in-app/web push notifications with an automated local SMS gateway fallback for critical doses; providing clear onboarding instructions for whitelisting notifications. |
| **R-03** | **Caregiver Data Privacy Breach**: Unauthorized viewing of sensitive family medical information or profile cross-contamination. | Security | 2 | 4 | **8 (Medium)** | Technical Lead | Implement server-side Role-Based Access Control (RBAC); encrypted JWT sessions; row-level data isolation in PostgreSQL; secure password hashing with bcrypt. |
| **R-04** | **Stakeholder Survey Shortfall**: Failure to collect $N \ge 50$ valid, completed survey responses before M3. | Operational | 3 | 3 | **9 (Medium)** | Customer Lead | Deploy survey across multiple channels (student networks, community caregivers, clinic waiting rooms); active screening log with clear inclusion/exclusion criteria; weekly response tracking. |
| **R-05** | **Critical Path Milestone Delay**: Schedule slippage in AI Assistant development (Activity G) or system integration (Activity J). | Schedule | 3 | 4 | **12 (High)** | Project Manager | Weekly progress tracking; maintain a 3-day buffer before course deadlines; activate scope-shedding protocol to simplify secondary appointment features if core integration slips. |
| **R-06** | **Third-Party API Cost Surge**: Excessive LLM token consumption or SMS gateway usage exhausts the cash budget. | Financial | 2 | 3 | **6 (Low)** | Finance Lead | Implement hard monthly billing caps on API providers (\$15/mo on LLM API); enforce rate limiting per user IP and phone number; maintain a 10% cash contingency reserve. |

### 5.2 Project Control and Tracking Approach
1. **Weekly Progress Monitoring**:
   - Sprint review held every Monday evening to assess task completion against the WBS and update the shared tracker.
   - Shared contribution tracker recording: Task ID, Assigned Owner, Target Date, Actual Hours, Verifiable Deliverable Link, and Peer Reviewer.
2. **Team Communication Protocols**:
   - Daily coordination and technical discussions via team Discord/WhatsApp channel.
   - GitHub repository as the primary repository for design artifacts and documentation; changes require peer approval.

### 5.3 Scope Change Control Procedure
To prevent feature creep, any proposed addition or modification to the scope must follow a formal 4-step procedure:
1. **Change Request (CR) Submission**: Team member documents the proposed change, rationale, and affected modules.
2. **Technical Feasibility Assessment**: Technical Lead evaluates architectural impact and implementation effort.
3. **Schedule & Budget Impact Assessment**: Project Manager and Finance Lead evaluate impact on critical path float and budget.
4. **Team Approval & Baseline Update**: Unanimous or majority agreement required before updating the project baseline.

---

## 6. Team Charter and Contribution Tracking

### 6.1 Team Charter Overview
Team 4 operates under an agreed Team Charter:
- **Decision-Making**: Technical choices are led by the Technical Lead; scope, schedule, and process decisions are managed by the Project Manager. Disagreements are resolved through discussion and consensus, or by majority vote if necessary.
- **Participation & Conduct**: All five members attend mandatory weekly coordination sessions. Notice of absence must be given at least 24 hours in advance with valid academic justification.
- **Review Standards**: Every deliverable must be reviewed and approved by a designated peer before final inclusion.

### 6.2 Team Roles and Distribution of Responsibilities

| Team Member | Student ID | Assigned Role | Main Responsibility |
| :--- | :--- | :--- | :--- |
| **Miftahul Islam Tashfin** | 2022-3-60-034 | **Project Manager** | Scope baseline, WBS decomposition, schedule development, PERT critical path calculation, progress tracking, meeting minutes, and project control (Part E Lead). |
| **Nipu Basher** | 2022-3-60-265 | **Technical Lead** | Figma UI/UX architecture analysis, technical stack specification, activity duration estimates, module engineering, and testing (Part C Lead, Part E Contributor). |
| **Abu Bokor Siddik** | 2022-3-60-044 | **Customer & Stakeholder Lead** | Stakeholder research design ($N \ge 50$ survey), user requirements identification, user persona definitions, and usability acceptance criteria (Part B Lead, Part E Contributor). |
| **Redwan Ahmed** | 2022-3-60-155 | **Finance Lead** | Delivery budget formulation, BDT cost estimation, delivery options comparison, and financial assumption modeling (Part D Lead, Part E Contributor). |
| **Sadia Islam Dia** | 2022-3-60-062 | **Sustainability Lead** | Clinical safety governance, AI response guardrails, ethical considerations, legal/IP compliance, and risk register management (Part F & G Lead, Part E Contributor). |

### 6.3 Verifiable Contribution Tracker (M1 to M2 Review)

| Member Name | Role | Tasks Completed (M1 to M2) | Verified Hours | Primary Verifiable Deliverable | Peer Reviewer |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **Miftahul Islam Tashfin** | Project Manager | - Defined project scope baseline and out-of-scope boundaries.<br>- Structured 3-level WBS and assigned work package IDs.<br>- Formulated PERT schedule logic, forward/backward pass, and critical path.<br>- Coordinated team meetings and compiled Part E draft. | **32 hrs** | Part E Sections 1.1–1.6, 2.1–2.4, 3.1–3.5, and meeting minutes. | Nipu Basher |
| **Nipu Basher** | Technical Lead | - Conducted comprehensive architectural analysis of Figma design.<br>- Defined technical stack, database schema, and component structure.<br>- Estimated three-point PERT activity durations ($a, m, b$).<br>- Designed AON network diagram and technical acceptance criteria. | **34 hrs** | WBS technical packages (1.2, 1.4, 1.5), network diagram, and stack spec. | Redwan Ahmed |
| **Abu Bokor Siddik** | Customer & Stakeholder Lead | - Designed structured bilingual stakeholder survey questionnaire.<br>- Conducted pilot testing of survey with initial caregiver participants.<br>- Formulated usability acceptance criteria and user journey maps.<br>- Validated core module user flows against caregiver pain points. | **30 hrs** | WBS 1.1.2, acceptance criteria verification methods, and survey draft. | Sadia Islam Dia |
| **Redwan Ahmed** | Finance Lead | - Formulated bottom-up delivery budget in BDT from WBS work packages.<br>- Gathered traceable pricing for cloud VPS, SMS gateway, and LLM tokens.<br>- Modelled financial comparison between Option A and Option B.<br>- Calculated volunteer engineering hours and economic valuation. | **28 hrs** | Part E Sections 4.2–4.4, budget table, and cost comparison matrix. | Miftahul Islam Tashfin |
| **Sadia Islam Dia** | Sustainability Lead | - Researched Bangladesh healthcare legal boundaries and medical liabilities.<br>- Formulated zero-diagnosis AI safety guardrails and triage redirects.<br>- Constructed prioritized Risk Register with severity scores and owners.<br>- Audited bilingual interface accessibility and data privacy controls. | **28 hrs** | WBS 1.2.4, Risk Register (5.1), and ethical safeguard specification. | Abu Bokor Siddik |

### 6.4 Peer Review Readiness
Following the M2 Progress Review I presentation, all five team members will independently submit confidential peer review ratings within 24 hours via the department portal.

---

## 7. Traceability Matrix: WBS to Schedule, Budget, and Team Roles

| WBS ID | Work Package Name | Responsible Role | Schedule Activity | Duration ($t_e$) | Delivery Budget Allocation |
| :---: | :--- | :--- | :---: | :---: | :--- |
| **1.1** | Project Planning & Requirements | Project Manager / Customer Lead | **Activity A** | 5 days | Volunteer effort (student hours) |
| **1.2** | System Design & Architecture | Technical Lead | **Activity B, C** | 6d, 4d | BDT 15,000 (Clinical consultation for 1.2.4) |
| **1.3** | UI/UX Design & Layouts | Technical Lead / Customer Lead | **Activity D** | 5 days | Volunteer effort (student hours) |
| **1.4.1** | Auth & User Profiles | Technical Lead | **Activity E** | 6 days | Volunteer effort (student hours) |
| **1.4.2** | AI Health Assistant Module | Technical Lead | **Activity G** | 9 days | BDT 15,000 (LLM API tokens) |
| **1.4.3** | Medicine Management & Reminders | Technical Lead | **Activity F** | 8 days | BDT 4,500 (Local SMS gateway) |
| **1.4.4** | Doctor Appointment Hub | Technical Lead | **Activity H** | 6 days | Volunteer effort (student hours) |
| **1.4.5** | Family Healthcare Dashboard | Technical Lead | **Activity E** | (included) | Volunteer effort (student hours) |
| **1.4.6** | Emergency Contacts Module | Technical Lead | **Activity I** | 3 days | Volunteer effort (student hours) |
| **1.5** | System Integration | Technical Lead | **Activity J** | 7 days | BDT 15,500 (Cloud VPS & domain) |
| **1.6** | Testing & Validation | Tech Lead / Customer Lead / Sustainability | **Activity K, L** | 4d, 6d | BDT 6,000 (Usability trial honoraria) |
| **1.7.1, 1.7.2** | Feasibility & Delivery Option Comparison | Finance Lead / PM | **Activity M** | 3 days | BDT 5,600 (10% Contingency reserve) |
| **1.7.3** | Risk Assessment & Prioritization | Project Manager / Sustainability Lead | **Activity K & M** | (included) | Volunteer effort (K: Safety/Privacy Audit; M: Risk Register Sign-off) |
| **1.7.4** | Social, Ethical & Sustainability Evaluation | Sustainability Lead | **Activity K** | (incl. in 4d) | Volunteer effort (student hours) |
| **1.8** | Project Finalisation | Project Manager / Technical Lead | **Activity M** | (included) | Volunteer effort (student hours) |

---

## References, Statutory Guidelines and Source Assumptions

1. **BAETE Bangladesh Accreditation Criteria** ACC-MAN-02 Version 3.0, Section 5.2 and Tables 6.1–6.3 (Complex Engineering Problems WP1, WP2, WP6, WP7).
2. **CSE495 Project Guide: IT Project Management and Entrepreneurship**, East West University, Department of Computer Science and Engineering, Course Instructor: Dr. Shamim H Ripon.
3. **Bangladesh Medical and Dental Council (BMDC) Act** (Act No. LXI of 2010) and Code of Medical Ethics regarding digital health guidance and medical practice boundaries.
4. **Cyber Security Act (CSA) 2026**, including amendments, Legislative and Parliamentary Affairs Division, Ministry of Law, Justice and Parliamentary Affairs / Information and Communication Technology Division, Government of Bangladesh.
5. **Personal Data Protection Act (PDPA) 2026**, Information and Communication Technology Division, Ministry of Posts, Telecommunications and Information Technology, Government of Bangladesh.
6. **Directorate General of Health Services (DGHS) National Telemedicine Guidelines**, Ministry of Health and Family Welfare, Government of Bangladesh.
7. **Bangladesh Telecommunication Regulatory Commission (BTRC) Guidelines** on Application-to-Person (A2P) Local SMS Aggregators and Gateway Pricing.
8. **DigitalOcean and Amazon Web Services (AWS) Lightsail Cloud Compute and PostgreSQL Managed Service Pricing Benchmarks** (2026).
9. **Google Gemini API and OpenAI Developer Platform Token Economics and Per-Million-Token Cost Benchmarks** (2026).
10. **Brooke, J. (1996)**. *SUS: A 'quick and dirty' usability scale*. Usability Evaluation in Industry, Taylor & Francis.

> **Statutory Notice**: The project does not claim certified regulatory compliance; applicable data protection, cybersecurity, and healthcare requirements will be actively considered during system design and evaluation.

