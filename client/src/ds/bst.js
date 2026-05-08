import { shuffle } from '../store/initialState';

export const BST_N = 5;

export function generateBSTPuzzle() {
  const pool = Array.from({ length: 90 }, (_, i) => i + 10);
  const vals = shuffle(pool).slice(0, BST_N + 1);
  const nodes = [{ val: vals[0], left: null, right: null }];
  const toInsert = vals.slice(1);
  return { nodes, toInsert };
}

export function startBST() {
  return generateBSTPuzzle();
}

export function getBSTStartMsg(toInsert, rootVal) {
  if (!toInsert?.length) return { text: 'Nothing to insert.', type: 'info' };
  return {
    text: `Insert ${toInsert[0]} into the BST. Root is ${rootVal} — go Left or Right?`,
    type: 'info',
  };
}

export function handleBSTStep(state, direction) {
  const { bstNodes, bstToInsert, bstInsertIdx, bstCurrentNode, score, mistakes, totalOps } = state;
  if (bstInsertIdx >= bstToInsert.length) return state;

  const insertVal = bstToInsert[bstInsertIdx];
  const current = bstNodes[bstCurrentNode];
  const correct = insertVal < current.val ? 'left' : 'right';

  if (direction !== correct) {
    return {
      ...state,
      mistakes: mistakes + 1,
      message: {
        text: `${insertVal} ${insertVal < current.val ? '<' : '>'} ${current.val} — should go ${correct === 'left' ? 'Left ←' : 'Right →'}. Try again.`,
        type: 'bad',
      },
    };
  }

  const childIdx = current[direction];

  if (childIdx !== null) {
    return {
      ...state,
      bstCurrentNode: childIdx,
      message: {
        text: `Moved to node ${bstNodes[childIdx].val}. Is ${insertVal} left or right of ${bstNodes[childIdx].val}?`,
        type: 'info',
      },
    };
  }

  const newNodes = bstNodes.map(n => ({ ...n }));
  const newIdx = newNodes.length;
  newNodes[bstCurrentNode] = { ...newNodes[bstCurrentNode], [direction]: newIdx };
  newNodes.push({ val: insertVal, left: null, right: null });

  const nextInsertIdx = bstInsertIdx + 1;
  const done = nextInsertIdx >= bstToInsert.length;

  if (done) {
    return {
      ...state,
      bstNodes: newNodes,
      bstInsertIdx: nextInsertIdx,
      bstCurrentNode: 0,
      score: score + 10 + 50,
      totalOps: totalOps + 1,
      won: true,
      message: { text: `Placed ${insertVal}! All ${BST_N} nodes inserted. +50 bonus!`, type: 'good' },
    };
  }

  const nextVal = bstToInsert[nextInsertIdx];
  return {
    ...state,
    bstNodes: newNodes,
    bstInsertIdx: nextInsertIdx,
    bstCurrentNode: 0,
    score: score + 10,
    totalOps: totalOps + 1,
    message: { text: `Placed ${insertVal}! Now insert ${nextVal} — start at root (${newNodes[0].val}).`, type: 'info' },
  };
}

export function getBSTHint(bstNodes, bstToInsert, bstInsertIdx, bstCurrentNode) {
  if (!bstNodes?.length || bstInsertIdx >= bstToInsert.length) return { text: 'All done!', type: 'good' };
  const val = bstToInsert[bstInsertIdx];
  const curr = bstNodes[bstCurrentNode];
  const dir = val < curr.val ? 'Left ←' : 'Right →';
  const cmp = val < curr.val ? '<' : '>';
  return { text: `${val} ${cmp} ${curr.val} → go ${dir}`, type: 'info' };
}
