import Logo from "../components/Logo";

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:flex items-center justify-center p-10 bg-gradient-to-br from-indigo-100 to-cyan-100">
        <div className="max-w-md">
          <Logo className="mb-6"/>
          <h2 className="text-3xl font-extrabold mb-2">Smart Cane Admin</h2>
          <p className="text-slate-600">Pantau sensor, baterai, keamanan, GPS, dan log aktivitas secara real-time.</p>
        </div>
      </div>
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-6">
            <h1 className="text-2xl font-extrabold">{title}</h1>
            {subtitle && <p className="text-slate-600 mt-1">{subtitle}</p>}
          </div>
          <div className="card"><div className="card-body">{children}</div></div>
        </div>
      </div>
    </div>
  );
}
