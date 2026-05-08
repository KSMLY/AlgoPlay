export default function QueueDisplay({ state, onEnqueue, onDequeue }) {
  const { qInput, qQueue, qOutput, qTarget } = state;

  return (
    <div className="w-full flex flex-col gap-3 select-none">
      {/* Input tray */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-500 w-14 shrink-0">Input:</span>
        <div className="flex gap-1.5 flex-wrap">
          {qInput.map((val, i) => (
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
          {qInput.length === 0 && (
            <span className="text-xs text-slate-700 italic self-center">empty</span>
          )}
        </div>
      </div>

      {/* Queue visualization — FRONT on left, BACK on right */}
      <div className="flex flex-col rounded-xl border border-slate-700 overflow-hidden"
           style={{ background: '#0f1419' }}>
        <div className="text-xs text-slate-700 text-center py-1.5 border-b border-slate-800 font-mono">
          QUEUE — dequeue from FRONT (left) · enqueue to BACK (right)
        </div>
        <div className="flex items-center px-3 py-3 gap-1.5 overflow-x-auto"
             style={{ minHeight: '60px' }}>
          {qQueue.length === 0 ? (
            <span className="text-xs text-slate-700 italic mx-auto">empty</span>
          ) : (
            <>
              <span className="text-xs text-slate-600 shrink-0 mr-1">front →</span>
              {qQueue.map((val, i) => (
                <div key={i}
                     className="w-9 h-9 flex items-center justify-center rounded-md text-sm font-bold shrink-0"
                     style={{
                       background: i === 0 ? '#1a3010' : '#141920',
                       color:      i === 0 ? '#86efac' : '#475569',
                       border:     `1px solid ${i === 0 ? '#4a7a3055' : '#1e2020'}`,
                     }}>
                  {val}
                </div>
              ))}
              <span className="text-xs text-slate-600 shrink-0 ml-1">← back</span>
            </>
          )}
        </div>
      </div>

      {/* Target sequence with output progress */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-500 w-14 shrink-0">Target:</span>
        <div className="flex gap-1.5">
          {qTarget.map((val, i) => {
            const produced = i < qOutput.length;
            const isNext   = i === qOutput.length;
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

      {/* Enqueue / Dequeue buttons */}
      <div className="flex gap-3 justify-center mt-1">
        <button
          onClick={onEnqueue}
          disabled={qInput.length === 0}
          className="px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
          style={{ background: '#1e3a52', color: '#93c5fd', border: '1px solid #2563eb44' }}
        >
          Enqueue
        </button>
        <button
          onClick={onDequeue}
          disabled={qQueue.length === 0}
          className="px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 disabled:opacity-30 disabled:cursor-not-allowed"
          style={{ background: '#1a3010', color: '#86efac', border: '1px solid #4a7a3044' }}
        >
          Dequeue
        </button>
      </div>
    </div>
  );
}
