const loginView = document.getElementById("loginView");
const dashboardView = document.getElementById("dashboardView");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const adminPassword = document.getElementById("adminPassword");
const submissionsGrid = document.getElementById("submissionsGrid");
const usersList = document.getElementById("usersList");
const statSubmissions = document.getElementById("statSubmissions");
const statPhotos = document.getElementById("statPhotos");
const statUsers = document.getElementById("statUsers");

async function checkSession() {
  try {
    const res = await fetch("/api/admin/me", { credentials: "same-origin" });
    const data = await res.json();
    if (data.authenticated) {
      showDashboard();
    } else {
      showLogin();
    }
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
  loadDashboardData();
}

function loadDashboardData() {
  loadSubmissions();
  loadUsers();
}

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  loginError.textContent = "";
  const pw = adminPassword.value;
  try {
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ password: pw })
    });
    const data = await res.json();
    if (!res.ok) {
      loginError.textContent = data.error || "Sign-in failed.";
      return;
    }
    adminPassword.value = "";
    showDashboard();
  } catch {
    loginError.textContent = "Server error. Make sure server.py is running.";
  }
});

document.getElementById("logoutBtn").addEventListener("click", async () => {
  await fetch("/api/admin/logout", { method: "POST", credentials: "same-origin" });
  showLogin();
});

document.getElementById("refreshBtn").addEventListener("click", loadDashboardData);

async function loadUsers() {
  if (!usersList) return;
  usersList.textContent = "";
  const res = await fetch("/api/admin/users", { credentials: "same-origin" });
  if (res.status === 401) {
    showLogin();
    return;
  }
  const data = await res.json();
  const list = Array.isArray(data.users) ? data.users : [];
  if (statUsers) statUsers.textContent = String(list.length);

  if (!list.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No registered user accounts yet.";
    usersList.appendChild(empty);
    return;
  }

  list.forEach(user => {
    const row = document.createElement("div");
    row.className = "user-row";

    const top = document.createElement("div");
    top.className = "user-row-top";

    const nameEl = document.createElement("span");
    nameEl.className = "user-name";
    nameEl.textContent = user.displayName || "User";

    const typeBadge = document.createElement("span");
    typeBadge.className = "badge";
    typeBadge.textContent = user.identifierType === "phone" ? "Phone" : "Email";

    top.appendChild(nameEl);
    top.appendChild(typeBadge);

    const idEl = document.createElement("div");
    idEl.className = "user-id";
    idEl.textContent = user.identifier || "";

    const metaEl = document.createElement("div");
    metaEl.className = "user-meta";
    metaEl.textContent = `Joined ${new Date((user.createdAt || 0) * 1000).toLocaleString()}`;

    row.appendChild(top);
    row.appendChild(idEl);
    row.appendChild(metaEl);
    usersList.appendChild(row);
  });
}

async function loadSubmissions() {
  submissionsGrid.textContent = "";
  const res = await fetch("/api/admin/submissions", { credentials: "same-origin" });
  if (res.status === 401) {
    showLogin();
    return;
  }
  const data = await res.json();
  const list = Array.isArray(data.submissions) ? data.submissions : [];

  statSubmissions.textContent = String(list.length);
  const totalPhotos = list.reduce((sum, item) => sum + (item.photos?.length || 0), 0);
  statPhotos.textContent = String(totalPhotos);

  if (!list.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No consented submissions yet. When someone consents & saves photos, they will appear here.";
    submissionsGrid.appendChild(empty);
    return;
  }

  list.forEach(item => {
    const card = document.createElement("article");
    card.className = "sub-card";

    const top = document.createElement("div");
    top.className = "sub-top";
    const nameEl = document.createElement("div");
    nameEl.className = "sub-name";
    nameEl.textContent = item.name || "Anonymous";
    const timeEl = document.createElement("div");
    timeEl.className = "sub-time";
    timeEl.textContent = new Date((item.createdAt || 0) * 1000).toLocaleString();
    top.appendChild(nameEl);
    top.appendChild(timeEl);

    const badges = document.createElement("div");
    badges.className = "badges";
    const tags = [
      { text: item.gender === "male" ? "For Him" : "For Her", ok: false },
      { text: item.language, ok: false },
      { text: item.mood, ok: false },
      { text: "✓ Consent Given", ok: true },
      { text: `✓ ${item.verifiedStatus || "verified"}`, ok: true }
    ];
    if (item.userIdentifier) {
      tags.push({ text: `by ${item.userIdentifier}`, ok: false });
    }
    tags.forEach(t => {
      const b = document.createElement("span");
      b.className = t.ok ? "badge ok" : "badge";
      b.textContent = t.text;
      badges.appendChild(b);
    });

    card.appendChild(top);
    card.appendChild(badges);

    if (Array.isArray(item.photos) && item.photos.length) {
      const strip = document.createElement("div");
      strip.className = "photo-strip";
      item.photos.forEach((p, idx) => {
        const img = document.createElement("img");
        img.src = p.url;
        img.alt = `${item.name} photo ${idx + 1}`;
        img.loading = "lazy";
        strip.appendChild(img);
      });
      card.appendChild(strip);
    }

    if (item.finaleTitle || item.finaleMessage) {
      const msg = document.createElement("p");
      msg.className = "sub-msg";
      msg.textContent = `"${item.finaleTitle || item.finaleMessage}"`;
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
      await fetch(`/api/admin/submissions/${item.id}`, {
        method: "DELETE",
        credentials: "same-origin"
      });
      loadSubmissions();
    });
    card.appendChild(delBtn);

    submissionsGrid.appendChild(card);
  });
}

checkSession();
