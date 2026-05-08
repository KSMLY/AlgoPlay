import { QRCodeSVG } from 'qrcode.react';

const isNetworkAccess = window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1';

const MODES = [
  {
    id: 'sorting',
    name: 'Sorting Algorithms',
    sub: 'Bubble · Selection · Insertion · Quick · Merge · Counting',
    accent: '#2563eb',
    glow: 'rgba(37,99,235,0.18)',
    iconBg: 'rgba(37,99,235,0.12)',
    textColor: '#93c5fd',
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <rect x="2"  y="14" width="4.5" height="10" rx="1.5" fill="#60a5fa" />
        <rect x="8.5"  y="9"  width="4.5" height="15" rx="1.5" fill="#60a5fa" />
        <rect x="15" y="5"  width="4.5" height="19" rx="1.5" fill="#60a5fa" />
        <rect x="21.5" y="11" width="2.5" height="13" rx="1.2" fill="#60a5fa" opacity="0.45" />
      </svg>
    ),
  },
  {
    id: 'ds',
    name: 'Data Structures',
    sub: 'Linked List · Stack · BST · BFS',
    accent: '#059669',
    glow: 'rgba(5,150,105,0.18)',
    iconBg: 'rgba(5,150,105,0.12)',
    textColor: '#6ee7b7',
    icon: (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <circle cx="4.5"  cy="13" r="3.8" stroke="#34d399" strokeWidth="1.8" />
        <circle cx="13"   cy="13" r="3.8" stroke="#34d399" strokeWidth="1.8" />
        <circle cx="21.5" cy="13" r="3.8" stroke="#34d399" strokeWidth="1.8" />
        <line x1="8.3"  y1="13" x2="9.2"  y2="13" stroke="#34d399" strokeWidth="1.8" />
        <line x1="16.8" y1="13" x2="17.7" y2="13" stroke="#34d399" strokeWidth="1.8" />
        <polyline points="15.5,10.5 17.7,13 15.5,15.5" stroke="#34d399" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function ModeSelect({ onSelect }) {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6"
      style={{
        background: '#080c16',
        backgroundImage: [
          'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.08) 0%, transparent 60%)',
          'radial-gradient(circle, rgba(30,41,59,0.6) 1px, transparent 1px)',
        ].join(', '),
        backgroundSize: 'auto, 24px 24px',
      }}
    >
      <div className="w-full max-w-sm">

        {/* Title */}
        <div className="text-center mb-12">
          <img
            src="/algo_logo.png"
            alt="AlgoPlay"
            className="mx-auto mb-2 select-none"
            style={{ width: '220px', height: 'auto', display: 'block' }}
          />
        </div>

        {/* Mode cards */}
        <div className="flex flex-col gap-3">
          {MODES.map((mode) => (
            <button
              key={mode.id}
              onClick={() => onSelect(mode.id)}
              className="w-full text-left rounded-xl cursor-pointer active:scale-[0.985] transition-all duration-150 group"
              style={{ padding: '18px 20px', background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)' }}
              onMouseEnter={e => {
                e.currentTarget.style.background = `rgba(255,255,255,0.04)`;
                e.currentTarget.style.borderColor = mode.accent;
                e.currentTarget.style.boxShadow = `0 0 24px ${mode.glow}`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.025)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: mode.iconBg }}
                >
                  {mode.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-base mb-0.5" style={{ color: mode.textColor }}>
                    {mode.name}
                  </div>
                  <div className="text-slate-600 text-xs leading-snug">{mode.sub}</div>
                </div>
                <span className="text-slate-600 text-xl leading-none select-none ml-1">›</span>
              </div>
            </button>
          ))}
        </div>

        <p className="text-center text-slate-700 text-xs mt-8">
          +10 per correct operation &nbsp;·&nbsp; +50 on completion
        </p>

        {isNetworkAccess && (
          <div className="flex flex-col items-center gap-2 mt-6">
            <div className="p-2.5 bg-white rounded-xl">
              <QRCodeSVG value={window.location.href} size={110} />
            </div>
            <p className="text-slate-600 text-xs">Scan to open on your device</p>
          </div>
        )}

      </div>
    </div>
  );
}
