export default function StatCard({ title, subtitle, value, footer, right }) {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="text-sm text-slate-500">{subtitle}</div>
          <div className="font-semibold">{title}</div>
        </div>
        {right}
      </div>
      <div className="card-body">
        <div className="text-4xl font-extrabold">{value}</div>
        {footer && <div className="mt-3 text-sm text-slate-500">{footer}</div>}
      </div>
    </div>
  );
}
