export const NODE_LABELS = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

export const SVG_W = 300;
export const SVG_H = 220;
const CX = 150, CY = 108, R = 75;
export const NODE_R = 19;

export function nodePositions(n) {
  return Array.from({ length: n }, (_, i) => {
    const angle = (2 * Math.PI * i / n) - Math.PI / 2;
    return {
      x: Math.round(CX + R * Math.cos(angle)),
      y: Math.round(CY + R * Math.sin(angle)),
    };
  });
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Random connected undirected graph for BFS.
// Returns { nodes, edges, positions, adj, source }.
export function randomUndirectedGraph(n = 6) {
  const edgeSet = new Set();
  const order = shuffle(Array.from({ length: n }, (_, i) => i));

  // Random spanning tree
  for (let i = 1; i < n; i++) {
    const parent = order[Math.floor(Math.random() * i)];
    const a = Math.min(order[i], parent);
    const b = Math.max(order[i], parent);
    edgeSet.add(`${a}-${b}`);
  }

  // 1–2 extra edges
  const target = n + Math.floor(Math.random() * 2);
  let attempts = 0;
  while (edgeSet.size < target && attempts < 60) {
    const a = Math.floor(Math.random() * n);
    let b = Math.floor(Math.random() * n);
    while (b === a) b = Math.floor(Math.random() * n);
    edgeSet.add(`${Math.min(a, b)}-${Math.max(a, b)}`);
    attempts++;
  }

  const edges = [...edgeSet].map(key => {
    const [from, to] = key.split('-').map(Number);
    return { from, to };
  });

  const nodes = Array.from({ length: n }, (_, i) => ({ id: i, label: NODE_LABELS[i] }));
  const positions = nodePositions(n);

  const adj = {};
  nodes.forEach(({ id }) => { adj[id] = []; });
  edges.forEach(({ from, to }) => {
    adj[from].push(to);
    adj[to].push(from);
  });
  Object.keys(adj).forEach(id => adj[id].sort((a, b) => a - b));

  const source = Math.floor(Math.random() * n);
  return { nodes, edges, positions, adj, source };
}

