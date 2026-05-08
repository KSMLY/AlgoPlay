// Values are 2-digit (10–99). Two LSD passes: ones digit (pass 0), tens digit (pass 1).
// Select a bar, then click the correct digit bucket (0–9).
// After all placed, buckets auto-read back → next pass or sorted.

const MAX_VAL = 99;
const BAR_H   = (v) => Math.round((v / MAX_VAL) * 90);

function digit(val, pass) {
  return pass === 0 ? val % 10 : Math.floor(val / 10) % 10;
}

function ValLabel({ val, pass, muted }) {
  const tens = Math.floor(val / 10);
  const ones = val % 10;
  if (muted) return <span style={{ fontSize: '10px', color: '#2a2a2a' }}>{val}</span>;
  return (
    <span style={{ fontSize: '10px', lineHeight: 1 }}>
      <span style={{ color: pass === 1 ? '#86efac' : '#475569', fontWeight: pass === 1 ? 700 : 400 }}>{tens}</span>
      <span style={{ color: pass === 0 ? '#86efac' : '#475569', fontWeight: pass === 0 ? 700 : 400 }}>{ones}</span>
    </span>
  );
}

// Inline bucket value: smaller, for inside the bucket stack
function BucketValChip({ val, pass }) {
  const tens = Math.floor(val / 10);
  const ones = val % 10;
  return (
    <div className="w-full flex items-center justify-center rounded-sm"
         style={{ height: '15px', background: '#182818', marginBottom: '1px' }}>
      <span style={{ fontSize: '9px', lineHeight: 1, letterSpacing: '0.5px' }}>
        <span style={{ color: pass === 1 ? '#86efac' : '#4b5563', fontWeight: pass === 1 ? 700 : 400 }}>{tens}</span>
        <span style={{ color: pass === 0 ? '#86efac' : '#4b5563', fontWeight: pass === 0 ? 700 : 400 }}>{ones}</span>
      </span>
    </div>
  );
}

export default function RadixSortDisplay({ state, onBarClick, onBucketClick }) {
  const { arr, rsPass, rsSelected, rsPlaced, rsBuckets } = state;

  function sourceColor(i) {
    if (rsPlaced[i]) return '#252525';
    if (i === rsSelected) return '#185FA5';
    return '#888780';
  }

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Pass indicator */}
      <div className="flex items-center justify-center gap-3 select-none">
        {['Pass 1 — ones digit', 'Pass 2 — tens digit'].map((label, p) => (
          <span key={p}
                className="text-xs px-2.5 py-1 rounded-md border"
                style={{
                  borderColor: p === rsPass ? '#185FA5' : '#374151',
                  color:       p === rsPass ? '#93c5fd' : '#475569',
                  background:  p === rsPass ? '#0f1f3a' : 'transparent',
                }}>
            {label}
          </span>
        ))}
      </div>

      {/* Source bars — digit of current pass is shown bold/bright */}
      <div className="flex items-end w-full justify-center px-1 select-none"
           style={{ height: '110px', gap: '6px' }}>
        {arr.map((val, i) => {
          const clickable = !rsPlaced[i];
          const color     = sourceColor(i);
          const h         = BAR_H(val);
          return (
            <div key={i}
                 onClick={() => clickable && onBarClick(i)}
                 className={`flex flex-col items-center transition-transform duration-100 ${clickable ? 'cursor-pointer hover:-translate-y-1' : 'cursor-default'}`}
                 style={{ flex: 1, maxWidth: '60px', gap: '3px' }}>
              <div className="w-full rounded-t-sm transition-all duration-200"
                   style={{ height: `${h}px`, background: color }} />
              <ValLabel val={val} pass={rsPass} muted={rsPlaced[i]} />
            </div>
          );
        })}
      </div>

      {/* 10 digit buckets — shows actual values with relevant digit highlighted */}
      <div className="border border-slate-700 rounded-xl p-3 bg-slate-900/40 select-none">
        <p className="text-xs text-slate-500 text-center mb-2">
          Select a bar above, then click its{' '}
          <strong className="text-slate-400">{rsPass === 0 ? 'ones' : 'tens'}</strong> digit bucket —{' '}
          <span style={{ color: '#86efac' }}>bold digit</span> shows the sort key
        </p>
        <div className="flex justify-center gap-1">
          {Array.from({ length: 10 }, (_, d) => {
            const stack    = rsBuckets[d] ?? [];
            const hasItems = stack.length > 0;
            const clickable = rsSelected !== -1;
            return (
              <div key={d}
                   onClick={() => clickable && onBucketClick(d)}
                   className={`flex flex-col rounded-lg border transition-all duration-150 ${clickable ? 'cursor-pointer hover:brightness-125' : 'cursor-default'}`}
                   style={{
                     width: '36px',
                     minHeight: '80px',
                     padding: '3px',
                     borderColor: hasItems ? '#4a7a30' : '#374151',
                     background:  hasItems ? '#101e10' : '#191919',
                   }}>
                {/* Stacked value chips */}
                <div className="flex-1 flex flex-col-reverse justify-start overflow-hidden pt-1">
                  {stack.map((val, k) => (
                    <BucketValChip key={k} val={val} pass={rsPass} />
                  ))}
                </div>
                {/* Count badge if multiple */}
                {stack.length > 1 && (
                  <span className="text-center font-bold" style={{ fontSize: '9px', color: '#639922' }}>
                    ×{stack.length}
                  </span>
                )}
                {/* Digit label */}
                <span className="text-xs font-bold text-center w-full mt-auto pt-1"
                      style={{ color: hasItems ? '#639922' : '#374151' }}>
                  {d}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
