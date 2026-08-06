# InsightAI — AI-Powered Research & Knowledge Discovery Workspace

InsightAI is an end-to-end full-stack application built to solve information overload for researchers, analysts, and students. Users can upload scientific papers and market reports (`.pdf`, `.txt`), automatically extract 3-bullet executive summaries with research methodology takeaways using Google Gemini API, and chat with their collective document context in a strict, context-grounded environment.

---

## 🏗️ Architecture & Project Structure

The codebase is organized into isolated frontend and backend folders:

```
Build To Ship/
├── backend/                  # Express API Server & Database Models
│   ├── src/
│   │   ├── config/           # Database connection (MongoDB / Mongoose with Memory Server fallback)
│   │   ├── controllers/      # Auth, Projects, File Uploads, AI Synthesis logic
│   │   ├── middleware/       # JWT Auth, Zod Validation, Multer Upload restrictions
│   │   ├── models/           # User, Project, Document, Insight schemas
│   │   ├── routes/           # RESTful API endpoints
│   │   ├── services/         # Google Gemini API integration (@google/generative-ai)
│   │   ├── validators/       # Zod validation schemas
│   │   └── server.js         # Entry point
│   ├── .env.example          # Environment variables template
│   └── package.json
├── frontend/                 # Vite + React Modern Web Application
│   ├── src/
│   │   ├── components/       # Reusable UI components (Navbar, Modal, ChatBox, Cards)
│   │   ├── context/          # Global AuthContext (JWT & state management)
│   │   ├── pages/            # Landing, Login, Register, Dashboard, Project Detail Workspace
│   │   ├── services/         # Axios client with request/response interceptors
│   │   ├── App.jsx           # React Router route definitions
│   │   ├── main.jsx          # DOM rendering entry
│   │   └── index.css         # Tailwind CSS & glassmorphism theme
│   ├── vercel.json           # Vercel SPA rewrite deployment configuration
│   └── package.json
└── submission-docs/          # Technical writeups, video script, problem statement
    ├── README.md
    ├── PROBLEM_STATEMENT.md
    └── VIDEO_SCRIPT.md
```

---

## ⚡ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React.js, Vite, React Router DOM, Tailwind CSS, Axios, Lucide React |
| **Backend** | Node.js, Express.js, JWT authentication, bcryptjs, Zod, Multer |
| **Database** | MongoDB (Mongoose Mongoose / MongoMemoryServer) |
| **AI Integration** | Google Gemini 1.5 Flash API (`@google/generative-ai`) |
| **Deployment** | Frontend (Vercel), Backend (Render / Node host), Database (MongoDB Atlas) |

---

## 🔑 Key Features

1. **User Authentication** — Secure registration & login via JWT and salted bcrypt password hashing.
2. **Research Project Management** — User-scoped CRUD operations for organizing multiple research topics.
3. **Document Ingestion** — Multer upload middleware accepting `.pdf` (parsed with `pdf-parse`) and `.txt` files up to 10MB.
4. **Gemini Auto-Summarization** — Generates a 3-bullet executive summary and methodology design breakdown per document.
5. **Context-Grounded Q&A** — Chat interface that prompts Gemini AI strictly against uploaded document context and provides document source citations.
6. **Saved Insights & Notes** — Save key AI answers and evidence into a project notebook.

---

## 🚀 Local Installation & Setup

### 1. Clone & Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:
```env
PORT=5000
MONGO_URI=
JWT_SECRET=super_secret_jwt_key_insight_ai_2026
GEMINI_API_KEY=your_gemini_api_key_here
```
> *Note: If `MONGO_URI` is left blank, the server will automatically launch an in-memory MongoDB instance for zero-config testing.*

Start the backend dev server:
```bash
npm run dev
```

### 2. Setup & Start Frontend

Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```

The React Vite application will open at `http://localhost:3000`.

---

## 🌐 API Route Reference

| Method | Endpoint | Description | Protected |
|---|---|---|---|
| POST | `/api/auth/register` | Register new user account | No |
| POST | `/api/auth/login` | Authenticate user & return JWT | No |
| GET | `/api/auth/me` | Fetch authenticated user details | Yes |
| GET | `/api/projects` | List all research projects for user | Yes |
| POST | `/api/projects` | Create a new research project | Yes |
| GET | `/api/projects/:id` | Fetch project details, documents & notes | Yes |
| DELETE | `/api/projects/:id` | Delete project and associated records | Yes |
| POST | `/api/upload` | Upload and parse `.pdf` / `.txt` file | Yes |
| POST | `/api/ai/summarize` | Generate executive summary via Gemini API | Yes |
| POST | `/api/ai/ask` | Context-grounded research Q&A | Yes |
| POST | `/api/ai/insights` | Save AI answer to project notes | Yes |

---

## 🔒 Security Best Practices Implemented

- **Backend-Only AI Proxies**: Gemini API key strictly lives in backend environment variables.
- **Input Validation**: All incoming requests validated with Zod schemas.
- **User Query Scoping**: Database queries explicitly check `userId` ownership to prevent data leaks.
- **Password Hashing**: Passwords salted and hashed with `bcryptjs`.
- **Sanitized Error Responses**: Internal stack traces stripped in production.
