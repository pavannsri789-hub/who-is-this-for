# Who Is This For — 3D Spiral Memory Staircase

> **Created by Pavan**  
> Live App: **https://who-is-this-for.vercel.app** · Owner Admin: **https://who-is-this-for.vercel.app/admin.html**

An interactive 3D helical/round memory staircase web app where you can personalize a romantic or heartfelt surprise with photos, multilingual non-repetitive quotes, and an explicit consent-gated moderation workflow powered by **Supabase** & **Vercel**.

---

## What You Can Do

- **Entry Welcome Gate (`For Her` / `For Him`):** Choose between Rose-Blush (`For Her`) and Midnight-Silver (`For Him`) themes, enter their name (dynamically shown in the header), pick a vibe, and launch the staircase.
- **3D Spiral Memory Staircase:** Smooth 60fps depth-sorted 3D helical cards with click-to-zoom lightbox, right-rail step jump dots, Auto-Tour climb, and a heart + confetti finale reveal.
- **Multilingual Non-Repetitive Quote Generator:** Generates unique, mood-matched quotes across **6 languages** (**English**, **Hinglish**, **Tenglish**, **Hindi**, **Telugu**, **Tamil**) and **5 vibes** (`First Crush`, `Deep Love`, `Shy & Secret`, `Flirty & Playful`, `Missing You`) using no-repeat history tracking.
- **Consent-Gated Photo Uploads & Verification:** Photo upload stays locked until the user checks the explicit No-NSFW/consent checkbox. Verifies raster magic bytes (`JPEG`, `PNG`, `WebP`, `GIF` ≤ 5 MB, max 10 photos) and strips invisible control characters.
- **Saved Local History:** Automatically saves creations locally (`localStorage`) so users can reload or delete previous staircases anytime.
- **Supabase Cloud Auth, Storage & RLS:** Users can create accounts / sign in via Supabase Auth, while consented photos are stored in a private bucket (`consented-photos`) and protected by Postgres Row-Level Security (`app_metadata.role = 'admin'`).
- **Owner Moderation Dashboard (`/admin.html`):** Admin-only dashboard showing consented submissions, parallel-signed private photo thumbnails, captions, and delete controls.

---

## Project Structure

```text
who-is-this-for/
├── index.html          # Entry Welcome Gate, 3D Staircase stage, Customizer, History & Auth modal
├── style.css           # Responsive dark-velvet glass styles, themes (For Her / For Him) & mobile layout
├── script.js           # 3D helical math, multilingual quote engine, upload verification, history & Supabase/local wiring
├── supabase-config.js  # Public Supabase project URL & publishable key (no secret keys)
├── admin.html          # Owner moderation dashboard login & view
├── admin.css           # Moderation dashboard styles
├── admin.js            # Supabase Admin Auth check, parallel signed-URL photo loading & deletion
├── server.py           # Optional zero-dependency Python 3 stdlib local backend (SQLite + auth + local uploads)
├── vercel.json         # Clean URLs, /admin rewrite & strict HTTP security headers (HSTS, CSP, COOP, CORP)
├── .gitignore          # Excludes local data/, uploads/, SQLite DBs, .env, caches
└── README.md           # Project overview, architecture & setup guide
```

---

## Architecture & Flow

```mermaid
flowchart LR
    U[Visitor / User] -->|1. Select Theme, Name, Language & Vibe| FE[index.html + script.js]
    FE -->|2. Check Explicit Consent + Magic-Byte Verify| SB_ST[(Supabase Private Storage: consented-photos)]
    FE -->|3. Insert Consented Metadata + Paths| SB_DB[(Supabase Postgres + RLS)]
    A[Owner Admin] -->|4. Sign In: app_metadata.role = admin| AD[admin.html + admin.js]
    AD -->|5. Fetch Consented Rows + 10m Signed URLs| SB_DB
    AD -->|6. View / Moderate / Delete| SB_ST
```

---

## Security Layers

- **Vercel HTTP Headers (`vercel.json`):** `Strict-Transport-Security`, `Content-Security-Policy` (`script-src 'self'`, `frame-ancestors 'none'`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, and `Permissions-Policy`.
- **Database & Storage Isolation:** Postgres RLS blocks any `INSERT` without `consent_given = true` and restricts `SELECT` / `DELETE` and signed photo access strictly to authenticated admins (`app_metadata.role = 'admin'`).
- **Upload Hardening:** Blocks SVG/script uploads, verifies real JPEG/PNG/WebP/GIF magic bytes, caps files at 5 MB (max 10 files), and enforces a 30-second submit cooldown.

---

## Run Locally

Requires **Python 3** (standard library only — no `pip install` needed):

**Windows (PowerShell):**
```powershell
$env:ADMIN_PASSWORD="your-strong-password"
python server.py
```

**macOS / Linux / Git Bash:**
```bash
ADMIN_PASSWORD="your-strong-password" python server.py
```

Then open `http://localhost:8080` (or `http://localhost:8080/admin.html`).
