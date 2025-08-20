# 🎉 Event Management — Minimal Demo (Ravindra Singh Khattri)

A very simple, working demo to submit for the internship. It has:
- Backend (Node + Express) with two endpoints:
  - `GET /api/events`
  - `POST /api/events`
- Frontend (static HTML + JS) to list events and create a new one.

## ▶️ Quick Start (Local)
1) Install Node.js (LTS) and Git.
2) In one terminal:
   ```bash
   cd backend
   npm install
   npm start
   ```
3) In a browser, open `frontend/index.html`. It points to `http://localhost:5000` by default.

## 🌐 Deploy
### Backend on Render
1) Push this repository to GitHub.
2) On Render, create **New +** → **Web Service** → connect your repo.
3) Set:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
4) After deploy, copy the Render URL (e.g., `https://your-backend.onrender.com`).

### Frontend on Vercel
1) Edit `frontend/index.html`: set `const BACKEND_URL = "https://your-backend.onrender.com";`
2) Commit and push.
3) On Vercel: **Add New** → **Project** → Import your GitHub repo.
   - **Root Directory**: `frontend`
   - **Framework Preset**: **Other**
   - Leave **Build Command** empty (static site).
4) Deploy and copy your frontend URL.

## 📦 What to Submit
- GitHub Repo link
- Live Frontend URL (Vercel)
- Live Backend URL (Render)
- Demo Video link

## 👤 Author
**Ravindra Singh Khattri**
