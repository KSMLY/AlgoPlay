const LEGEND = {
  bubble: [
    { color: '#888780', label: 'unsorted' },
    { color: '#1D9E75', label: 'selected / neighbor' },
    { color: '#639922', label: 'sorted' },
  ],
  selection: [
    { color: '#888780', label: 'unsorted' },
    { color: '#185FA5', label: 'target slot' },
    { color: '#BA7517', label: 'current candidate' },
    { color: '#1D9E75', label: 'minimum found' },
    { color: '#639922', label: 'sorted' },
  ],
  insertion: [
    { color: '#888780', label: 'unsorted' },
    { color: '#185FA5', label: 'inserting' },
    { color: '#639922', label: 'sorted prefix' },
  ],
  quick: [
    { color: '#3a3a38', label: 'inactive' },
    { color: '#888780', label: 'unseen' },
    { color: '#185FA5', label: 'current (click to move left)' },
    { color: '#BA7517', label: 'pivot (click to skip)' },
    { color: '#1D9E75', label: '≤ pivot' },
    { color: '#5a5050', label: '> pivot (stays right)' },
    { color: '#639922', label: 'final position' },
  ],
  counting: [
    { color: '#888780', label: 'unplaced' },
    { color: '#185FA5', label: 'selected' },
    { color: '#252525', label: 'in bucket' },
    { color: '#4a7a30', label: 'bucket (filled)' },
    { color: '#639922', label: 'sorted output' },
  ],
  merge: [
    { color: '#2e2e2c', label: 'inactive' },
    { color: '#1B4472', label: 'left half' },
    { color: '#1A5940', label: 'right half' },
    { color: '#185FA5', label: 'left candidate' },
    { color: '#1D9E75', label: 'right candidate' },
    { color: '#4a7a30', label: 'merged segment' },
    { color: '#639922', label: 'sorted' },
  ],
};

export default function Legend({ algo }) {
  const items = LEGEND[algo] ?? LEGEND.bubble;
  return (
    <div className="flex gap-x-3 gap-y-1.5 flex-wrap justify-center text-xs text-slate-400">
      {items.map(({ color, label }) => (
        <div key={label} className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: color }} />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
