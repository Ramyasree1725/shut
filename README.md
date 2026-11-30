# CodeArena — Full-Stack MERN Coding Practice, Contests & AI Mentor Platform

CodeArena is an end-to-end competitive coding and developer learning platform built with the **MERN Stack** (`MongoDB`, `Express.js`, `React + Vite`, `Node.js`), **Tailwind CSS**, **Monaco Editor**, **Socket.IO**, **Recharts**, and an **isolated Judge Service** (plus **Judge0 CE / RapidAPI** support).

## Architecture Overview

- **`frontend/`** — React 18 + Vite + Tailwind CSS Dark Neon UI, Monaco Code Editor, Recharts analytics, Socket.IO real-time leaderboard & notifications.
- **`backend/`** — Express REST API, JWT + bcrypt authentication, Role-Based Access Control (`student`, `trainer`, `admin`), Mongoose models across 11 collections, Gamification & Achievement Engine, AI Code Mentor, and Socket.IO server.
- **`judge-service/`** — Isolated code execution microservice running Python 3, JavaScript (Node.js), C++17, and Java 17 in temporary sandboxed directories with timeouts and memory/output limits (or swap to Judge0 via `JUDGE0_API_URL` in `backend/.env`).

## Quick Start

### 1. Start MongoDB
Using local MongoDB on `mongodb://127.0.0.1:27017/codearena` or Docker:
```bash
docker compose up -d mongo
```

### 2. Install Dependencies
```bash
npm run install:all
```

### 3. Run the 3 Services (in separate terminals)
```bash
# Terminal 1: Isolated Judge Service (port 5001)
npm run dev:judge

# Terminal 2: Backend API + Socket.IO + Auto-Seed (port 5000)
npm run dev:backend

# Terminal 3: React + Vite Frontend (port 5173)
npm run dev:frontend
```

Open **http://localhost:5173** in your browser.

## Demo Accounts (Pre-seeded on first backend start)
- **Student**: `student@codearena.dev` / `Student@123`
- **Trainer / Problem Setter**: `trainer@codearena.dev` / `Trainer@123`
- **Admin**: `admin@codearena.dev` / `Admin@123`

## Optional Environment Configuration (`backend/.env`)
- **Judge0 Integration**: Set `JUDGE0_API_URL` (and `JUDGE0_API_KEY` / `JUDGE0_API_HOST` if using RapidAPI) to evaluate submissions via Judge0 instead of the local `judge-service`.
- **AI Code Mentor LLM**: Set `OPENAI_API_KEY` to enable GPT-powered explanations; when empty, CodeArena uses its built-in heuristic complexity and bug analyzer.
