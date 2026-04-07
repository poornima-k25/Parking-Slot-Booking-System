// ── Auth helpers ──────────────────────────────────────────────────────────
const getToken = () => localStorage.getItem('token');
const getUser  = () => JSON.parse(localStorage.getItem('user') || 'null');

function saveAuth(token, user) {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
}

function clearAuth() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

function requireAuth(role) {
  const user = getUser();
  if (!user || !getToken()) { window.location.href = '/pages/login.html'; return false; }
  if (role && user.role !== role) { window.location.href = '/pages/dashboard.html'; return false; }
  return true;
}

// ── API fetch wrapper ─────────────────────────────────────────────────────
async function api(method, url, body) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
  };
  if (body) opts.body = JSON.stringify(body);
  const res  = await fetch(url, opts);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

// ── Toast notifications ───────────────────────────────────────────────────
function toast(msg, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.textContent = msg;
  container.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

// ── Sidebar helpers ───────────────────────────────────────────────────────
function buildSidebar(activePage) {
  const user = getUser();
  if (!user) return;

  const isAdmin = user.role === 'admin';
  const links = [
    { href: '/pages/dashboard.html', icon: '📊', label: 'Dashboard', key: 'dashboard' },
    { href: '/pages/slots.html',     icon: '🅿️',  label: 'Parking Slots', key: 'slots' },
    { href: '/pages/bookings.html',  icon: '📋', label: 'My Bookings', key: 'bookings' },
    ...(isAdmin ? [{ href: '/pages/admin.html', icon: '⚙️', label: 'Admin Panel', key: 'admin' }] : []),
  ];

  document.getElementById('sidebar-nav').innerHTML = links.map(l => `
    <a href="${l.href}" class="nav-link ${activePage === l.key ? 'active' : ''}">
      <span class="icon">${l.icon}</span> ${l.label}
    </a>
  `).join('');

  document.getElementById('user-name').textContent = user.username;
  document.getElementById('user-role').textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1);
  document.getElementById('user-avatar').textContent = user.username[0].toUpperCase();
}

function logout() {
  clearAuth();
  window.location.href = '/pages/login.html';
}

// ── Modal helpers ─────────────────────────────────────────────────────────
function openModal(id)  { document.getElementById(id).classList.add('show'); }
function closeModal(id) { document.getElementById(id).classList.remove('show'); }

// ── Format helpers ────────────────────────────────────────────────────────
function fmtDate(d) {
  return new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}
function fmtCost(n) { return '₹' + Number(n).toFixed(2); }
