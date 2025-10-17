import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../lib/auth";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    const res = login({ email, password });
    if (res.ok) nav("/dashboard");
    else setErr(res.error || "Login gagal");
  }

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
            <p className="text-sm text-slate-600">Belum punya akun? <Link className="text-sc-primary font-semibold" to="/register">Daftar</Link></p>
          </form>
        </div>
      </div>
    </div>
  );
}
