import React from 'react';
import { SVG_W, SVG_H, NODE_R } from '../graph/graphUtils';

// Shorten a directed line so it starts/ends at the circle edge, not the center
function shortenedLine(p1, p2, startGap, endGap) {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.sqrt(dx * dx + dy * dy);
  if (len < 1) return null;
  const ux = dx / len, uy = dy / len;
  return {
    x1: p1.x + ux * startGap,
    y1: p1.y + uy * startGap,
    x2: p2.x - ux * endGap,
    y2: p2.y - uy * endGap,
  };
}

// Midpoint offset perpendicular to edge for weight label placement
function edgeLabelPos(p1, p2) {
  const mx = (p1.x + p2.x) / 2;
  const my = (p1.y + p2.y) / 2;
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  return { x: mx + (-dy / len) * 13, y: my + (dx / len) * 13 };
}

export default function GraphSVG({
  nodes,
  edges,
  positions,
  directed = false,
  visitedIds  = [],
  queuedIds   = [],
  activeNodeId = null,
  activeEdge   = null,
  sourceId,
  distanceLabels = null,
  onNodeClick  = null,
}) {
  function nodeStyle(id) {
    if (id === activeNodeId)      return { fill: '#1d4ed8', stroke: '#60a5fa', sw: 2.5 };
    if (visitedIds.includes(id))  return { fill: '#14532d', stroke: '#22c55e', sw: 2 };
    if (queuedIds.includes(id))   return { fill: '#1e3a8a', stroke: '#3b82f6', sw: 2 };
    return { fill: '#0f172a', stroke: '#475569', sw: 1.5 };
  }

  function nodeLabelColor(id) {
    if (id === activeNodeId)     return '#bfdbfe';
    if (visitedIds.includes(id)) return '#86efac';
    if (queuedIds.includes(id))  return '#93c5fd';
    return '#94a3b8';
  }

  function isActiveEdge(e) {
    return activeEdge && e.from === activeEdge.from && e.to === activeEdge.to;
  }

  const edgeGap = NODE_R + 4;

  return (
    <svg
      viewBox={`0 0 ${SVG_W} ${SVG_H}`}
      width="100%"
      style={{ maxWidth: SVG_W, display: 'block', userSelect: 'none' }}
    >
      {directed && (
        <defs>
          <marker id="arr"        markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#475569" />
          </marker>
          <marker id="arr-active" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#f59e0b" />
          </marker>
        </defs>
      )}

      {/* Edges */}
      {edges.map((edge, i) => {
        const p1  = positions[edge.from];
        const p2  = positions[edge.to];
        const pts = shortenedLine(p1, p2, directed ? edgeGap : edgeGap, edgeGap + (directed ? 2 : 0));
        if (!pts) return null;
        const active = isActiveEdge(edge);
        const color  = active ? '#f59e0b' : '#334155';
        const lp     = edgeLabelPos(p1, p2);

        return (
          <React.Fragment key={i}>
            <line
              x1={pts.x1} y1={pts.y1}
              x2={pts.x2} y2={pts.y2}
              stroke={color}
              strokeWidth={active ? 2.5 : 1.5}
              markerEnd={directed ? (active ? 'url(#arr-active)' : 'url(#arr)') : undefined}
            />
            {edge.weight !== undefined && (
              <text
                x={lp.x} y={lp.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="10"
                fontFamily="'Orbitron', sans-serif"
                fontWeight={active ? '700' : '500'}
                fill={active ? '#fbbf24' : '#64748b'}
              >
                {edge.weight > 0 ? `+${edge.weight}` : edge.weight}
              </text>
            )}
          </React.Fragment>
        );
      })}

      {/* Nodes */}
      {nodes.map(({ id, label }) => {
        const { x, y } = positions[id];
        const s = nodeStyle(id);
        const clickable = !!onNodeClick && !visitedIds.includes(id);

        return (
          <g
            key={id}
            onClick={() => clickable && onNodeClick(id)}
            style={{ cursor: clickable ? 'pointer' : 'default' }}
          >
            {/* Hover ring for clickable nodes */}
            {clickable && (
              <circle cx={x} cy={y} r={NODE_R + 5} fill="transparent"
                className="hover:fill-slate-700/30 transition-colors" />
            )}
            <circle cx={x} cy={y} r={NODE_R} fill={s.fill} stroke={s.stroke} strokeWidth={s.sw} />
            <text
              x={x} y={y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="11"
              fontFamily="'Orbitron', sans-serif"
              fontWeight="700"
              fill={nodeLabelColor(id)}
            >
              {label}
            </text>

            {/* Distance label below node (Bellman-Ford) */}
            {distanceLabels && (
              <text
                x={x} y={y + NODE_R + 11}
                textAnchor="middle"
                fontSize="9"
                fontFamily="'Orbitron', sans-serif"
                fontWeight="500"
                fill={distanceLabels[id] === '∞' ? '#374151' : '#4ade80'}
              >
                {distanceLabels[id]}
              </text>
            )}

            {/* Source badge */}
            {id === sourceId && (
              <text
                x={x} y={y - NODE_R - 7}
                textAnchor="middle"
                fontSize="7"
                fontFamily="'Orbitron', sans-serif"
                fill="#64748b"
              >
                src
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
