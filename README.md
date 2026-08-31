# AI Project Closure Report Generator

Closure.AI is an AI-powered SaaS application built to automate the generation of professional project closure reports from manager inputs (deliverables, scope, timelines, challenges, solutions, and feedback).

## Features

- **JWT Authentication & Roles**: Register and sign in as Project Managers, Team Leads, Business Analysts, or Company Administrators.
- **Demo Mode**: Instant access to the dashboard using mock administrator credentials.
- **Projects board & Health Scores**: Input closure details via a 3-step wizard. The platform automatically evaluates outcome parameters to compute a Project Health Score.
- **AI Report Generator**: Synthesizes inputs into a 10-section structured audit report using Gemini or OpenAI GPT-4o.
- **Zero-Config Developer Fallback**: Works out of the box using local SQLite storage and mock AI responses if API keys are missing.
- **Dynamic Workspaces**: Inline-edit report findings manually, request targeted AI improvements using prompt instructions, view previous report versions, and submit rating audits.
- **Document Exporters**: Export reports to Microsoft Word `.doc` sheets, print custom styled PDFs, copy markdown formats, or copy shareable link tokens.

---

## Technical Stack

- **Frontend**: Next.js 15 (App Router, Turbopack, Tailwind CSS v4, Lucide Icons, Recharts)
- **Backend**: Node.js & Express.js
- **Database**: Knex.js SQL adapter (PG & SQLite3)

---

## Quickstart Guide

To install all dependencies and launch the applications concurrently in one command:

### 1. Install Dependencies
Run the following command in the root folder to install backend and frontend packages:
```bash
npm run install:all
```

### 2. Configure Environment (Optional)
Create a `.env` file inside the `backend` folder to use real AI:
```env
AI_PROVIDER=gemini # or 'openai'
GEMINI_API_KEY=your_gemini_api_key
OPENAI_API_KEY=your_openai_api_key
```
*(If left empty, a mock AI generator is used, allowing you to test all features immediately).*

### 3. Launch Development Servers
Run the following command to start the Express backend (port 5000) and Next.js frontend (port 3000) concurrently:
```bash
npm run dev
```

Open **`http://localhost:3000`** in your browser to view the application. Click **🚀 Run Demo Mode** on the login screen to sign in instantly.
