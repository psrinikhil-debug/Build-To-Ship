# CONTEXT & ROLE
You are an Expert Full-Stack AI Software Engineer. Build a complete, production-ready "Research & Knowledge Discovery" application from scratch, strictly following the tech stack, deployment guidelines, and security requirements below. Generate the backend, frontend, database schema, and all documentation.

---

# PROJECT OVERVIEW: "InsightAI"

**Problem Statement:** Researchers and professionals suffer from "information overload." Reading through dozens of PDF papers, articles, or market reports to synthesize insights and find evidence is time-consuming and manual.

**Solution:** InsightAI is an AI-powered workspace. Users create "Research Projects," upload documents (PDF/Text), and use the Google Gemini API to instantly generate literature reviews, extract key statistical evidence, and "chat" with their collective documents to accelerate knowledge discovery.

---

# STRICT TECH STACK

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, React Router, Tailwind CSS, Axios |
| Backend | Node.js, Express.js, JWT auth, bcrypt (password hashing), Zod (input validation), Multer (file uploads) |
| Database | MongoDB (Mongoose) |
| AI | Google Gemini API |
| Deployment | Vercel (Frontend), Render (Backend), MongoDB Atlas (Database) |

**CRITICAL SECURITY RULE:** The Gemini API key MUST live exclusively in the backend `.env` file. The frontend must NEVER call the AI API directly — all AI calls are proxied through backend routes.

Additional security requirements:
- Hash all passwords with bcrypt (min. 10 salt rounds); never store or log plaintext passwords.
- Validate every request body with Zod before it touches business logic.
- Sign JWTs with a strong secret from `.env`, set a reasonable expiry (e.g., 7d), and verify them in middleware on every protected route.
- Sanitize/limit uploaded file types (`.txt`, `.pdf` only) and size (e.g., 10MB max) in Multer config.
- Scope every database query by the authenticated user's ID — a user must never be able to read/edit another user's projects, documents, or insights.
- Never expose stack traces or internal error details to the client in production.

---

# CORE FEATURES

1. **User Authentication** — Register/Login via JWT + bcrypt; protected frontend routes.
2. **Dashboard & Project Management** — Full CRUD for "Research Projects."
3. **Knowledge Ingestion (Uploads)** — Multer accepts `.txt`/`.pdf`; backend parses text content.
4. **AI Synthesis Engine (Gemini API)**
   - **Feature A — Auto-Summarize:** 3-bullet executive summary + methodology extraction per document.
   - **Feature B — Research Q&A:** Chat interface where the user asks questions against uploaded context; Gemini answers strictly from that context, citing which document supports each claim.
5. **Saved Insights** — Users save AI-generated insights into a "Notes" section per project.

---

# STEP-BY-STEP EXECUTION PLAN

Execute sequentially. Do not skip steps. At the end of each step, briefly confirm what was built before moving to the next.

## STEP 1 — Backend Setup & Database
1. Initialize a Node.js project in `backend/`.
2. Install: `express`, `mongoose`, `cors`, `dotenv`, `jsonwebtoken`, `bcrypt`, `multer`, `zod`, `@google/generative-ai`, `pdf-parse`.
3. Set up the Express server; connect to MongoDB via Mongoose.
4. Create Mongoose models:
   - `User` — name, email (unique), password (hashed)
   - `Project` — userId (ref), title, description, createdAt
   - `Document` — projectId (ref), filename, content, summary
   - `Insight` — projectId (ref), query, aiResponse, createdAt
5. Create auth routes `/api/auth/register` and `/api/auth/login` with Zod validation and bcrypt hashing; issue JWT on successful login.
6. Create auth middleware (verifies JWT, attaches `req.userId`) to protect all subsequent routes.

## STEP 2 — Core Backend Logic & AI Integration
1. Project routes: `/api/projects` (GET all for user, POST create, DELETE by id) — all scoped to `req.userId`.
2. Upload route: `/api/upload` — Multer middleware, extract text (`pdf-parse` for PDFs, raw read for `.txt`), save `Document` record.
3. AI service `services/gemini.service.js` — initializes `@google/generative-ai` with `process.env.GEMINI_API_KEY`; exports `summarizeText()` and `answerQuestion()` helpers with retry/error handling.
4. AI routes:
   - `/api/ai/summarize` — takes a document ID, fetches its text, prompts Gemini for a 3-bullet summary + methodology, saves result to `Document.summary`, returns JSON.
   - `/api/ai/ask` — takes a project ID + user query, concatenates that project's document texts as context, prompts Gemini to answer strictly from that context (instructing it to say "not found in the provided documents" if unsupported), saves the exchange as an `Insight`, returns JSON.

## STEP 3 — Frontend Setup
1. Initialize a Vite + React app in `frontend/`.
2. Install: `react-router-dom`, `axios`, `lucide-react`, `tailwindcss`, `postcss`, `autoprefixer`; configure Tailwind.
3. Build `AuthContext` to manage JWT, login state, and user data via `localStorage`.
4. Configure Axios interceptors to auto-attach `Authorization: Bearer <token>` and to redirect to login on 401 responses.

## STEP 4 — Frontend Pages & Components
1. **Public:** Landing page (hero explaining InsightAI), Login, Register.
2. **Protected:**
   - **Dashboard** — lists Research Projects; "New Project" modal/button.
   - **Project View** — split screen:
     - *Left:* drag-and-drop upload zone + uploaded document list (with summary status).
     - *Right:* AI chat interface + "Generate Auto-Summary" button; saved Insights list.
3. **UI Polish** — clean modern SaaS look via Tailwind (white backgrounds, subtle borders, blue/indigo primary actions); loading spinners during Gemini calls; empty states; basic error toasts.

## STEP 5 — Deployment Configurations
1. `frontend/vercel.json` with React Router rewrite rules (SPA fallback to `index.html`).
2. Root/backend `package.json` with a `start` script suitable for Render.
3. `.env.example` (backend):
   ```
   PORT=5000
   MONGO_URI=
   JWT_SECRET=
   GEMINI_API_KEY=
   ```

## STEP 6 — Submission Deliverables
Generate inside `submission-docs/`:
1. **README.md** — full setup guide (clone, install, `.env` config, run frontend/backend locally, deployment notes).
2. **PROBLEM_STATEMENT.md** — 1-page write-up on the "Information Overload in Research" problem and how InsightAI solves it.
3. **VIDEO_SCRIPT.md** — 3–5 minute demo script with exact click-by-click narration (e.g., "First, I'll log in. Next, I'll create a medical research project and upload a dense PDF...").

---

# OUTPUT INSTRUCTIONS

Begin by acknowledging these instructions and stating the planned folder structure. Then proceed with **STEP 1**, generating real, runnable code (not pseudocode) for each file as you go, in order through Step 6.
