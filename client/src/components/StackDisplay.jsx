export default function StackDisplay({ state, onPush, onPop }) {
  const { stInput, stStack, stOutput, stTarget } = state;

  return (
    <div className="w-full flex flex-col gap-3 select-none">
      {/* Input tray */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-500 w-14 shrink-0">Input:</span>
        <div className="flex gap-1.5 flex-wrap">
          {stInput.map((val, i) => (
            <div key={i}
                 className="w-8 h-8 flex items-center justify-center rounded-md text-sm font-bold"
                 style={{
                   background: i === 0 ? '#1e3a52' : '#141920',
                   color:      i === 0 ? '#93c5fd' : '#374151',
                   border:     `1px solid ${i === 0 ? '#2563eb55' : '#1e2020'}`,
                 }}>
              {val}
            </div>
          ))}
          {stInput.length === 0 && (
            <span className="text-xs text-slate-700 italic self-center">empty</span>
          )}
        </div>
      </div>

      {/* Stack visualization — items stack upward, top shown at top */}
      <div className="flex flex-col rounded-xl border border-slate-700 overflow-hidden"
           style={{ background: '#0f1419', minHeight: '130px' }}>
        <div className="text-xs text-slate-700 text-center py-1.5 border-b border-slate-800 font-mono">
          STACK
        </div>
        {stStack.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-xs text-slate-700 italic">
            empty
          </div>
        ) : (
          <div className="flex flex-col-reverse">
            {stStack.map((val, i) => {
              const isTop = i === stStack.length - 1;
              return (
                <div key={i}
                     className="flex items-center justify-between px-4 py-2"
                     style={{
                       borderTop:  '1px solid #1e2a3a',
                       background: isTop ? '#152030' : 'transparent',
                     }}>
                  <span className="font-mono text-sm font-bold"
                        style={{ color: isTop ? '#93c5fd' : '#475569' }}>
                    {val}
                  </span>
                  {isTop && <span className="text-xs text-slate-600">top ↑</span>}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Target sequence with output progress */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-500 w-14 shrink-0">Target:</span>
        <div className="flex gap-1.5">
          {stTarget.map((val, i) => {
            const produced = i < stOutput.length;
            const isNext   = i === stOutput.length;
            return (
              <div key={i}
                   className="w-8 h-8 flex items-center justify-center rounded-md text-sm font-bold transition-all duration-200"
                   style={{
                     background: produced ? '#1a3010' : isNext ? '#152030' : '#111',
                     color:      produced ? '#86efac' : isNext ? '#93c5fd' : '#374151',
                     border:     `1px solid ${produced ? '#4a7a30' : isNext ? '#2563eb44' : '#1a1a1a'}`,
                   }}>
                {val}
              </div>
            );
          })}
        </div>
      </div>

      {/* Push / Pop buttons */}
      <div className="flex gap-3 justify-center mt-1">
        <button
          onClick={onPush}
          disabled={stInput.length === 0}
          className="px-5 py-2 rounded-lg text-sm font-medium transition-colors duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
          style={{ background: '#1e3a52', color: '#93c5fd', border: '1px solid #2563eb44' }}
        >
          Push
        </button>
        <button
          onClick={onPop}
          disabled={stStack.length === 0}
          className="px-5 py-2 rounded-lg text-sm font-medium transition-colors duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
          style={{ background: '#2a1040', color: '#c084fc', border: '1px solid #7c3aed44' }}
        >
          Pop
        </button>
      </div>
    </div>
  );
}
