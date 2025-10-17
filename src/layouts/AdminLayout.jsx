import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { logout } from "../lib/auth";
import { Wifi, LogOut } from "lucide-react";

export default function AdminLayout() {
  const nav = useNavigate();
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/60 backdrop-blur bg-white/70">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="font-extrabold">Smart Cane Admin</div>
          <div className="flex items-center gap-2 text-xs">
            <span className="badge bg-emerald-50 text-emerald-600"><Wifi size={14}/> Online</span>
            <button className="btn-ghost" onClick={()=>{ logout(); nav("/admin/login"); }}>
              <LogOut size={16}/> Keluar
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 grid lg:grid-cols-[220px_1fr] gap-6">
        <aside className="card p-0 h-fit">
          <nav className="p-3 space-y-1 text-sm">
            <NavLink to="/admin/dashboard" className={({isActive})=>`block px-3 py-2 rounded-lg ${isActive?'bg-indigo-50 text-indigo-700':'hover:bg-slate-50'}`}>Dashboard</NavLink>
            <NavLink to="/admin/users"     className={({isActive})=>`block px-3 py-2 rounded-lg ${isActive?'bg-indigo-50 text-indigo-700':'hover:bg-slate-50'}`}>Pengguna</NavLink>
            <NavLink to="/admin/devices"   className={({isActive})=>`block px-3 py-2 rounded-lg ${isActive?'bg-indigo-50 text-indigo-700':'hover:bg-slate-50'}`}>Perangkat</NavLink>
          </nav>
        </aside>
        <main><Outlet/></main>
      </div>
    </div>
  );
}
