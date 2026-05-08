const TABS = [
  { id: 'sll',   label: 'Linked List' },
  { id: 'stack', label: 'Stack' },
  { id: 'bst',   label: 'BST' },
  { id: 'bfs',   label: 'BFS' },
];

export default function DSTabs({ current, onChange }) {
  return (
    <div className="flex gap-1.5 flex-wrap">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={[
            'px-3 py-1.5 rounded-lg border text-xs sm:text-sm transition-all duration-150 select-none',
            current === tab.id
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
