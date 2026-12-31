# 3D Spiral Memory Staircase

An interactive 3D spiral memory staircase experience with multilingual quotes, consent-based photo uploads, local user accounts, and an owner moderation panel.

## Features

- **3D Spiral Staircase:** Interactive dark-velvet glass aesthetic with responsive Female/Male accent themes.
- **Multilingual, Non-Repetitive Quotes:** Supports **Hinglish, Tenglish, Hindi, Telugu, and Tamil** (plus mood-matched lines) without repeating quotes across steps.
- **Consent-Based Uploads:** Requires explicit user consent before accepting photo submissions (validated server-side, stored outside public static routes).
- **Local Email/Phone Auth:** Register, sign in, and sign out with an email address or 10–15 digit phone number and password (PBKDF2-HMAC-SHA256 hashing + `HttpOnly; SameSite=Strict` session cookies). Note: SMS/email OTP requires an external gateway in production.
- **Admin Moderation Panel:** Password-protected dashboard at `/admin.html` to review verified submissions, inspect photos, view registered users, and delete submissions.

## Project Structure

```text
.
├── index.html      # Main 3D spiral staircase frontend & auth modal
├── style.css       # Frontend styling & themes
├── script.js       # Staircase logic, quotes, uploads, & auth wiring
├── admin.html      # Owner admin moderation dashboard
├── admin.css       # Admin panel styling
├── admin.js        # Admin panel logic
├── server.py       # Python 3 stdlib backend (SQLite + auth + uploads)
├── vercel.json     # Static routing & security headers for Vercel
└── .gitignore      # Excludes local data/, uploads/, DBs, secrets, cache
```

## Run Locally

Requires Python 3 (standard library only — no `pip install` needed).

**macOS / Linux / Git Bash:**
```bash
ADMIN_PASSWORD="your-strong-password" python server.py
```

**Windows (PowerShell):**
```powershell
$env:ADMIN_PASSWORD="your-strong-password"
python server.py
```

- App: `http://localhost:8080`
- Admin panel: `http://localhost:8080/admin.html`
- Optional env var: `PORT` (defaults to `8080`). If `ADMIN_PASSWORD` is omitted, a random one is generated and printed in the terminal.

Local submissions and uploaded photos are stored in `data/staircase.db` and `data/uploads/`, which are ignored by Git.

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: 3D Spiral Memory Staircase"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Before pushing, verify `git status` does **not** include `data/`, `uploads/`, `*.db`, or `.env`.

## Deployment Note (Vercel vs. Persistent Backend)

- **Vercel (`vercel.json`)** serves the **static frontend** (`index.html`, `admin.html`, `style.css`, `script.js`) cleanly with security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `X-Frame-Options: DENY`).
- **Important:** Vercel does **not** run `server.py` persistently or retain local SQLite files and uploaded photos across serverless invocations. For full **persistent SQLite + uploaded photos + user/admin auth**, deploy `server.py` on a persistent host (**Render, Railway, or Fly.io** with a persistent disk), or migrate storage to **Postgres/Supabase + Blob Storage**.
