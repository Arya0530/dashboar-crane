// src/lib/auth.js
const KEY   = "sc_session";
const USERS = "sc_accounts"; // {email, name, password, role}

function getAccounts() {
  try { return JSON.parse(localStorage.getItem(USERS) || "[]"); }
  catch { return []; }
}
function setAccounts(list) {
  localStorage.setItem(USERS, JSON.stringify(list));
}

export function registerUser({ name, email, password }) {
  const acc = getAccounts();
  if (!name || !email || !password) return { ok:false, error:"Lengkapi semua field" };
  if (acc.some(a => a.email === email)) return { ok:false, error:"Email sudah terdaftar" };
  acc.push({ name, email, password, role:"user" });
  setAccounts(acc);
  return { ok:true };
}

export function registerAdmin({ name, email, password, code }) {
  // DEMO: ganti 'SMARTCANE-ADMIN' ke secret kamu sendiri nanti
  if (code !== "SMARTCANE-ADMIN") return { ok:false, error:"Admin code salah" };
  const acc = getAccounts();
  if (!name || !email || !password) return { ok:false, error:"Lengkapi semua field" };
  if (acc.some(a => a.email === email)) return { ok:false, error:"Email sudah terdaftar" };
  acc.push({ name, email, password, role:"admin" });
  setAccounts(acc);
  return { ok:true };
}

export function loginUser({ email, password }) {
  const acc = getAccounts();
  const user = acc.find(a => a.email === email && a.password === password && a.role==="user");
  if (!user) return { ok:false, error:"Email/password salah" };
  localStorage.setItem(KEY, JSON.stringify({ email:user.email, role:"user", ts:Date.now() }));
  return { ok:true };
}

export function loginAdmin({ email, password }) {
  const acc = getAccounts();
  const admin = acc.find(a => a.email === email && a.password === password && a.role==="admin");
  if (!admin) return { ok:false, error:"Email/password salah" };
  localStorage.setItem(KEY, JSON.stringify({ email:admin.email, role:"admin", ts:Date.now() }));
  return { ok:true };
}

export function getSession() {
  try { return JSON.parse(localStorage.getItem(KEY) || "null"); }
  catch { return null; }
}
export function isAuthed(role) {
  const s = getSession();
  if (!s) return false;
  return role ? s.role === role : true;
}
export function logout() { localStorage.removeItem(KEY); }
