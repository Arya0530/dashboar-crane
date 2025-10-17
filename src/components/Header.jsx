import Logo from "./Logo";
import { Wifi, Settings, LogOut } from "lucide-react";
import { logout } from "../lib/auth";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const nav = useNavigate();
  return (
    <header className="sticky top-0 z-40 border-b border-white/60 backdrop-blur bg-white/70">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <Logo />
        <div className="flex items-center gap-2 text-xs">
          <span className="badge bg-emerald-50 text-emerald-600"><Wifi size={14}/> Online</span>
          <button onClick={()=>nav('/settings')} className="btn-ghost"><Settings size={16}/> Pengaturan</button>
          <button onClick={()=>{logout(); nav('/login');}} className="btn-ghost"><LogOut size={16}/> Keluar</button>
        </div>
      </div>
    </header>
  );
}
