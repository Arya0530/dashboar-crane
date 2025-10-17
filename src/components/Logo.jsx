import { Navigation } from "lucide-react";
export default function Logo({ className="" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="h-9 w-9 grid place-items-center rounded-2xl bg-gradient-to-br from-sc-primary to-purple-500 text-white shadow-soft">
        <Navigation size={20}/>
      </div>
      <div className="font-extrabold text-lg">Smart Cane</div>
    </div>
  );
}
