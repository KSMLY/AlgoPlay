function computePositions(nodes, idx, depth, xMin, xMax, out) {
  if (idx === null || idx === undefined || !nodes[idx]) return;
  out[idx] = { x: (xMin + xMax) / 2, y: depth * 58 + 30 };
  computePositions(nodes, nodes[idx].left,  depth + 1, xMin,            (xMin + xMax) / 2, out);
  computePositions(nodes, nodes[idx].right, depth + 1, (xMin + xMax) / 2, xMax,            out);
}

export default function BSTDisplay({ state, onLeft, onRight }) {
  const { bstNodes, bstToInsert, bstInsertIdx, bstCurrentNode } = state;

  const isDone      = bstInsertIdx >= bstToInsert.length;
  const insertVal   = isDone ? null : bstToInsert[bstInsertIdx];
  const currentNode = bstNodes[bstCurrentNode];

  const positions = {};
  if (bstNodes.length > 0) computePositions(bstNodes, 0, 0, 10, 270, positions);

  const maxY      = Object.values(positions).reduce((m, p) => Math.max(m, p.y), 50);
  const svgHeight = maxY + 40;

  return (
    <div className="w-full flex flex-col gap-3 items-center select-none">

      {/* Insert queue */}
      <div className="flex items-center gap-1.5 flex-wrap justify-center">
        <span className="text-xs text-slate-500 mr-0.5">Queue:</span>
        {bstToInsert.map((v, i) => (
          <span key={i} className={[
            'px-2 py-0.5 rounded text-xs font-mono font-bold border',
            i === bstInsertIdx
              ? 'bg-blue-900/60 text-blue-200 border-blue-600'
              : i < bstInsertIdx
              ? 'bg-transparent text-slate-600 border-slate-800 line-through'
              : 'bg-slate-800/60 text-slate-400 border-slate-700',
          ].join(' ')}>{v}</span>
        ))}
        {isDone && <span className="text-emerald-400 text-xs font-semibold ml-1">All inserted!</span>}
      </div>

      {/* Tree SVG */}
      <svg viewBox={`0 0 280 ${svgHeight}`} width="100%" style={{ maxHeight: '210px' }}>
        {/* Edges */}
        {bstNodes.map((node, i) => {
          const pos = positions[i];
          if (!pos) return null;
          const R = 17;
          return (
            <g key={`e${i}`}>
              {node.left !== null && positions[node.left] && (() => {
                const cp = positions[node.left];
                const dx = cp.x - pos.x, dy = cp.y - pos.y, len = Math.hypot(dx, dy);
                return <line x1={pos.x + dx / len * R} y1={pos.y + dy / len * R}
                             x2={cp.x - dx / len * R} y2={cp.y - dy / len * R}
                             stroke="#374151" strokeWidth="1.5" />;
              })()}
              {node.right !== null && positions[node.right] && (() => {
                const cp = positions[node.right];
                const dx = cp.x - pos.x, dy = cp.y - pos.y, len = Math.hypot(dx, dy);
                return <line x1={pos.x + dx / len * R} y1={pos.y + dy / len * R}
                             x2={cp.x - dx / len * R} y2={cp.y - dy / len * R}
                             stroke="#374151" strokeWidth="1.5" />;
              })()}
            </g>
          );
        })}

        {/* Empty-slot dashes for current comparison node */}
        {!isDone && currentNode && (() => {
          const pos = positions[bstCurrentNode];
          if (!pos) return null;
          const slotY = pos.y + 58;
          const half  = Math.min(65, (280 - pos.x) * 0.4 + 5); // adaptive spread
          const slots = [];
          if (currentNode.left === null) {
            const sx = pos.x - half;
            slots.push(
              <g key="sl">
                <line x1={pos.x} y1={pos.y + 17} x2={sx} y2={slotY - 17}
                      stroke="#1d4ed8" strokeWidth="1" strokeDasharray="4 3" opacity="0.6" />
                <circle cx={sx} cy={slotY} r={15} fill="none" stroke="#1d4ed8"
                        strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5" />
                <text x={sx} y={slotY + 4} textAnchor="middle" fill="#3b82f6"
                      fontSize="11" opacity="0.7">?</text>
              </g>
            );
          }
          if (currentNode.right === null) {
            const sx = pos.x + half;
            slots.push(
              <g key="sr">
                <line x1={pos.x} y1={pos.y + 17} x2={sx} y2={slotY - 17}
                      stroke="#1d4ed8" strokeWidth="1" strokeDasharray="4 3" opacity="0.6" />
                <circle cx={sx} cy={slotY} r={15} fill="none" stroke="#1d4ed8"
                        strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5" />
                <text x={sx} y={slotY + 4} textAnchor="middle" fill="#3b82f6"
                      fontSize="11" opacity="0.7">?</text>
              </g>
            );
          }
          return slots;
        })()}

        {/* Nodes */}
        {bstNodes.map((node, i) => {
          const pos = positions[i];
          if (!pos) return null;
          const isCurrent = i === bstCurrentNode && !isDone;
          return (
            <g key={`n${i}`}>
              <circle cx={pos.x} cy={pos.y} r={17}
                      fill={isCurrent ? '#1e3a5f' : '#1e293b'}
                      stroke={isCurrent ? '#3b82f6' : '#334155'}
                      strokeWidth={isCurrent ? 2 : 1.5} />
              <text x={pos.x} y={pos.y + 5} textAnchor="middle"
                    fill={isCurrent ? '#93c5fd' : '#94a3b8'}
                    fontSize="12" fontFamily="monospace" fontWeight="bold">
                {node.val}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Direction buttons */}
      {!isDone && currentNode && (
        <div className="flex gap-3 items-center mt-1">
          <button
            onClick={onLeft}
            className="px-4 py-2 rounded-lg border border-slate-600 bg-slate-800 hover:border-blue-500 hover:bg-blue-900/30 text-slate-200 text-sm font-mono transition-colors"
          >
            ← Left
            <span className="text-slate-500 text-xs ml-1.5">(if {insertVal} &lt; {currentNode.val})</span>
          </button>
          <button
            onClick={onRight}
            className="px-4 py-2 rounded-lg border border-slate-600 bg-slate-800 hover:border-blue-500 hover:bg-blue-900/30 text-slate-200 text-sm font-mono transition-colors"
          >
            Right →
            <span className="text-slate-500 text-xs ml-1.5">(if {insertVal} &gt; {currentNode.val})</span>
          </button>
        </div>
      )}
    </div>
  );
}
