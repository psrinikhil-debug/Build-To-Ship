# InsightAI — 3 to 5 Minute Product Demonstration Script

---

## 🎬 Video Overview

- **Target Duration**: 3 – 4 Minutes
- **Tone**: Professional, clear, demonstration-focused
- **Required Visuals**: Screen capture of InsightAI application running locally or deployed.

---

## ⏱️ Timeline & Script Narration

### [0:00 – 0:45] Introduction & Problem Statement
- **Visual**: Show InsightAI Landing Page (Hero section with glowing gradient typography and feature grid).
- **Speaker Narration**:
  > "Hello everyone! As researchers and professionals, we constantly face information overload. Reading through dozens of 30-page PDF papers to synthesize literature reviews and pull evidence takes hours of manual effort.
  > 
  > Today, I'm excited to present **InsightAI** — an AI-powered workspace that turns your research documents into instant, structured knowledge using Google Gemini."

---

### [0:45 – 1:30] Authentication & Dashboard
- **Visual**: Click "Get Started" -> Show Register/Login form -> Navigate into Dashboard -> Click "New Research Project".
- **Speaker Narration**:
  > "Let's log in to our secure workspace. All user data is protected with JWT tokens and salted bcrypt password hashing.
  > 
  > Here on the Dashboard, I can organize my work into Research Projects. Let's create a new project called *'Oncology AI Diagnostics Study'*."

---

### [1:30 – 2:30] Document Ingestion & Gemini Auto-Summarization
- **Visual**: Open the newly created project workspace -> Drag & drop a PDF research paper into the Upload Zone -> Click "Auto-Summarize" -> Open the Summary Modal.
- **Speaker Narration**:
  > "Inside our project workspace, the left panel is our Knowledge Ingestion Zone. I can drag and drop PDF papers or raw text files. Backend Multer middleware validates file types and parses raw text content seamlessly.
  > 
  > Notice this document card. With one click on **'Auto-Summarize'**, backend services prompt Gemini 1.5 Flash to extract a 3-bullet executive summary and a breakdown of the study's methodology design. Let's click 'View Summary' to see our structured takeaways."

---

### [2:30 – 3:30] Context-Grounded AI Q&A & Saved Insights
- **Visual**: Switch to the Right Panel -> Type a question into Gemini Research Assistant (e.g., *"What statistical evidence is presented regarding diagnostic accuracy?"*) -> Show live AI answer with document citations -> Click "Save Insight" -> Switch to "Saved Notes" tab.
- **Speaker Narration**:
  > "Now for the most powerful feature — our Gemini Research Assistant.
  > 
  > Instead of reading through 50 pages, I can ask cross-document questions directly. Gemini searches strictly across our uploaded project context, eliminating hallucinations. Notice how it answers our question and explicitly cites which document supported the claim!
  > 
  > When I find a critical finding, I click **'Save Insight'** to bookmark it into our persistent project notes drawer."

---

### [3:30 – 4:00] Architecture & Conclusion
- **Visual**: Quick glance at code folder structure showing isolated `frontend/` and `backend/` directories, ending on Landing Page.
- **Speaker Narration**:
  > "InsightAI is built with a clean separation of concerns — React, Vite, and Tailwind CSS on the frontend, Express, Mongoose, Zod, and Gemini API on the backend.
  > 
  > Thank you for watching, and welcome to faster knowledge discovery with InsightAI!"
