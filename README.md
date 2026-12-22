# ShusthoShathi AI (সুস্থসাথী এআই)
### Smart Family Healthcare Assistance Platform for Bangladesh
> **CSE495 Project — Final Submission (prototype source code)**  
> **Institution:** East West University, Department of Computer Science & Engineering  
> **Team:** Team 4 (T04)

**Live prototype:** https://shusthoshathi.vercel.app (demo login: demo@shusthoshathi.ai / DemoUser123!).
No installation is needed to try it. To run it locally, see section 5. `node_modules` is not included; `npm install` restores it.

---

## 1. Project Overview & Context

In Bangladesh, informal family caregivers bear the daily burden of managing multiple chronic prescriptions, medical histories across paper documents, and clinic visits for aging parents and children. During critical moments, navigating fragmented helplines or misinterpreting symptoms poses severe risks.

**ShusthoShathi AI** is a responsive, bilingual (**Bangla & English**) web application engineered specifically for families and caregivers in Bangladesh. The platform unifies daily healthcare management under **five approved core modules**, enforced by strict **clinical safety boundaries** and consideration of the **Cyber Security Ordinance 2025** and the **Personal Data Protection Ordinance 2025** (no compliance is claimed).

---

## 2. Approved Five Core Modules

| No. | Core Module | Key Features & Implementation |
|---|---|---|
| **01** | **AI Health Information Assistant** | • Bilingual query answering (Bangla & English)<br>• **Emergency Red-Flag Interceptor** (instantly flags chest pain, stroke, breathing distress, severe bleeding with 999/16263 routing)<br>• **Strict Non-Diagnostic Boundary** (no drug prescribing, no clinical diagnoses; mandatory disclaimer appended to every answer)<br>• Dual engine: Embedded Bangladesh health knowledge base + open-weights model (Qwen3 Next 80B, fallback gpt-oss-120b) via Vercel AI Gateway or any OpenAI-compatible API (`AI_MODEL`) |
| **02** | **Medicine Management & Reminders** | • Full CRUD for prescriptions and dosages (Morning, Afternoon, Night, Timing with meals)<br>• **Interactive Daily Adherence Log**: 1-click **Taken** or **Missed** status updating with timestamps<br>• Today's adherence summary (doses taken / scheduled) on the dashboard; marks persist after reload<br>• In-browser reminder alerts when a dose is due (while a tab is open)<br>• Color-coded dosage schedule breakdown |
| **03** | **Doctor Appointment Hub** | • Comprehensive consultation organizer: Doctor name, specialty, hospital/clinic, date, time, consultation fee, and prep notes<br>• Automated categorized view: **Upcoming Visits** vs **Past Consultations**<br>• 1-click visit status management (Scheduled, Completed, Cancelled)<br>• Filter appointments by active family member |
| **04** | **Family Healthcare Dashboard** | • Multi-member profile records (Name, relationship, date of birth, blood group, chronic conditions, known allergies)<br>• **1-Click Caregiver Profile Switcher**: Instantly toggle the active family member across the entire app without re-logging in<br>• Centralized health summary cards and member metrics |
| **05** | **Emergency Contacts & Helplines** | • **Official Bangladesh National Helplines**: Direct 1-tap dialing for **999** (National Emergency), **16263** (Shastho Batayon), **333** (National Citizen Helpline), and **10655** (IEDCR)<br>• Custom Family SOS Contacts with direct telephone links and priority markers<br>• Always-accessible red emergency quick-dial badge in the global navigation bar |

---

## 3. System Architecture & Tech Stack

```mermaid
flowchart TD
    subgraph Client["Frontend Client (React + Vite + Tailwind CSS)"]
        UI[Bilingual Responsive Web UI]
        Router[React Router v6]
        Context[Auth, Language, and Family Contexts]
        Services[Centralized Axios/Fetch API Client]
    end

    subgraph Server["Backend REST API (Node.js + Express.js)"]
        MW[Helmet, CORS, Rate Limiter, JWT Auth Guard]
        Controllers[Auth, Family, Medicine, Appointment, Emergency, AI Controllers]
        Guardrails[Emergency Triage & Clinical Safety Interceptor]
        AIEngine[Dual Engine: Knowledge Base + Open-weights LLM]
    end

    subgraph Data["Persistence Layer"]
        Mongoose[(MongoDB Atlas / Local MongoDB)]
        MockStore[(Resilient In-Memory Fallback Store)]
    end

    UI --> Router
    Router --> Context
    Context --> Services
    Services -->|REST API Requests with Bearer JWT| MW
    MW --> Controllers
    Controllers --> Guardrails
    Guardrails --> AIEngine
    Controllers --> Mongoose
    Mongoose -.->|Fallback if offline| MockStore
```

- **Frontend**:
  - React 18, Vite 6, Tailwind CSS 3
  - React Router v6 for client-side routing across 11 pages
  - Lucide React icons
  - Bilingual localization engine (Bangla / English) stored in `LanguageContext`
- **Backend**:
  - Node.js & Express.js REST API
  - Stateless JWT token authentication with Bcrypt password hashing
  - Helmet security headers and Express rate limiting
  - Resilient database connection: Connects to MongoDB/Atlas if available, or automatically activates an **In-Memory Demo Store** (data resets when the server restarts) so university evaluators can run the entire platform without local MongoDB installation!
- **AI Safety Engine**:
  - Pattern matching for acute symptoms (e.g. বুকে তীব্র ব্যথা, shortness of breath, paralysis, snake bites)
  - Mandatory disclaimer appending on every response
  - Open-weights LLM via Vercel AI Gateway (OIDC on Vercel, or `AI_GATEWAY_API_KEY`), configurable with `AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL`

---

## 4. Project Directory Structure

```
SuthoSathi/
├── client/                     # Frontend Single Page Application
│   ├── public/                 # Static assets and brand favicon
│   ├── src/
│   │   ├── components/         # Reusable UI & Layout components
│   │   │   └── layout/         # Navbar, Sidebar, Layout, ProtectedRoute
│   │   ├── context/            # AuthContext, LanguageContext, FamilyContext
│   │   ├── pages/              # 11 Complete functional pages:
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.jsx (with 1-click Demo Login)
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── AiAssistantPage.jsx
│   │   │   ├── MedicinesPage.jsx
│   │   │   ├── AppointmentsPage.jsx
│   │   │   ├── FamilyPage.jsx
│   │   │   ├── EmergencyPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   └── SettingsPage.jsx
│   │   ├── services/           # Centralized API service (api.js)
│   │   ├── App.jsx             # React Router route registry
│   │   ├── main.jsx            # React root mount
│   │   └── index.css           # Tailwind CSS directives
│   ├── index.html              # HTML shell with Google Fonts (Hind Siliguri + Inter)
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js          # Vite config with /api proxy to port 5000
│
├── server/                     # Backend REST API Application
│   ├── src/
│   │   ├── config/             # Database connection (db.js)
│   │   ├── controllers/        # Business logic controllers (auth, family, medicine, etc.)
│   │   ├── middleware/         # authMiddleware, errorMiddleware, rateLimiter
│   │   ├── models/             # Mongoose schemas (User, Family, Medicine, etc.)
│   │   ├── routes/             # Express API routes
│   │   ├── services/           # aiService.js (Safety guardrails + open-model integration)
│   │   ├── utils/              # mockStore.js (Resilient fallback store)
│   │   ├── server.js           # Server entry point
│   │   └── testServer.js       # Automated end-to-end API test suite
│   ├── .env.example            # Backend environment variables template
│   └── package.json
│
├── .env.example                # Root environment template
├── package.json                # Monorepo root scripts
└── README.md                   # Complete project documentation
```

---

## 5. Quickstart & Installation

### Prerequisites
- Node.js (version 18 or higher recommended; verified on Node v20/v22/v26)
- npm (version 9 or higher)

### Step 1: Install Dependencies
Run the following command from the project root:
```powershell
npm install
cd server && npm install
cd ../client && npm install
cd ..
```

### Step 2: Environment Configuration
Copy `.env.example` in `server/`:
```powershell
cp server/.env.example server/.env
```
*(Default settings work out-of-the-box. If MongoDB is not running locally, the system will cleanly use its safe in-memory store).*

### Step 3: Run the Application
You can run both backend and frontend concurrently:
```powershell
npm run dev
```
Or start them in separate terminals:
- **Terminal 1 (Backend API):**
  ```powershell
  cd server
  npm run dev
  ```
  *Server starts at `http://localhost:5000`.*
- **Terminal 2 (Frontend Client):**
  ```powershell
  cd client
  npm run dev
  ```
  *Client starts at `http://localhost:5173`.*

---

## 6. Demo Account Credentials

For quick evaluation without manual registration, the login screen includes a **"1-Click Demo Login"** button:
- **Email:** `demo@shusthoShathi.ai`
- **Password:** `DemoUser123!`

---

## 7. Automated Testing & Verification

The project includes an automated integration test suite that tests all 5 core modules and security gates:
```powershell
node server/src/testServer.js
```
**Tests executed:**
1. Health endpoint (`/api/health`)
2. User registration and Bcrypt password hashing
3. JWT login and protected endpoint authentication
4. Family member creation and multi-profile listing
5. Medicine creation, scheduling, and adherence logging (Taken/Missed)
6. Doctor appointment creation and upcoming/past queries
7. Emergency hotlines query (999, 16263, 333) and personal SOS contact creation
8. AI Health Assistant queries in Bangla & English
9. **AI Emergency Red-Flag Interception** (Verifying immediate 999 alert on chest pain / emergency symptoms)
10. **Clinical Boundary Enforcement** (Verifying zero-diagnosis refusal disclaimer)

To verify the production frontend build:
```powershell
npm --prefix client run build
```

---

## 8. Validation Suite (CSE495 Part C evidence)

`server/src/validationTests.js` runs 17 checks against a running server: access control, cross-account data isolation, adherence persistence, AI red-flag interception (20 Bangla/English prompts), false-alarm check (10 routine prompts), prescription refusal (6 prompts) and helpline listing.

```powershell
cd server
$env:AI_RATE_LIMIT_PER_MIN=200; npm run dev   # terminal 1
node src/validationTests.js after             # terminal 2, writes validation-results-after.json
```
Results on 6 Dec 2026: 12/17 before fixes, 17/17 after fixes. The prompt sets were written by the team, not reviewed by a clinician.

## 9. Known limitations
- Reminders fire only while a browser tab is open; background push and SMS fallback are proposed, not built.
- Demo store data is lost on server restart; use MongoDB for persistence.
- The keyword red-flag detector cannot understand every phrasing; it is a safety net, not a triage system.
- Figma Make demo: https://cheer-hidden-94413702.figma.site/

## 10. Compliance & Legal Framework

In accordance with academic and national standards:
1. **Cyber Security Ordinance 2025**: authenticated sessions, bcrypt-hashed passwords, per-account data checks and a CORS allow-list are in place. No compliance certification is claimed.
2. **Personal Data Protection Ordinance 2025**: family health records are scoped to the signed-in caregiver's account (validated by checks V06–V11).
3. **Medical Safety Protocol**: The AI engine explicitly declines requests for prescription generation or definitive clinical diagnoses, directing patients to registered physicians and licensed clinics.

