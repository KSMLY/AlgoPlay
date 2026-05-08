import GraphSVG from './GraphSVG';

export default function BFSDisplay({ state, onNodeClick }) {
  const { bfsNodes, bfsEdges, bfsPositions, bfsVisited, bfsQueue, bfsSource } = state;

  const frontId   = bfsQueue.length > 0 ? bfsQueue[0] : null;
  const restQueue = bfsQueue.slice(1);

  return (
    <div className="w-full flex flex-col gap-3 select-none">

      {/* Graph */}
      <div className="flex justify-center">
        <GraphSVG
          nodes={bfsNodes}
          edges={bfsEdges}
          positions={bfsPositions}
          directed={false}
          visitedIds={bfsVisited}
          queuedIds={restQueue}
          activeNodeId={frontId}
          sourceId={bfsSource}
          onNodeClick={onNodeClick}
        />
      </div>

      {/* Queue */}
      <div className="bg-slate-900/60 border border-slate-700 rounded-xl p-3">
        <div className="text-xs text-slate-500 text-center mb-2">Queue — front → back</div>
        <div className="flex items-center justify-center gap-1.5 flex-wrap min-h-[2rem]">
          {bfsQueue.length === 0 ? (
            <span className="text-slate-600 text-sm font-mono">empty</span>
          ) : (
            bfsQueue.map((id, idx) => (
              <div key={id} className="flex items-center gap-1">
                <span
                  className="px-2.5 py-1 rounded-lg border font-mono font-bold text-sm"
                  style={
                    idx === 0
                      ? { borderColor: '#3b82f6', background: 'rgba(30,58,138,0.35)', color: '#93c5fd' }
                      : { borderColor: '#1e3a8a', background: 'rgba(15,23,42,0.6)',   color: '#475569' }
                  }
                >
                  {bfsNodes[id].label}
                </span>
                {idx < bfsQueue.length - 1 && (
                  <span className="text-slate-700 text-xs font-mono">›</span>
                )}
              </div>
            ))
          )}
        </div>
        {frontId !== null && (
          <p className="text-xs text-slate-600 text-center mt-1.5">
            click <span style={{ color: '#93c5fd' }}>{bfsNodes[frontId].label}</span> on the graph
          </p>
        )}
      </div>

      {/* Visited */}
      {bfsVisited.length > 0 && (
        <div className="flex items-center gap-2 justify-center flex-wrap">
          <span className="text-xs text-slate-600">visited:</span>
          {bfsVisited.map((id, idx) => (
            <div key={id} className="flex items-center gap-1">
              <span className="px-2 py-0.5 rounded border font-mono text-xs font-bold"
                style={{ borderColor: '#166534', background: 'rgba(20,83,45,0.3)', color: '#86efac' }}>
                {bfsNodes[id].label}
              </span>
              {idx < bfsVisited.length - 1 && (
                <span className="text-slate-700 text-xs">→</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
