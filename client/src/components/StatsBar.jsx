export default function StatsBar({ score, mistakes, totalSwaps, swapsLabel = 'Swaps' }) {
  const stats = [
    { label: 'Score',    value: score },
    { label: 'Mistakes', value: mistakes },
    { label: swapsLabel, value: totalSwaps },
  ];

  return (
    <div className="flex gap-2">
      {stats.map(({ label, value }) => (
        <div key={label} className="bg-slate-800 rounded-lg px-3.5 py-2 text-center min-w-[60px]">
          <div className="text-[10px] text-slate-400 uppercase tracking-widest">{label}</div>
          <div className="text-xl font-medium text-slate-100 tabular-nums">{value}</div>
        </div>
      ))}
    </div>
  );
}
