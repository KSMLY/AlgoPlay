const TABS = [
  { id: 'bubble',    label: 'Bubble' },
  { id: 'selection', label: 'Selection' },
  { id: 'insertion', label: 'Insertion' },
  { id: 'quick',     label: 'Quick' },
  { id: 'merge',     label: 'Merge' },
  { id: 'counting',  label: 'Counting' },
];

export default function AlgoTabs({ current, onChange }) {
  return (
    <div className="flex gap-1.5 flex-wrap">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          disabled={tab.locked}
          onClick={() => !tab.locked && onChange(tab.id)}
          className={[
            'px-3 py-1.5 rounded-lg border text-xs sm:text-sm transition-all duration-150 select-none',
            tab.locked
              ? 'opacity-40 cursor-not-allowed border-slate-700 text-slate-400'
              : current === tab.id
              ? 'bg-blue-900/40 text-blue-300 border-blue-700 font-medium cursor-default'
              : 'bg-transparent border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-300 cursor-pointer',
          ].join(' ')}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
