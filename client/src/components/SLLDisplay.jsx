import React from 'react';

export default function SLLDisplay({ state, onSLLClick, onSLLNext, onSLLInsert, onSLLReset }) {
  const { sllList, sllOps, sllOpIdx, sllTraverseStep = 0 } = state;
  const op = sllOps?.[sllOpIdx];
  if (!op) return null;

  const progressDots = (
    <div className="flex items-center justify-center gap-2">
      <span className="text-xs text-slate-500 mr-1">
        {sllOpIdx < sllOps.length ? `Op ${sllOpIdx + 1} / ${sllOps.length}` : 'Done!'}
      </span>
      {sllOps.map((_, i) => (
        <div key={i}
             className="w-2 h-2 rounded-full transition-colors duration-200"
             style={{ background: i < sllOpIdx ? '#22c55e' : i === sllOpIdx ? '#3b82f6' : '#374151' }} />
      ))}
    </div>
  );

  // ── insert-at: traversal + button mechanic ──────────────────────────────
  if (op.type === 'insert-at') {
    const canNext = sllTraverseStep < sllList.length;

    return (
      <div className="w-full flex flex-col gap-4 select-none">
        {progressDots}

        {/* Question */}
        <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-4 flex flex-col gap-2.5">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className="text-slate-400 text-sm">Insert</span>
            <span
              className="px-2.5 py-1 rounded-lg border-2 font-mono font-bold text-base"
              style={{ borderColor: '#3b82f6', background: 'rgba(30,58,138,0.3)', color: '#93c5fd' }}
            >
              {op.val}
            </span>
            <span className="text-slate-400 text-sm">at position</span>
            <span
              className="px-2.5 py-1 rounded-lg border-2 font-mono font-bold text-base"
              style={{ borderColor: '#3b82f6', background: 'rgba(30,58,138,0.3)', color: '#93c5fd' }}
            >
              {op.pos}
            </span>
          </div>
          <p className="text-xs text-center text-slate-500">
            Traverse to position {op.pos} using Next →, then Insert Here
          </p>
        </div>

        {/* List with traversal cursor */}
        <div className="flex items-center flex-wrap justify-center" style={{ gap: '4px', minHeight: '52px' }}>

          {/* HEAD — highlighted when step=0 */}
          <span
            className="px-2.5 py-1.5 rounded-lg border text-xs font-bold font-mono self-end"
            style={
              sllTraverseStep === 0
                ? { borderColor: '#3b82f6', background: 'rgba(30,58,138,0.3)', color: '#93c5fd' }
                : { borderColor: '#334155', background: 'rgba(15,23,42,0.6)', color: '#475569' }
            }
          >
            HEAD
          </span>

          {/* Insertion slot after HEAD when step=0 */}
          {sllTraverseStep === 0 && (
            <div className="flex items-center self-end" style={{ gap: '4px' }}>
              <span className="text-slate-700 font-mono text-base select-none">→</span>
              <span
                className="flex flex-col items-center px-3 py-1.5 rounded-lg font-mono text-sm font-bold self-end"
                style={{ border: '2px dashed #1d4ed8', background: 'rgba(29,78,216,0.08)', color: '#60a5fa' }}
              >
                <span style={{ fontSize: '9px', color: '#3b82f6', lineHeight: 1, marginBottom: 1 }}>new</span>
                <span>{op.val}</span>
              </span>
            </div>
          )}

          {/* Nodes */}
          {sllList.map((val, i) => {
            const isActive = i + 1 === sllTraverseStep;
            return (
              <React.Fragment key={i}>
                <div className="flex items-center self-end" style={{ gap: '4px' }}>
                  <span className="text-slate-700 font-mono text-base select-none">→</span>
                  <span
                    className="flex flex-col items-center px-3 py-1.5 rounded-lg border font-mono text-sm font-bold"
                    style={{
                      borderColor: isActive ? '#3b82f6' : '#334155',
                      background:  isActive ? 'rgba(30,58,138,0.25)' : '#0f172a',
                      color:       isActive ? '#93c5fd' : '#94a3b8',
                    }}
                  >
                    <span style={{ fontSize: '9px', color: isActive ? '#60a5fa' : '#4b5563', lineHeight: 1, marginBottom: 1 }}>{i + 1}</span>
                    <span>{val}</span>
                  </span>
                </div>

                {/* Insertion slot after this node — own sibling div for correct self-end alignment */}
                {sllTraverseStep === i + 1 && (
                  <div className="flex items-center self-end" style={{ gap: '4px' }}>
                    <span className="text-slate-700 font-mono text-base select-none">→</span>
                    <span
                      className="flex flex-col items-center px-3 py-1.5 rounded-lg font-mono text-sm font-bold"
                      style={{ border: '2px dashed #1d4ed8', background: 'rgba(29,78,216,0.08)', color: '#60a5fa' }}
                    >
                      <span style={{ fontSize: '9px', color: '#3b82f6', lineHeight: 1, marginBottom: 1 }}>new</span>
                      <span>{op.val}</span>
                    </span>
                  </div>
                )}
              </React.Fragment>
            );
          })}

          {/* NULL */}
          <div className="flex items-center self-end" style={{ gap: '4px' }}>
            <span className="text-slate-700 font-mono text-base select-none">→</span>
            <span
              className="px-2.5 py-1.5 rounded-lg border font-mono text-xs"
              style={{ borderColor: '#1e293b', background: '#080d14', color: '#475569' }}
            >
              NULL
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex gap-2 justify-center flex-wrap">
          <button
            onClick={onSLLReset}
            className="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 text-slate-400 text-sm hover:border-slate-500 transition-colors"
          >
            ↺ Reset
          </button>
          <button
            onClick={onSLLNext}
            disabled={!canNext}
            className="px-4 py-1.5 rounded-lg border text-sm font-mono transition-colors"
            style={
              canNext
                ? { borderColor: '#3b82f6', background: 'rgba(30,58,138,0.2)', color: '#93c5fd', cursor: 'pointer' }
                : { borderColor: '#1e293b', background: '#0f172a', color: '#374151', cursor: 'not-allowed' }
            }
          >
            Next →
          </button>
          <button
            onClick={onSLLInsert}
            className="px-4 py-1.5 rounded-lg border border-emerald-700 bg-emerald-900/20 text-emerald-400 text-sm font-mono hover:border-emerald-500 transition-colors"
          >
            Insert Here ✓
          </button>
        </div>
      </div>
    );
  }

  // ── click-based ops (traverse, insert-head, insert-after, delete-head, delete) ──
  const isInsert   = op.type === 'insert-head' || op.type === 'insert-after';
  const deletedVal = op.type === 'delete-head' ? sllList[0]
                   : op.type === 'delete'      ? op.val
                   : null;
  const predVal    = op.type === 'delete'
                   ? (sllList.indexOf(op.val) > 0 ? sllList[sllList.indexOf(op.val) - 1] : null)
                   : null;

  let sourceLabel = null;
  if (isInsert)                                      sourceLabel = `NEW: ${op.val}`;
  else if (op.type === 'delete-head')                sourceLabel = 'HEAD';
  else if (op.type === 'delete' && predVal !== null) sourceLabel = String(predVal);

  let questionDesc = '';
  if (op.type === 'insert-head')  questionDesc = `Insert ${op.val} as new head — where does it point?`;
  if (op.type === 'insert-after') questionDesc = `Insert ${op.val} after node ${op.afterVal} — where does it point?`;
  if (op.type === 'delete-head')  questionDesc = `Remove head (${sllList[0]}) — HEAD now skips to?`;
  if (op.type === 'delete')       questionDesc = `Remove node ${op.val} — node ${predVal} must now skip to?`;
  if (op.type === 'traverse')     questionDesc = `Count from HEAD — click the node at position ${op.pos}`;

  return (
    <div className="w-full flex flex-col gap-4 select-none">

      {progressDots}

      {/* Question panel */}
      <div className="bg-slate-900/70 border border-slate-700 rounded-xl p-4 flex flex-col gap-2.5">
        {op.type !== 'traverse' ? (
          <>
            <div className="flex items-center justify-center gap-3">
              <span
                className="px-3 py-1.5 rounded-lg border-2 font-mono font-bold text-sm"
                style={{ borderColor: '#3b82f6', background: 'rgba(30,58,138,0.3)', color: '#93c5fd' }}
              >
                {sourceLabel}
              </span>
              <svg width="30" height="14" viewBox="0 0 30 14" fill="none" style={{ flexShrink: 0 }}>
                <line x1="0" y1="7" x2="24" y2="7" stroke="#64748b" strokeWidth="1.5"/>
                <path d="M18 2 L25 7 L18 12" stroke="#64748b" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span
                className="px-3 py-1.5 rounded-lg font-mono font-bold text-sm"
                style={{ border: '2px dashed #334155', background: '#0f172a', color: '#4b5563' }}
              >
                ?
              </span>
            </div>
            <p className="text-xs text-center text-slate-500">{questionDesc}</p>
          </>
        ) : (
          <>
            <div className="flex items-center justify-center gap-2.5">
              <span className="text-slate-400 text-sm">Position</span>
              <span
                className="px-2.5 py-1 rounded-lg border-2 font-mono font-bold text-base"
                style={{ borderColor: '#3b82f6', background: 'rgba(30,58,138,0.3)', color: '#93c5fd' }}
              >
                {op.pos}
              </span>
              <span className="text-slate-600 font-mono">=</span>
              <span
                className="px-2.5 py-1 rounded-lg font-mono font-bold text-base"
                style={{ border: '2px dashed #334155', background: '#0f172a', color: '#4b5563' }}
              >
                ?
              </span>
            </div>
            <p className="text-xs text-center text-slate-500">{questionDesc}</p>
          </>
        )}
      </div>

      {/* Linked list */}
      <div className="flex items-center flex-wrap justify-center" style={{ gap: '4px', minHeight: '52px' }}>

        {/* HEAD */}
        <span
          className={[
            'px-2.5 py-1.5 rounded-lg border text-xs font-bold font-mono self-end',
            op.type === 'delete-head'
              ? 'border-blue-600 bg-blue-900/30 text-blue-300'
              : 'border-slate-700 bg-slate-900/60 text-slate-500',
          ].join(' ')}
        >
          HEAD
        </span>

        {sllList.map((val, i) => {
          const isDeleted = deletedVal === val;
          const isPred    = predVal === val;

          let borderColor = '#334155';
          let bgColor     = '#0f172a';
          let textColor   = '#94a3b8';
          let numColor    = '#4b5563';
          if (isPred)    { borderColor = '#3b82f6'; bgColor = 'rgba(30,58,138,0.25)'; textColor = '#93c5fd'; numColor = '#60a5fa'; }
          if (isDeleted) { borderColor = '#7f1d1d'; bgColor = 'rgba(127,29,29,0.15)'; textColor = '#6b7280'; numColor = '#4b5563'; }

          return (
            <div key={i} className="flex items-center self-end" style={{ gap: '4px' }}>
              <span className="text-slate-700 font-mono text-base select-none">→</span>
              {isDeleted ? (
                <span
                  className="flex flex-col items-center px-3 py-1.5 rounded-lg border font-mono text-sm font-bold"
                  style={{ borderColor, background: bgColor, color: textColor, opacity: 0.55 }}
                >
                  <span style={{ fontSize: '9px', color: numColor, lineHeight: '1', marginBottom: '1px' }}>{i + 1}</span>
                  <span>{val}<span style={{ fontSize: '10px', color: '#ef4444', marginLeft: '3px' }}>✕</span></span>
                </span>
              ) : (
                <button
                  onClick={() => onSLLClick(val)}
                  className="flex flex-col items-center px-3 py-1.5 rounded-lg border font-mono text-sm font-bold cursor-pointer hover:-translate-y-0.5 active:scale-95 transition-all duration-100"
                  style={{ borderColor, background: bgColor, color: textColor }}
                >
                  <span style={{ fontSize: '9px', color: numColor, lineHeight: '1', marginBottom: '1px' }}>{i + 1}</span>
                  <span>{val}</span>
                </button>
              )}
            </div>
          );
        })}

        {/* NULL */}
        <div className="flex items-center self-end" style={{ gap: '4px' }}>
          <span className="text-slate-700 font-mono text-base select-none">→</span>
          <button
            onClick={() => onSLLClick('null')}
            className="px-2.5 py-1.5 rounded-lg border font-mono text-xs cursor-pointer transition-all duration-100 active:scale-95"
            style={{ borderColor: '#1e293b', background: '#080d14', color: '#475569' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#334155'; e.currentTarget.style.color = '#94a3b8'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#1e293b'; e.currentTarget.style.color = '#475569'; }}
          >
            NULL
          </button>
        </div>

      </div>
    </div>
  );
}
