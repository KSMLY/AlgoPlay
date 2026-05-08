import { randomUndirectedGraph } from './graphUtils';

export function initBFS() {
  const n = 5 + Math.floor(Math.random() * 2); // 5 or 6 nodes
  const { nodes, edges, positions, adj, source } = randomUndirectedGraph(n);
  return {
    bfsNodes:     nodes,
    bfsEdges:     edges,
    bfsPositions: positions,
    bfsAdj:       adj,
    bfsSource:    source,
    bfsVisited:   [],
    bfsQueue:     [source],
  };
}

export function handleBFSNodeClick(state, nodeId) {
  const { bfsQueue, bfsVisited, bfsAdj, bfsNodes, score, mistakes, totalOps } = state;

  if (bfsQueue.length === 0) return state;

  const expected = bfsQueue[0];

  if (nodeId !== expected) {
    return {
      ...state,
      mistakes: mistakes + 1,
      message: {
        text: `BFS dequeues FIFO. Front of queue is ${bfsNodes[expected].label} — click it.`,
        type: 'bad',
      },
    };
  }

  // Correct: dequeue, mark visited, enqueue unvisited + unqueued neighbors
  const newVisited = [...bfsVisited, nodeId];
  const newQueue   = bfsQueue.slice(1);

  const visitedSet = new Set(newVisited);
  const inQueue    = new Set(newQueue);
  const neighbors  = bfsAdj[nodeId] || [];
  const toEnqueue  = neighbors.filter(nid => !visitedSet.has(nid) && !inQueue.has(nid));
  const finalQueue = [...newQueue, ...toEnqueue];

  const done  = finalQueue.length === 0;
  const bonus = done ? 50 : 0;

  let text;
  if (done) {
    text = 'BFS complete! All reachable nodes visited.';
  } else if (toEnqueue.length > 0) {
    text = `Dequeued ${bfsNodes[nodeId].label}. Enqueued: ${toEnqueue.map(nid => bfsNodes[nid].label).join(', ')}.`;
  } else {
    text = `Dequeued ${bfsNodes[nodeId].label}. No new neighbors to enqueue.`;
  }

  return {
    ...state,
    bfsVisited: newVisited,
    bfsQueue:   finalQueue,
    score:      score + 10 + bonus,
    totalOps:   totalOps + 1,
    won:        done,
    message:    { text, type: 'good' },
  };
}

export function getBFSHint(state) {
  const { bfsQueue, bfsNodes } = state;
  if (bfsQueue.length === 0) return { text: 'BFS is complete.', type: 'info' };
  const label = bfsNodes[bfsQueue[0]].label;
  return { text: `Hint: dequeue ${label} — it is at the front of the queue.`, type: 'info' };
}
