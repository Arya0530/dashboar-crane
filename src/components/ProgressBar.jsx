export default function ProgressBar({ percent=0 }) {
  return (
    <div className="w-full h-2 rounded-full bg-slate-100">
      <div className="h-2 rounded-full bg-emerald-500 transition-all" style={{ width: `${percent}%` }}/>
    </div>
  );
}
