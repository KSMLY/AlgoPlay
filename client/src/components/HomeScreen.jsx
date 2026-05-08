const ALGO_CARDS = [
  {
    id: 'bubble',
    name: 'Bubble Sort',
    description: 'Swap adjacent bars that are out of order. Neighbors only!',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1"  y="5"  width="4" height="12" rx="1" fill="#64748b"/>
        <rect x="13" y="2"  width="4" height="15" rx="1" fill="#64748b"/>
        <line x1="6.5" y1="8.5" x2="11.5" y2="8.5" stroke="#94a3b8" strokeWidth="1.3"/>
        <path d="M9.5,6.5 L11.5,8.5 L9.5,10.5" stroke="#94a3b8" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8.5,6.5 L6.5,8.5 L8.5,10.5" stroke="#94a3b8" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'selection',
    name: 'Selection Sort',
    description: 'Find the unsorted minimum and place it at the front each round.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1"   y="11" width="3" height="6"  rx="1" fill="#64748b"/>
        <rect x="5.5" y="8"  width="3" height="9"  rx="1" fill="#64748b"/>
        <rect x="10"  y="4"  width="3" height="13" rx="1" fill="#64748b"/>
        <rect x="14.5" y="7" width="3" height="10" rx="1" fill="#64748b"/>
        <circle cx="2.5" cy="10" r="1.8" stroke="#f59e0b" strokeWidth="1.4" fill="none"/>
        <path d="M2.5,8 V3 M1.2,4.3 L2.5,3 L3.8,4.3" stroke="#f59e0b" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'insertion',
    name: 'Insertion Sort',
    description: 'Shift each new element left until it reaches its correct spot.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1"   y="12" width="3" height="5"  rx="1" fill="#64748b"/>
        <rect x="5.5" y="8"  width="3" height="9"  rx="1" fill="#64748b"/>
        <rect x="10"  y="4"  width="3" height="13" rx="1" fill="#64748b"/>
        <rect x="14.5" y="5" width="3" height="12" rx="1" fill="#64748b" opacity="0.4"/>
        <path d="M14,8.5 L11.5,8.5 M13,7 L11.5,8.5 L13,10" stroke="#93c5fd" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'quick',
    name: 'Quick Sort',
    description: 'Partition around a pivot: move smaller elements left, skip larger ones.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1"   y="10" width="3"   height="7"  rx="1" fill="#64748b"/>
        <rect x="5.5" y="7"  width="3"   height="10" rx="1" fill="#64748b"/>
        <rect x="8.5" y="2"  width="3.5" height="15" rx="1" fill="#93c5fd" opacity="0.75"/>
        <rect x="13.5" y="5" width="3"   height="12" rx="1" fill="#64748b"/>
        <line x1="10.25" y1="1" x2="10.25" y2="17" stroke="#3b82f6" strokeWidth="1.1" strokeDasharray="2 2" opacity="0.7"/>
      </svg>
    ),
  },
  {
    id: 'merge',
    name: 'Merge Sort',
    description: 'Merge adjacent sorted segments by picking the smaller candidate each time.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1"   y="10" width="3" height="7"  rx="1" fill="#64748b"/>
        <rect x="5.5" y="6"  width="3" height="11" rx="1" fill="#64748b"/>
        <rect x="10"  y="9"  width="3" height="8"  rx="1" fill="#64748b"/>
        <rect x="14.5" y="4" width="3" height="13" rx="1" fill="#64748b"/>
        <path d="M3,4 L7,4 M5,2.5 L7,4 L5,5.5" stroke="#94a3b8" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15,4 L11,4 M13,2.5 L11,4 L13,5.5" stroke="#94a3b8" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: 'counting',
    name: 'Counting Sort',
    description: 'Count element frequencies into buckets, then reconstruct in order.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1"   y="9"  width="2.5" height="8" rx="0.8" fill="#64748b"/>
        <rect x="4.5" y="9"  width="2.5" height="8" rx="0.8" fill="#64748b"/>
        <rect x="8"   y="9"  width="2.5" height="8" rx="0.8" fill="#64748b"/>
        <rect x="11.5" y="9" width="2.5" height="8" rx="0.8" fill="#64748b"/>
        <rect x="15"  y="9"  width="2.5" height="8" rx="0.8" fill="#64748b"/>
        <rect x="1"   y="6"  width="2.5" height="2" rx="0.5" fill="#60a5fa" opacity="0.8"/>
        <rect x="4.5" y="3"  width="2.5" height="5" rx="0.5" fill="#60a5fa" opacity="0.8"/>
        <rect x="8"   y="1"  width="2.5" height="7" rx="0.5" fill="#60a5fa" opacity="0.8"/>
        <rect x="11.5" y="4" width="2.5" height="4" rx="0.5" fill="#60a5fa" opacity="0.8"/>
        <rect x="15"  y="5"  width="2.5" height="3" rx="0.5" fill="#60a5fa" opacity="0.8"/>
      </svg>
    ),
  },
];

export default function HomeScreen({ onSelect, onBack }) {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          {onBack && (
            <button
              onClick={onBack}
              className="text-slate-500 hover:text-slate-300 text-sm transition-colors mb-4 block mx-auto"
            >
              ← Back
            </button>
          )}
          <img
            src="/algo_logo.png"
            alt="AlgoPlay"
            className="mx-auto mb-3 select-none"
            style={{ width: '170px', height: 'auto', display: 'block' }}
          />
          <p className="text-slate-400 text-base">Sorting Algorithms</p>
        </div>

        <div className="flex flex-col gap-2.5">
          {ALGO_CARDS.map((card) => (
            <button
              key={card.id}
              onClick={() => onSelect(card.id)}
              className="w-full text-left px-4 py-3.5 rounded-xl border border-slate-700 bg-slate-800 hover:border-slate-500 hover:bg-slate-750 cursor-pointer active:scale-[0.99] transition-all duration-150"
            >
              <div className="flex items-center gap-3.5">
                <div className="shrink-0 w-9 h-9 rounded-lg bg-slate-700/60 flex items-center justify-center">
                  {card.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-slate-100 text-sm">{card.name}</div>
                  <div className="text-slate-500 text-xs mt-0.5 leading-snug">{card.description}</div>
                </div>
                <span className="text-slate-600 text-base shrink-0">›</span>
              </div>
            </button>
          ))}
        </div>

        <p className="text-center text-slate-600 text-xs mt-6">
          +10 per correct move &nbsp;·&nbsp; +50 on completion
        </p>
      </div>
    </div>
  );
}
