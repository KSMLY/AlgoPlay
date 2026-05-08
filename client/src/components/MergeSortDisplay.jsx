import { N } from '../store/initialState';

const C = {
  placed:   '#639922',
  done:     '#4a7a30',
  pending:  '#1a241a',
  inactive: '#2e2e2c',
  normal:   '#888780',
  lPtr:     '#185FA5',
  rPtr:     '#1D9E75',
  lRest:    '#1B4472',
  rRest:    '#1A5940',
  consumed: '#1e1e1e',
};

export default function MergeSortDisplay({ state, onBarClick }) {
  const { arr, mLo, mMid, mHi, mLSnap, mRSnap, mLPtr, mRPtr,
          mMergeIdx, mMerges, mDoneRanges } = state;

  const active      = mMergeIdx >= 0 && mMergeIdx < mMerges.length;
  const allDone     = mMergeIdx >= mMerges.length;
  const written     = active ? mLPtr + mRPtr : 0;
  const lExhausted  = active && mLPtr >= mLSnap.length;
  const rExhausted  = active && mRPtr >= mRSnap.length;
  let wsInstruction = 'Click the smaller candidate — it moves into place above';
  if (lExhausted) wsInstruction = 'Left done — click remaining right elements';
  if (rExhausted) wsInstruction = 'Right done — click remaining left elements';

  function mainColor(i) {
    if (allDone) return C.placed;
    if (!active) return C.normal;
    if (i >= mLo && i < mLo + written) return C.placed;
    if (i >= mLo && i <= mHi) return C.pending;
    for (const { lo, hi } of mDoneRanges) {
      if (i >= lo && i <= hi) return C.done;
    }
    return C.inactive;
  }

  const mainH = (v) => Math.round((v / N) * 100);
  const srcH  = (v) => Math.round((v / N) * 70);

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Output row */}
      <div className="flex items-end w-full justify-center px-1 select-none"
           style={{ height: '120px', gap: '6px' }}>
        {arr.map((val, i) => {
          const color  = mainColor(i);
          const isPending = active && i >= mLo + written && i <= mHi;
          const h      = isPending ? 4 : mainH(val);
          return (
            <div key={i} className="flex flex-col items-center cursor-default"
                 style={{ flex: 1, maxWidth: '60px', gap: '4px' }}>
              <div className="w-full rounded-t-sm transition-all duration-200"
                   style={{ height: `${h}px`, background: color }} />
              <span className="text-xs font-medium"
                    style={{ color: isPending ? '#2a2a2a' : '#94a3b8' }}>
                {isPending ? '' : val}
              </span>
            </div>
          );
        })}
      </div>

      {/* Merge workspace */}
      {active && (
        <div className="border border-slate-700 rounded-xl p-3 bg-slate-900/40 select-none">
          <p className="text-xs text-slate-500 text-center mb-2">{wsInstruction}</p>
          <div className="flex items-end justify-center gap-8">
            {/* Left half */}
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-xs font-medium" style={{ color: lExhausted ? '#4b5563' : '#60a5fa' }}>
                left [{mLo + 1}..{mMid + 1}]{lExhausted ? ' ✓' : ''}
              </span>
              <div className="flex items-end" style={{ height: '80px', gap: '5px' }}>
                {mLSnap.map((val, j) => {
                  const consumed = j < mLPtr;
                  const isPtr    = j === mLPtr && mLPtr < mLSnap.length;
                  const color    = consumed ? C.consumed : isPtr ? C.lPtr : C.lRest;
                  return (
                    <div key={j}
                         onClick={() => isPtr && onBarClick(mLo + mLPtr)}
                         className={`flex flex-col items-center transition-transform duration-100 ${isPtr ? 'cursor-pointer hover:-translate-y-1' : 'cursor-default'}`}
                         style={{ width: '28px', gap: '3px' }}>
                      <div className="w-full rounded-t-sm transition-all duration-200"
                           style={{ height: `${consumed ? 0 : srcH(val)}px`, background: color }} />
                      <span className="text-xs font-medium"
                            style={{ color: consumed ? 'transparent' : '#94a3b8' }}>
                        {consumed ? '' : val}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {!lExhausted && !rExhausted && (
              <span className="text-slate-600 text-sm self-center pb-4">vs</span>
            )}

            {/* Right half */}
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-xs font-medium" style={{ color: rExhausted ? '#4b5563' : '#34d399' }}>
                right [{mMid + 2}..{mHi + 1}]{rExhausted ? ' ✓' : ''}
              </span>
              <div className="flex items-end" style={{ height: '80px', gap: '5px' }}>
                {mRSnap.map((val, j) => {
                  const consumed = j < mRPtr;
                  const isPtr    = j === mRPtr && mRPtr < mRSnap.length;
                  const color    = consumed ? C.consumed : isPtr ? C.rPtr : C.rRest;
                  return (
                    <div key={j}
                         onClick={() => isPtr && onBarClick(mMid + 1 + mRPtr)}
                         className={`flex flex-col items-center transition-transform duration-100 ${isPtr ? 'cursor-pointer hover:-translate-y-1' : 'cursor-default'}`}
                         style={{ width: '28px', gap: '3px' }}>
                      <div className="w-full rounded-t-sm transition-all duration-200"
                           style={{ height: `${consumed ? 0 : srcH(val)}px`, background: color }} />
                      <span className="text-xs font-medium"
                            style={{ color: consumed ? 'transparent' : '#94a3b8' }}>
                        {consumed ? '' : val}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
