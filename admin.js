const loginView = document.getElementById("loginView");
const dashboardView = document.getElementById("dashboardView");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const adminEmail = document.getElementById("adminEmail");
const adminPassword = document.getElementById("adminPassword");
const submissionsGrid = document.getElementById("submissionsGrid");
const usersList = document.getElementById("usersList");
const statSubmissions = document.getElementById("statSubmissions");
const statPhotos = document.getElementById("statPhotos");
const statUsers = document.getElementById("statUsers");

const SUPABASE_CFG = window.SUPABASE_CONFIG || null;
const ADMIN_TOKEN_KEY = "sb_admin_access_token";

function getAdminToken() {
  try {
    return window.sessionStorage.getItem(ADMIN_TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

function setAdminToken(token) {
  try {
    if (token) window.sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    else window.sessionStorage.removeItem(ADMIN_TOKEN_KEY);
  } catch {
    // ignore
  }
}

function sbHeaders(token) {
  return {
    apikey: SUPABASE_CFG.publishableKey,
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json"
  };
}

async function checkSession() {
  const token = getAdminToken();
  if (!SUPABASE_CFG || !token) {
    showLogin();
    return;
  }
  try {
    const res = await fetch(`${SUPABASE_CFG.url}/auth/v1/user`, {
      headers: sbHeaders(token)
    });
    if (!res.ok) {
      setAdminToken("");
      showLogin();
      return;
    }
    const user = await res.json();
    const role = user && user.app_metadata ? user.app_metadata.role : "";
    if (role !== "admin") {
      setAdminToken("");
      showLogin();
      return;
    }
    showDashboard();
  } catch {
    showLogin();
  }
}

function showLogin() {
  loginView.hidden = false;
  dashboardView.hidden = true;
}

function showDashboard() {
  loginView.hidden = true;
  dashboardView.hidden = false;
  loadSubmissions();
}

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  loginError.textContent = "";
  const email = adminEmail.value.trim();
  const pw = adminPassword.value;
  try {
    const res = await fetch(`${SUPABASE_CFG.url}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_CFG.publishableKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password: pw })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.access_token) {
      loginError.textContent = data.error_description || data.msg || "Invalid email or password.";
      return;
    }
    const role = data.user && data.user.app_metadata ? data.user.app_metadata.role : "";
    if (role !== "admin") {
      loginError.textContent = "This account does not have admin permission (app_metadata.role must be 'admin').";
      return;
    }
    setAdminToken(data.access_token);
    adminPassword.value = "";
    showDashboard();
  } catch {
    loginError.textContent = "Could not reach Supabase Auth. Check your connection.";
  }
});

document.getElementById("logoutBtn").addEventListener("click", async () => {
  const token = getAdminToken();
  if (token && SUPABASE_CFG) {
    fetch(`${SUPABASE_CFG.url}/auth/v1/logout`, {
      method: "POST",
      headers: sbHeaders(token)
    }).catch(() => {});
  }
  setAdminToken("");
  showLogin();
});

document.getElementById("refreshBtn").addEventListener("click", loadSubmissions);

async function getSignedPhotoUrl(path, token) {
  try {
    const res = await fetch(`${SUPABASE_CFG.url}/storage/v1/object/sign/${SUPABASE_CFG.bucket}/${encodeURIComponent(path)}`, {
      method: "POST",
      headers: sbHeaders(token),
      body: JSON.stringify({ expiresIn: 600 })
    });
    if (!res.ok) return "";
    const data = await res.json();
    return data.signedURL ? `${SUPABASE_CFG.url}/storage/v1${data.signedURL}` : "";
  } catch {
    return "";
  }
}

async function loadSubmissions() {
  const token = getAdminToken();
  if (!token) {
    showLogin();
    return;
  }

  submissionsGrid.textContent = "";
  const res = await fetch(`${SUPABASE_CFG.url}/rest/v1/submissions?select=*&order=created_at.desc`, {
    headers: sbHeaders(token)
  });
  if (res.status === 401 || res.status === 403) {
    setAdminToken("");
    showLogin();
    return;
  }

  const list = await res.json().catch(() => []);
  const rows = Array.isArray(list) ? list : [];

  statSubmissions.textContent = String(rows.length);
  const totalPhotos = rows.reduce((sum, item) => sum + (Array.isArray(item.photo_paths) ? item.photo_paths.length : 0), 0);
  statPhotos.textContent = String(totalPhotos);

  const uniqueUsers = Array.from(new Set(rows.map(r => r.user_identifier).filter(Boolean)));
  if (statUsers) statUsers.textContent = String(uniqueUsers.length);

  if (usersList) {
    usersList.textContent = "";
    if (!uniqueUsers.length) {
      const emptyU = document.createElement("div");
      emptyU.className = "empty-state";
      emptyU.textContent = "Consented user identifiers will appear here once users sign in and submit.";
      usersList.appendChild(emptyU);
    } else {
      uniqueUsers.forEach(uid => {
        const uRow = document.createElement("div");
        uRow.className = "user-row";
        const idEl = document.createElement("div");
        idEl.className = "user-id";
        idEl.textContent = uid;
        uRow.appendChild(idEl);
        usersList.appendChild(uRow);
      });
    }
  }

  if (!rows.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No consented submissions in Supabase yet. Once someone checks consent and submits, it appears here.";
    submissionsGrid.appendChild(empty);
    return;
  }

  const signedResults = await Promise.all(
    rows.map(item =>
      Array.isArray(item.photo_paths) && item.photo_paths.length
        ? Promise.all(item.photo_paths.map(p => getSignedPhotoUrl(p, token)))
        : Promise.resolve([])
    )
  );

  rows.forEach((item, rowIdx) => {
    const card = document.createElement("article");
    card.className = "sub-card";

    const top = document.createElement("div");
    top.className = "sub-top";
    const nameEl = document.createElement("div");
    nameEl.className = "sub-name";
    nameEl.textContent = item.name || "Anonymous";
    const timeEl = document.createElement("div");
    timeEl.className = "sub-time";
    timeEl.textContent = new Date(item.created_at).toLocaleString();
    top.appendChild(nameEl);
    top.appendChild(timeEl);

    const badges = document.createElement("div");
    badges.className = "badges";
    const tags = [
      { text: item.gender === "male" ? "For Him" : "For Her", ok: false },
      { text: item.language, ok: false },
      { text: item.mood, ok: false },
      { text: "✓ Consent Given", ok: true },
      { text: `✓ ${item.verified_status || "verified"}`, ok: true }
    ];
    if (item.user_identifier) {
      tags.push({ text: `by ${item.user_identifier}`, ok: false });
    }
    if (item.recipient_reply) {
      const isYes = /^yes\b/i.test(String(item.recipient_reply).trim());
      tags.push({ text: `${isYes ? "♥" : "•"} Crush Replied: ${item.recipient_reply}`, ok: isYes });
    }
    tags.forEach(t => {
      const b = document.createElement("span");
      b.className = t.ok ? "badge ok" : "badge";
      b.textContent = t.text;
      badges.appendChild(b);
    });

    card.appendChild(top);
    card.appendChild(badges);

    const signedUrls = signedResults[rowIdx] || [];
    if (signedUrls.some(Boolean)) {
      const strip = document.createElement("div");
      strip.className = "photo-strip";
      signedUrls.forEach((signed, idx) => {
        if (signed) {
          const img = document.createElement("img");
          img.src = signed;
          img.alt = `${item.name} photo ${idx + 1}`;
          img.loading = "lazy";
          strip.appendChild(img);
        }
      });
      card.appendChild(strip);
    }

    if (item.finale_title || item.finale_message) {
      const msg = document.createElement("p");
      msg.className = "sub-msg";
      msg.textContent = `"${item.finale_title || item.finale_message}"`;
      card.appendChild(msg);
    }

    if (Array.isArray(item.captions) && item.captions.length) {
      const ul = document.createElement("ul");
      ul.className = "sub-captions";
      item.captions.slice(0, 3).forEach(cap => {
        const li = document.createElement("li");
        li.textContent = cap;
        ul.appendChild(li);
      });
      card.appendChild(ul);
    }

    const delBtn = document.createElement("button");
    delBtn.className = "del-btn";
    delBtn.type = "button";
    delBtn.textContent = "Delete Submission";
    delBtn.addEventListener("click", async () => {
      if (Array.isArray(item.photo_paths) && item.photo_paths.length) {
        await fetch(`${SUPABASE_CFG.url}/storage/v1/object/${SUPABASE_CFG.bucket}`, {
          method: "DELETE",
          headers: sbHeaders(token),
          body: JSON.stringify({ prefixes: item.photo_paths })
        }).catch(() => {});
      }
      await fetch(`${SUPABASE_CFG.url}/rest/v1/submissions?id=eq.${encodeURIComponent(item.id)}`, {
        method: "DELETE",
        headers: sbHeaders(token)
      });
      loadSubmissions();
    });
    card.appendChild(delBtn);

    submissionsGrid.appendChild(card);
  });
}

checkSession();
