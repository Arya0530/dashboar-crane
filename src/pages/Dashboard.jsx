import StatCard from "../components/StatCard";
import ProgressBar from "../components/ProgressBar";

export default function Dashboard(){
  const battery = 75;
  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-6">
        <StatCard
          title="Jarak Sensor"
          subtitle="Deteksi rintangan"
          value={<span>1.8 <span className="text-2xl">meter</span></span>}
          right={<span className="badge bg-emerald-50 text-emerald-600">Aman</span>}
          footer="Update: 30/08/2025 22:50"
        />

        <div className="card">
          <div className="card-header">
            <div>
              <div className="text-sm text-slate-500">Status pengisian</div>
              <div className="font-semibold">Daya Baterai</div>
            </div>
            <span className="badge bg-indigo-50 text-indigo-700">Estimasi 8.5 jam</span>
          </div>
          <div className="card-body space-y-3">
            <div className="text-4xl font-extrabold">{battery}%</div>
            <ProgressBar percent={battery}/>
            <div className="text-sm text-slate-500">Charging • cane-001</div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <div className="text-sm text-slate-500">Monitoring real-time</div>
              <div className="font-semibold">Status Keamanan</div>
            </div>
          </div>
          <div className="card-body space-y-3">
            <div className="flex items-center justify-between">
              <div className="badge bg-emerald-50 text-emerald-600">Jalur aman, tidak ada rintangan</div>
              <button className="btn-ghost">Lihat Detail Lengkap →</button>
            </div>
            <div className="badge bg-indigo-50 text-indigo-700">Sistem navigasi aktif</div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="text-sm text-slate-500">Lokasi real-time perangkat</div>
              <div className="font-semibold">Pelacakan GPS Live</div>
            </div>
            <span className="badge bg-purple-50 text-purple-700">Live</span>
          </div>
          <div className="card-body">
            <div className="rounded-xl bg-gradient-to-br from-purple-50 to-indigo-50 p-6 text-center">
              <div className="font-semibold mb-1">📍 Lokasi Saat Ini</div>
              <div className="text-slate-700">-7.11844, 112.42167</div>
              <div className="text-xs text-slate-500">Akurasi ±141 m</div>
              <button className="btn-primary mt-4">Buka Maps Tracker</button>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <div className="text-sm text-slate-500">Riwayat sistem terbaru</div>
              <div className="font-semibold">Log Aktivitas</div>
            </div>
            <span className="badge bg-slate-100 text-slate-600">⟳</span>
          </div>
          <div className="card-body text-center text-slate-500">
            Belum ada aktivitas — log akan tampil real-time.
            <div className="mt-4 flex items-center justify-center gap-3">
              <button className="btn-ghost">Export Log</button>
              <button className="btn-ghost">Refresh</button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 text-xs text-slate-500">Sistem Aktif • Sync baru saja • Uptime: 24h 15m</div>
    </div>
  );
}
