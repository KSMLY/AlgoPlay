import { DS_CARDS } from '../ds/dsInitialState';

const DS_ICONS = {
  bfs: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="2.2" fill="#3b82f6" />
      <circle cx="9" cy="9" r="5.5" stroke="#3b82f6" strokeWidth="1.2" fill="none" strokeDasharray="2 1.5" opacity="0.65" />
      <circle cx="9" cy="9" r="8.2" stroke="#3b82f6" strokeWidth="1" fill="none" strokeDasharray="1.5 2" opacity="0.35" />
    </svg>
  ),
  sll: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="3"  cy="9" r="2.5" stroke="#94a3b8" strokeWidth="1.5"/>
      <circle cx="9"  cy="9" r="2.5" stroke="#94a3b8" strokeWidth="1.5"/>
      <circle cx="15" cy="9" r="2.5" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="5.5"  y1="9" x2="6.3"  y2="9" stroke="#94a3b8" strokeWidth="1.4"/>
      <line x1="11.5" y1="9" x2="12.3" y2="9" stroke="#94a3b8" strokeWidth="1.4"/>
      <path d="M11,7 L13.5,9 L11,11" stroke="#94a3b8" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  stack: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="2" y="2"  width="14" height="4" rx="1.2" fill="#64748b"/>
      <rect x="2" y="7"  width="14" height="4" rx="1.2" fill="#64748b"/>
      <rect x="2" y="12" width="14" height="4" rx="1.2" fill="#64748b"/>
      <path d="M9,1.5 V0 M7.5,1 L9,0 L10.5,1" stroke="#94a3b8" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" opacity="0.7"/>
    </svg>
  ),
  bst: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9"  cy="4"  r="3"   stroke="#94a3b8" strokeWidth="1.5"/>
      <circle cx="4"  cy="13" r="2.5" stroke="#94a3b8" strokeWidth="1.5"/>
      <circle cx="14" cy="13" r="2.5" stroke="#94a3b8" strokeWidth="1.5"/>
      <line x1="6.9"  y1="6.3"  x2="5.4"  y2="10.4" stroke="#94a3b8" strokeWidth="1.3"/>
      <line x1="11.1" y1="6.3"  x2="12.6" y2="10.4" stroke="#94a3b8" strokeWidth="1.3"/>
    </svg>
  ),
};

export default function DSHomeScreen({ onSelect, onBack }) {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <button
            onClick={onBack}
            className="text-slate-500 hover:text-slate-300 text-sm transition-colors mb-4 block mx-auto"
          >
            ← Back
          </button>
          <img
            src="/algo_logo.png"
            alt="AlgoPlay"
            className="mx-auto mb-3 select-none"
            style={{ width: '170px', height: 'auto', display: 'block' }}
          />
          <p className="text-slate-400 text-base">Data Structures</p>
        </div>

        <div className="flex flex-col gap-2.5">
          {DS_CARDS.map((card) => (
            <button
              key={card.id}
              onClick={() => onSelect(card.id)}
              className="w-full text-left px-4 py-3.5 rounded-xl border border-slate-700 bg-slate-800 hover:border-slate-500 hover:bg-slate-750 cursor-pointer active:scale-[0.99] transition-all duration-150"
            >
              <div className="flex items-center gap-3.5">
                <div className="shrink-0 w-9 h-9 rounded-lg bg-slate-700/60 flex items-center justify-center">
                  {DS_ICONS[card.id]}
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
          +10 per correct operation &nbsp;·&nbsp; +50 on completion
        </p>
      </div>
    </div>
  );
}
