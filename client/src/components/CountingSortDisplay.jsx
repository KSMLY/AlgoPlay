import { N, COUNTING_MAX } from '../store/initialState';

const BAR_H = (val) => Math.round((val / COUNTING_MAX) * 90);

export default function CountingSortDisplay({ state, onBarClick, onBucketClick }) {
  const { arr, csPhase, csSelected, csPlaced, csBuckets, csReconNext } = state;

  // Leftmost non-empty bucket (used in reconstruct to highlight which to click)
  const nextBucket = csPhase === 'reconstruct' ? (csBuckets || []).findIndex(c => c > 0) : -1;

  function sourceColor(i) {
    if (csPlaced[i]) return '#252525';
    if (i === csSelected) return '#185FA5';
    return '#888780';
  }

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Top row: source bars (count phase) or output building (reconstruct phase) */}
      <div className="flex items-end w-full justify-center px-1 select-none"
           style={{ height: '110px', gap: '6px' }}>
        {arr.map((val, i) => {
          const isOutput  = csPhase === 'reconstruct' && i < csReconNext;
          const isPending = csPhase === 'reconstruct' && i >= csReconNext;
          const color     = isOutput ? '#639922' : sourceColor(i);
          const h         = isPending ? 4 : BAR_H(val);
          const clickable = csPhase === 'count' && !csPlaced[i];
          return (
            <div key={i}
                 onClick={() => clickable && onBarClick(i)}
                 className={`flex flex-col items-center transition-transform duration-100 ${clickable ? 'cursor-pointer hover:-translate-y-1' : 'cursor-default'}`}
                 style={{ flex: 1, maxWidth: '60px', gap: '4px' }}>
              <div className="w-full rounded-t-sm transition-all duration-200"
                   style={{ height: `${h}px`, background: color }} />
              <span className="text-xs font-medium"
                    style={{ color: isPending ? 'transparent' : csPlaced[i] && csPhase === 'count' ? '#2a2a2a' : '#94a3b8' }}>
                {isPending ? '' : val}
              </span>
            </div>
          );
        })}
      </div>

      {/* Count array: 5 buckets shown as stacked-block columns */}
      <div className="border border-slate-700 rounded-xl p-3 bg-slate-900/40 select-none">
        <p className="text-xs text-slate-500 text-center mb-3">
          {csPhase === 'count'
            ? 'Select a bar above, then click its matching bucket to count it'
            : 'Drain each bucket left→right — click the highlighted bucket'}
        </p>
        <div className="flex justify-center gap-3">
          {Array.from({ length: COUNTING_MAX }, (_, b) => {
            const count    = (csBuckets || [])[b] || 0;
            const isNext   = csPhase === 'reconstruct' && b === nextBucket;
            const isDrained = csPhase === 'reconstruct' && count === 0;
            const clickable = csPhase === 'count' || isNext;
            const borderColor = isNext ? '#1D9E75' : count > 0 ? '#4a7a30' : '#374151';
            const bg          = isNext ? '#0c2418' : isDrained ? '#0e0e0e' : '#1a2530';
            const blockColor  = isNext ? '#1D9E75' : '#4a7a30';

            return (
              <div key={b}
                   onClick={() => clickable && onBucketClick(b)}
                   className={`flex flex-col items-center rounded-lg border transition-all duration-150 ${clickable ? 'cursor-pointer hover:brightness-125' : 'cursor-default'}`}
                   style={{ width: '48px', minHeight: '90px', padding: '5px 4px 4px', borderColor, background: bg }}>
                {/* Stacked blocks — one per counted item */}
                <div className="flex-1 flex flex-col-reverse items-center justify-start gap-0.5 w-full overflow-hidden">
                  {Array.from({ length: count }, (_, k) => (
                    <div key={k} className="w-full rounded-sm transition-all duration-200"
                         style={{ height: '10px', background: blockColor }} />
                  ))}
                </div>
                {/* Count badge */}
                {count > 0 && (
                  <span className="text-xs font-bold mt-0.5"
                        style={{ color: isNext ? '#1D9E75' : '#639922' }}>
                    ×{count}
                  </span>
                )}
                {/* Bucket value label */}
                <span className="text-sm font-bold text-center w-full mt-1"
                      style={{ color: isNext ? '#1D9E75' : count > 0 ? '#4a7a30' : '#374151' }}>
                  {b + 1}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
