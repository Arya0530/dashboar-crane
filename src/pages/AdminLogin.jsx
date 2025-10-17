// src/pages/AdminLogin.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginAdmin, isAuthed } from "../lib/auth";

export default function AdminLogin() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    const res = loginAdmin({ email, password });
    if (res.ok) nav("/admin/dashboard");
    else setErr(res.error || "Login gagal");
  }

  // kalau udah login admin, langsung lempar ke dashboard
  if (isAuthed("admin")) nav("/admin/dashboard");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50/40 to-cyan-50/40">
      <div className="card w-full max-w-xl">
        <div className="card-header"><div className="font-extrabold text-xl">Masuk Admin</div></div>
        <div className="card-body">
          <form className="space-y-4" onSubmit={onSubmit}>
            {err && <div className="badge bg-red-50 text-red-600">{err}</div>}
            <label className="text-sm">Email</label>
            <input className="input" value={email} onChange={e=>setEmail(e.target.value)} required />
            <label className="text-sm">Password</label>
            <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
            <button className="btn-primary w-full" type="submit">Masuk</button>
            <p className="text-sm text-slate-600">
              Bukan admin? <Link className="text-sc-primary font-semibold" to="/login">Login User</Link>
            </p>
            <p className="text-sm text-slate-600 text-center">
  Belum punya akun admin?{" "}
  <Link to="/admin/register" className="text-sc-primary font-semibold">
    Daftar Admin
  </Link>
  {"  "} | {"  "}
  Bukan admin?{" "}
  <Link to="/login" className="text-sc-primary font-semibold">
    Login User
  </Link>
</p>

          </form>
        </div>
      </div>
    </div>
  );
}
