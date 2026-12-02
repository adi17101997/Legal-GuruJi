# LegalGuruji — Pan-India Legal Knowledge, Statutory Corpus & Advocate Platform

LegalGuruji is a full-stack **Indian Legal Knowledge, Legal Education (LMS), and Advocate Assistance Platform** designed to make Indian statutory laws accessible in plain language while connecting citizens with Bar Council-registered independent advocates.

---

## Key Features

- **36-Domain Pan-India Statutory Corpus**:
  - Covers the Constitution of India (1950), new criminal codes (**BNS 2023, BNSS 2023, BSA 2023**), legacy codes (**IPC 1860, CrPC 1973, IEA 1872**), Civil Procedure, Contract, Corporate/IBC, Banking/SARFAESI, Property/RERA, Consumer, Cyber/DPDP, Labour Codes, IPR, Tax/GST, Arbitration/Mediation, Environmental/NGT, Aviation (Bharatiya Vayuyan Adhiniyam 2024), Immigration (2025), and State Acts.
  - Covers **Union of India + all 28 States + 8 Union Territories** (`IN-UNION`, `IN-DL`, `IN-MH`, `IN-UP`, etc.) and major **Courts & Tribunals** (Supreme Court, High Courts, NCLT, NCLAT, NGT, CAT, SAT, NCDRC, ITAT, CCI).
- **Bare Act Reader UX**:
  - **Official Statutory Text** (with Provisos, Explanations, and Illustrations) + **Plain-Language Citizen Guide**.
  - **Bilingual Toggle** (English / हिन्दी).
  - **Old ↔ New Law Comparison** (side-by-side crosswalks such as IPC 302 ↔ BNS 103, CrPC 154 ↔ BNSS 173, IEA 65B ↔ BSA 63).
  - **State Amendment Selector** (`IN-MH`, `IN-UP`, `IN-DL`, `IN-TN`, `IN-KA`).
  - **Linked Landmark Judgments** with citations, ratio decidendi, and citizen takeaways.
- **Unified Legal Search (`/search`)**:
  - Supports section shortcuts like `BNS 103`, `NI 138`, `Art 21`, `IPC 302`, `BNSS 173`, `BSA 63` across Laws, Sections, Articles, Categories, Landmark Judgments, and Procedural Checklists.
- **Modular Bulk Statutory Ingestion Pipeline (`npm run ingest`)**:
  - Idempotent upsert engine reading validated JSON packages from `backend/data/statutes/{central,states,rules,crosswalks}/`, plus an India Code adapter and Admin Bulk JSON upload in Laws Studio.
- **Legal Education (LMS) & Citizen Checklists**:
  - Structured courses, modules, markdown lessons, quizzes, progress tracking, and step-by-step procedural checklists (Zero FIR, Sec 138 NI Act Notice, RTI, Consumer e-Daakhil).
- **BCI Rule 36 Compliant Advocate Directory & Case Management**:
  - Upfront Bar Council of India non-solicitation disclaimer, Advocate verification workflow, `LegalRequest` → `Case` lifecycle, `Appointment` scheduling, and `Document` vault.
- **Role-Based Portals**:
  - **Public**: Laws, Sections, Categories, Articles, Courses, Search, Advocates, Legal Help.
  - **Client (`/app/*`)**: Dashboard, Legal Requests, Cases, Appointments, Documents, Profile.
  - **Advocate (`/advocate/*`)**: Chamber Dashboard, Requests, Cases, Appointments, Availability, Documents, Profile.
  - **Admin / Owner (`/admin/*`)**: Users, Lawyer Verification, Laws Studio (with Bulk JSON Ingest), Founder CMS, Audit Logs, Settings.

---

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Redux Toolkit, Redux-Saga, React Router v6, Formik, Yup, Axios, Lucide Icons.
- **Backend**: Node.js, Express, Sequelize ORM, JWT (`jsonwebtoken`), `bcryptjs`, `express-validator`, `multer`, `helmet`, `morgan`, Swagger OpenAPI (`/api-docs`).
- **Database & Cache (Dual-Mode)**:
  - **Local Default**: SQLite (`sqlite3`) + In-Memory TTL Cache (runs out-of-the-box with zero external services).
  - **Production Ready**: PostgreSQL 16 (`DB_DIALECT=postgres`, `DATABASE_URL`) + Redis (`REDIS_URL`).

---

## Project Structure

```text
LegalGuruji/
├── package.json                  # Root monorepo scripts (dev, seed, ingest, build)
├── .gitignore
├── backend/
│   ├── data/statutes/            # Modular Pan-India statutory JSON packages
│   │   ├── central/              # Jurisdictions, 36 domains, Central/State Acts, Checklists
│   │   └── crosswalks/           # Old ↔ New law crosswalks & Landmark Judgments
│   └── src/
│       ├── config/               # env.js, db.js (PostgreSQL/SQLite), cache.js (Redis/Memory), swagger.js
│       ├── database/             # seeder.js & constitution/IPC/CrPC scripts
│       ├── ingestion/            # validator.js, indiaCodeAdapter.js, upsertEngine.js, cli.js
│       ├── middleware/           # auth, role, audit, upload, validate, error handlers
│       ├── models/               # Sequelize models & associations
│       ├── routes/               # Express API v1 routes (/api/v1/*)
│       └── services/             # Business logic & cached search/law services
└── frontend/
    ├── public/                   # Static assets & LegalGuruji favicon (logo.svg)
    └── src/
        ├── components/           # Layout, Navbar, Sidebar, Common UI, Auth guards
        ├── pages/                # Public, Client (/app), Advocate (/advocate), Admin (/admin)
        ├── routes/               # AppRoutes.jsx
        ├── services/             # Axios instance & API wrappers
        └── store/                # Redux Toolkit slices & Redux-Saga effects
```

---

## Prerequisites

- **Node.js** `>= 18.x`
- **npm** `>= 9.x`
- *(Optional for Production)* **PostgreSQL 16** and **Redis**

---

## Getting Started (Local Setup)

### 1. Clone the Repository
```bash
git clone https://github.com/adi17101997/Legal-GuruJi.git
cd Legal-GuruJi
```

### 2. Install Dependencies
Install dependencies for root, backend, and frontend:
```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

### 3. Configure Environment Variables
Create `backend/.env` from `backend/.env.example`:
```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173

# Local SQLite fallback (default)
DB_DIALECT=sqlite
DATABASE_STORAGE=./src/database/legalguruji.sqlite

# Optional PostgreSQL 16 + Redis (uncomment for production)
# DB_DIALECT=postgres
# DATABASE_URL=postgres://user:password@localhost:5432/legalguruji
# REDIS_URL=redis://localhost:6379

UPLOAD_DIR=./uploads
MAX_FILE_SIZE_MB=10
```
*(If using `DB_DIALECT=postgres` and `REDIS_URL`, install `pg pg-hstore ioredis` inside `backend/`.)*

### 4. Seed Database & Run Pan-India Ingestion
Initialize the database schema, seed baseline data, and run the modular statutory ingestion pipeline:
```bash
npm run seed
npm run ingest
```

### 5. Run the Application
Start both backend (`http://localhost:5000`) and frontend (`http://localhost:5173`) concurrently:
```bash
npm run dev
```

Or run them separately:
```bash
npm run server   # Backend only (nodemon)
npm run client   # Frontend only (Vite)
```

### 6. Build for Production
```bash
npm run build
```

### 7. Docker / Cloud Deployment (PostgreSQL 16 + Redis)
Run the full production stack (React SPA + Express API + PostgreSQL 16 + Redis):
```bash
docker compose up -d --build
```
- **Healthcheck**: `GET /health`
- **Search Suggestions**: `GET /api/v1/search/suggestions?q=BNS+103`

---

## API Documentation & Key Endpoints

Once the backend is running, open Swagger UI at:
- **Swagger Docs**: `http://localhost:5000/api-docs`
- **Base API URL**: `http://localhost:5000/api/v1`

Key Pan-India & Statutory Endpoints:
- `GET /api/v1/laws` — List laws (supports `category_id`, `law_type`, `status`, `seventh_schedule_list`, `jurisdiction`, `is_featured`, `search`)
- `GET /api/v1/laws/:id` — Full Act with chapters, sections, amendments & subordinate legislation
- `GET /api/v1/sections/:id` — Section details with layman guide, crosswalks & landmark judgments
- `GET /api/v1/search?q=BNS+103` — Unified search with section shortcuts
- `GET /api/v1/pan-india/jurisdictions` — All 37 Indian jurisdictions
- `GET /api/v1/pan-india/courts` — Supreme Court, High Courts & Tribunals
- `GET /api/v1/pan-india/judgments` — Landmark judgments mapped to statutory provisions
- `GET /api/v1/pan-india/checklists` — Citizen procedural checklists
- `POST /api/v1/pan-india/ingest` — Admin/Legal Editor bulk JSON & India Code ingestion

---

## Legal Disclaimer

LegalGuruji is an Indian legal knowledge and legal education platform. Statutory summaries, layman explanations, and procedural checklists are for general legal awareness only and do not constitute formal legal advice. The Advocate Directory operates in strict compliance with **Bar Council of India (Rule 36)** non-solicitation standards.
