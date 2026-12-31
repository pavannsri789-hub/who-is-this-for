"""
Secure, consent-based local backend for 3D Spiral Memory Staircase.
Uses Python 3 stdlib only (http.server, sqlite3, hashlib, secrets, base64).
"""
import base64
import hashlib
import hmac
import json
import os
import re
import secrets
import sqlite3
import time
from http import cookies
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
UPLOAD_DIR = DATA_DIR / "uploads"
DB_PATH = DATA_DIR / "staircase.db"

DATA_DIR.mkdir(exist_ok=True)
UPLOAD_DIR.mkdir(exist_ok=True)

# Admin authentication (PBKDF2-HMAC-SHA256, never stored in frontend JS)
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD") or secrets.token_urlsafe(12)
ADMIN_SALT = secrets.token_bytes(16)
ADMIN_HASH = hashlib.pbkdf2_hmac("sha256", ADMIN_PASSWORD.encode("utf-8"), ADMIN_SALT, 120_000)

# In-memory session store: token -> expiry epoch
SESSIONS: dict[str, float] = {}
# Separate in-memory user session store: token -> {"user": dict, "expiry": float}
USER_SESSIONS: dict[str, dict] = {}
SESSION_TTL = 60 * 60 * 4  # 4 hours
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
PHONE_DIGITS_RE = re.compile(r"^\+?\d{10,15}$")
MAX_UPLOAD_BYTES = 5 * 1024 * 1024  # 5 MB per photo
MAX_PHOTOS_PER_SUBMISSION = 10
MAX_JSON_BODY = 35 * 1024 * 1024


def init_db() -> None:
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS submissions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                created_at INTEGER NOT NULL,
                name TEXT NOT NULL,
                gender TEXT NOT NULL,
                language TEXT NOT NULL,
                mood TEXT NOT NULL,
                feeling_text TEXT,
                finale_title TEXT,
                finale_message TEXT,
                captions_json TEXT NOT NULL,
                consent_given INTEGER NOT NULL CHECK(consent_given = 1),
                verified_status TEXT NOT NULL,
                user_identifier TEXT
            )
            """
        )
        # Safely migrate existing DBs missing user_identifier
        try:
            conn.execute("ALTER TABLE submissions ADD COLUMN user_identifier TEXT")
        except sqlite3.OperationalError:
            pass
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                identifier TEXT NOT NULL UNIQUE,
                identifier_type TEXT NOT NULL,
                display_name TEXT NOT NULL,
                salt BLOB NOT NULL,
                password_hash BLOB NOT NULL,
                created_at INTEGER NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS submission_photos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                submission_id INTEGER NOT NULL,
                filename TEXT NOT NULL UNIQUE,
                mime_type TEXT NOT NULL,
                size_bytes INTEGER NOT NULL,
                created_at INTEGER NOT NULL,
                FOREIGN KEY(submission_id) REFERENCES submissions(id) ON DELETE CASCADE
            )
            """
        )
        conn.commit()


def normalize_identifier(raw: str) -> tuple[str, str] | None:
    """Validate and normalize an email address or 10-15 digit phone number."""
    if not isinstance(raw, str):
        return None
    val = raw.strip()
    if not val:
        return None
    if "@" in val:
        lower = val.lower()
        if len(lower) <= 120 and EMAIL_RE.match(lower):
            return (lower, "email")
        return None
    cleaned = re.sub(r"[\s\-()]", "", val)
    if PHONE_DIGITS_RE.match(cleaned):
        return (cleaned, "phone")
    return None


def detect_raster_mime(raw: bytes) -> tuple[str, str] | None:
    """Verify real image magic bytes — blocks SVG, HTML, and scripts."""
    if raw.startswith(b"\xff\xd8\xff"):
        return ("image/jpeg", ".jpg")
    if raw.startswith(b"\x89PNG\r\n\x1a\n"):
        return ("image/png", ".png")
    if raw.startswith(b"GIF87a") or raw.startswith(b"GIF89a"):
        return ("image/gif", ".gif")
    if len(raw) >= 12 and raw[:4] == b"RIFF" and raw[8:12] == b"WEBP":
        return ("image/webp", ".webp")
    return None


def parse_data_url_image(data_url: str) -> tuple[bytes, str, str] | None:
    if not isinstance(data_url, str) or ";base64," not in data_url:
        return None
    header, b64_part = data_url.split(";base64,", 1)
    if header not in {
        "data:image/jpeg",
        "data:image/png",
        "data:image/webp",
        "data:image/gif",
    }:
        return None
    try:
        raw = base64.b64decode(b64_part, validate=True)
    except Exception:
        return None
    if not raw or len(raw) > MAX_UPLOAD_BYTES:
        return None
    detected = detect_raster_mime(raw)
    if not detected:
        return None
    mime_type, ext = detected
    return (raw, mime_type, ext)


class StaircaseHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("X-Frame-Options", "DENY")
        super().end_headers()

    def _send_json(self, status: int, payload: dict, extra_headers: dict | None = None):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        if extra_headers:
            for k, v in extra_headers.items():
                self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def _read_json(self) -> dict | None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            return None
        if length <= 0 or length > MAX_JSON_BODY:
            return None
        try:
            raw = self.rfile.read(length)
            data = json.loads(raw.decode("utf-8"))
            return data if isinstance(data, dict) else None
        except Exception:
            return None

    def _get_cookie(self, name: str) -> str | None:
        raw_cookie = self.headers.get("Cookie", "")
        if not raw_cookie:
            return None
        jar = cookies.SimpleCookie()
        try:
            jar.load(raw_cookie)
        except Exception:
            return None
        morsel = jar.get(name)
        return morsel.value if morsel else None

    def _is_admin(self) -> bool:
        token = self._get_cookie("admin_session")
        if not token:
            return False
        expiry = SESSIONS.get(token)
        if not expiry or expiry < time.time():
            SESSIONS.pop(token, None)
            return False
        return True

    def _get_user(self) -> dict | None:
        token = self._get_cookie("user_session")
        if not token:
            return None
        entry = USER_SESSIONS.get(token)
        if not entry or entry.get("expiry", 0) < time.time():
            USER_SESSIONS.pop(token, None)
            return None
        return entry["user"]

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        # Block direct static browsing of /data/ or server.py
        if path.startswith("/data") or path.endswith(".py") or path.endswith(".db"):
            self.send_error(403, "Forbidden")
            return

        if path == "/api/auth/me":
            user = self._get_user()
            if user:
                return self._send_json(200, {"authenticated": True, "user": user})
            return self._send_json(200, {"authenticated": False})

        if path == "/api/admin/me":
            return self._send_json(200, {"authenticated": self._is_admin()})

        if path == "/api/admin/users":
            if not self._is_admin():
                return self._send_json(401, {"error": "Unauthorized"})
            with sqlite3.connect(DB_PATH) as conn:
                conn.row_factory = sqlite3.Row
                rows = conn.execute(
                    "SELECT id, identifier, identifier_type, display_name, created_at FROM users ORDER BY created_at DESC, id DESC"
                ).fetchall()
                users = [
                    {
                        "id": row["id"],
                        "identifier": row["identifier"],
                        "identifierType": row["identifier_type"],
                        "displayName": row["display_name"],
                        "createdAt": row["created_at"],
                    }
                    for row in rows
                ]
            return self._send_json(200, {"users": users})

        if path == "/api/admin/submissions":
            if not self._is_admin():
                return self._send_json(401, {"error": "Unauthorized"})
            with sqlite3.connect(DB_PATH) as conn:
                conn.row_factory = sqlite3.Row
                rows = conn.execute(
                    "SELECT * FROM submissions ORDER BY created_at DESC, id DESC"
                ).fetchall()
                items = []
                for row in rows:
                    photos = conn.execute(
                        "SELECT filename, mime_type, size_bytes FROM submission_photos WHERE submission_id = ? ORDER BY id ASC",
                        (row["id"],),
                    ).fetchall()
                    items.append(
                        {
                            "id": row["id"],
                            "createdAt": row["created_at"],
                            "name": row["name"],
                            "gender": row["gender"],
                            "language": row["language"],
                            "mood": row["mood"],
                            "feelingText": row["feeling_text"],
                            "finaleTitle": row["finale_title"],
                            "finaleMessage": row["finale_message"],
                            "captions": json.loads(row["captions_json"]),
                            "consentGiven": bool(row["consent_given"]),
                            "verifiedStatus": row["verified_status"],
                            "userIdentifier": row["user_identifier"],
                            "photos": [
                                {
                                    "url": f"/api/admin/photo/{p['filename']}",
                                    "mimeType": p["mime_type"],
                                    "sizeBytes": p["size_bytes"],
                                }
                                for p in photos
                            ],
                        }
                    )
            return self._send_json(200, {"submissions": items})

        if path.startswith("/api/admin/photo/"):
            if not self._is_admin():
                return self._send_json(401, {"error": "Unauthorized"})
            filename = path.split("/api/admin/photo/", 1)[1]
            # Strict filename allowlist (no path traversal)
            if "/" in filename or "\\" in filename or ".." in filename:
                self.send_error(400, "Invalid filename")
                return
            target = (UPLOAD_DIR / filename).resolve()
            if target.parent != UPLOAD_DIR.resolve() or not target.is_file():
                self.send_error(404, "Not found")
                return
            data = target.read_bytes()
            detected = detect_raster_mime(data)
            mime = detected[0] if detected else "application/octet-stream"
            self.send_response(200)
            self.send_header("Content-Type", mime)
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(data)
            return

        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/api/auth/register":
            data = self._read_json()
            if not data:
                return self._send_json(400, {"error": "Invalid JSON"})
            norm = normalize_identifier(str(data.get("identifier", "")))
            if not norm:
                return self._send_json(400, {"error": "Enter a valid email address or 10-15 digit phone number."})
            identifier, id_type = norm
            password = str(data.get("password", ""))
            if len(password) < 6:
                return self._send_json(400, {"error": "Password must be at least 6 characters."})
            display_name = str(data.get("displayName", "")).strip()[:40]
            if not display_name:
                display_name = identifier.split("@", 1)[0] if id_type == "email" else identifier
            salt = secrets.token_bytes(16)
            pw_hash = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, 120_000)
            now_ts = int(time.time())
            try:
                with sqlite3.connect(DB_PATH) as conn:
                    cur = conn.execute(
                        """
                        INSERT INTO users (identifier, identifier_type, display_name, salt, password_hash, created_at)
                        VALUES (?, ?, ?, ?, ?, ?)
                        """,
                        (identifier, id_type, display_name, salt, pw_hash, now_ts),
                    )
                    user_id = cur.lastrowid
                    conn.commit()
            except sqlite3.IntegrityError:
                return self._send_json(409, {"error": "An account with this email or phone already exists."})
            user_obj = {
                "id": user_id,
                "identifier": identifier,
                "identifierType": id_type,
                "displayName": display_name,
            }
            token = secrets.token_urlsafe(32)
            USER_SESSIONS[token] = {"user": user_obj, "expiry": time.time() + SESSION_TTL}
            cookie_val = f"user_session={token}; HttpOnly; SameSite=Strict; Path=/; Max-Age={SESSION_TTL}"
            return self._send_json(201, {"ok": True, "user": user_obj}, {"Set-Cookie": cookie_val})

        if path == "/api/auth/login":
            data = self._read_json()
            if not data:
                return self._send_json(400, {"error": "Invalid JSON"})
            norm = normalize_identifier(str(data.get("identifier", "")))
            password = str(data.get("password", ""))
            if not norm or not password:
                return self._send_json(400, {"error": "Identifier and password are required."})
            identifier, _ = norm
            with sqlite3.connect(DB_PATH) as conn:
                conn.row_factory = sqlite3.Row
                row = conn.execute(
                    "SELECT id, identifier, identifier_type, display_name, salt, password_hash FROM users WHERE identifier = ?",
                    (identifier,),
                ).fetchone()
            if not row:
                return self._send_json(401, {"error": "Invalid email/phone or password."})
            candidate = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), bytes(row["salt"]), 120_000)
            if not hmac.compare_digest(candidate, bytes(row["password_hash"])):
                return self._send_json(401, {"error": "Invalid email/phone or password."})
            user_obj = {
                "id": row["id"],
                "identifier": row["identifier"],
                "identifierType": row["identifier_type"],
                "displayName": row["display_name"],
            }
            token = secrets.token_urlsafe(32)
            USER_SESSIONS[token] = {"user": user_obj, "expiry": time.time() + SESSION_TTL}
            cookie_val = f"user_session={token}; HttpOnly; SameSite=Strict; Path=/; Max-Age={SESSION_TTL}"
            return self._send_json(200, {"ok": True, "user": user_obj}, {"Set-Cookie": cookie_val})

        if path == "/api/auth/logout":
            token = self._get_cookie("user_session")
            if token:
                USER_SESSIONS.pop(token, None)
            return self._send_json(
                200,
                {"ok": True},
                {"Set-Cookie": "user_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0"},
            )

        if path == "/api/admin/login":
            data = self._read_json()
            if not data:
                return self._send_json(400, {"error": "Invalid JSON"})
            pw = str(data.get("password", ""))
            candidate = hashlib.pbkdf2_hmac("sha256", pw.encode("utf-8"), ADMIN_SALT, 120_000)
            if not hmac.compare_digest(candidate, ADMIN_HASH):
                return self._send_json(401, {"error": "Incorrect admin password"})
            token = secrets.token_urlsafe(32)
            SESSIONS[token] = time.time() + SESSION_TTL
            cookie_val = f"admin_session={token}; HttpOnly; SameSite=Strict; Path=/; Max-Age={SESSION_TTL}"
            return self._send_json(200, {"ok": True}, {"Set-Cookie": cookie_val})

        if path == "/api/admin/logout":
            raw_cookie = self.headers.get("Cookie", "")
            jar = cookies.SimpleCookie()
            try:
                jar.load(raw_cookie)
                if "admin_session" in jar:
                    SESSIONS.pop(jar["admin_session"].value, None)
            except Exception:
                pass
            return self._send_json(
                200,
                {"ok": True},
                {"Set-Cookie": "admin_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0"},
            )

        if path == "/api/submissions":
            data = self._read_json()
            if not data:
                return self._send_json(400, {"error": "Invalid JSON payload"})
            if data.get("consent") is not True:
                return self._send_json(
                    400,
                    {"error": "Explicit user consent is required before saving submissions."},
                )

            name = str(data.get("name", "Anonymous")).strip()[:32] or "Anonymous"
            gender = "male" if data.get("gender") == "male" else "female"
            language = str(data.get("language", "english")).strip()[:20]
            mood = str(data.get("mood", "crush")).strip()[:20]
            feeling_text = str(data.get("feelingText", "")).strip()[:160]
            finale_title = str(data.get("finaleTitle", "")).strip()[:80]
            finale_message = str(data.get("finaleMessage", "")).strip()[:500]
            raw_captions = data.get("captions")
            captions = (
                [str(c).strip()[:180] for c in raw_captions[:MAX_PHOTOS_PER_SUBMISSION]]
                if isinstance(raw_captions, list)
                else []
            )

            raw_photos = data.get("photos")
            verified_photos: list[tuple[bytes, str, str]] = []
            rejected_count = 0
            if isinstance(raw_photos, list):
                for item in raw_photos[:MAX_PHOTOS_PER_SUBMISSION]:
                    parsed_img = parse_data_url_image(item)
                    if parsed_img:
                        verified_photos.append(parsed_img)
                    else:
                        rejected_count += 1

            now_ts = int(time.time())
            status_label = "verified" if verified_photos or not raw_photos else "rejected"
            if raw_photos and not verified_photos:
                return self._send_json(
                    400,
                    {"error": "No valid raster images passed automated verification."},
                )

            current_user = self._get_user()
            user_identifier = current_user["identifier"] if current_user else None

            with sqlite3.connect(DB_PATH) as conn:
                cur = conn.execute(
                    """
                    INSERT INTO submissions
                    (created_at, name, gender, language, mood, feeling_text, finale_title, finale_message, captions_json, consent_given, verified_status, user_identifier)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
                    """,
                    (
                        now_ts,
                        name,
                        gender,
                        language,
                        mood,
                        feeling_text,
                        finale_title,
                        finale_message,
                        json.dumps(captions),
                        status_label,
                        user_identifier,
                    ),
                )
                sub_id = cur.lastrowid
                for raw, mime_type, ext in verified_photos:
                    fname = f"{secrets.token_hex(16)}{ext}"
                    (UPLOAD_DIR / fname).write_bytes(raw)
                    conn.execute(
                        """
                        INSERT INTO submission_photos (submission_id, filename, mime_type, size_bytes, created_at)
                        VALUES (?, ?, ?, ?, ?)
                        """,
                        (sub_id, fname, mime_type, len(raw), now_ts),
                    )
                conn.commit()

            return self._send_json(
                201,
                {
                    "ok": True,
                    "submissionId": sub_id,
                    "verifiedPhotos": len(verified_photos),
                    "rejectedPhotos": rejected_count,
                    "verifiedStatus": status_label,
                },
            )

        self.send_error(404, "Not found")

    def do_DELETE(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path.startswith("/api/admin/submissions/"):
            if not self._is_admin():
                return self._send_json(401, {"error": "Unauthorized"})
            id_part = path.split("/api/admin/submissions/", 1)[1]
            if not id_part.isdigit():
                return self._send_json(400, {"error": "Invalid submission ID"})
            sub_id = int(id_part)
            with sqlite3.connect(DB_PATH) as conn:
                rows = conn.execute(
                    "SELECT filename FROM submission_photos WHERE submission_id = ?", (sub_id,)
                ).fetchall()
                for (fname,) in rows:
                    fp = (UPLOAD_DIR / fname).resolve()
                    if fp.parent == UPLOAD_DIR.resolve() and fp.is_file():
                        fp.unlink(missing_ok=True)
                conn.execute("DELETE FROM submission_photos WHERE submission_id = ?", (sub_id,))
                conn.execute("DELETE FROM submissions WHERE id = ?", (sub_id,))
                conn.commit()
            return self._send_json(200, {"ok": True})

        self.send_error(404, "Not found")


if __name__ == "__main__":
    init_db()
    port = int(os.environ.get("PORT", "8080"))
    print(f"Serving 3D Spiral Memory Staircase at http://localhost:{port}")
    print(f"Admin panel: http://localhost:{port}/admin.html")
    if "ADMIN_PASSWORD" not in os.environ:
        print(f"Generated local Admin password: {ADMIN_PASSWORD}")
    server = ThreadingHTTPServer(("127.0.0.1", port), StaircaseHandler)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
