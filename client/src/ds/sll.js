import { shuffle } from '../store/initialState';

export const N_SLL = 5;
const OPS_PER_GAME = 5;
const VAL_POOL = Array.from({ length: 90 }, (_, i) => i + 10);

function pickFree(used) {
  const free = VAL_POOL.filter(v => !used.has(v));
  return free[Math.floor(Math.random() * free.length)];
}

export function generateOps(count = OPS_PER_GAME) {
  let list = shuffle([...VAL_POOL]).slice(0, N_SLL);
  const initial = [...list];
  const used = new Set(list);
  const ops = [];

  for (let i = 0; i < count; i++) {
    const choices = [];

    if (list.length > 0) {
      const pos = 1 + Math.floor(Math.random() * list.length);
      choices.push({ type: 'traverse', pos });
    }

    const v1 = pickFree(used);
    if (v1 !== undefined) choices.push({ type: 'insert-head', val: v1 });

    if (list.length > 0) {
      const afterIdx = Math.floor(Math.random() * list.length);
      const v2 = pickFree(used);
      if (v2 !== undefined) choices.push({ type: 'insert-after', afterVal: list[afterIdx], val: v2 });
    }

    // insert-at: traverse to a position, then confirm insert
    if (list.length >= 2) {
      const pos = 1 + Math.floor(Math.random() * (list.length + 1));
      const v3 = pickFree(used);
      if (v3 !== undefined) choices.push({ type: 'insert-at', val: v3, pos });
    }

    if (list.length >= 2) choices.push({ type: 'delete-head' });

    if (list.length >= 2) {
      const delIdx = 1 + Math.floor(Math.random() * (list.length - 1));
      choices.push({ type: 'delete', val: list[delIdx] });
    }

    const op = choices[Math.floor(Math.random() * choices.length)];
    ops.push(op);

    if (op.type === 'insert-head')       { list = [op.val, ...list]; used.add(op.val); }
    else if (op.type === 'insert-after') {
      const idx = list.indexOf(op.afterVal);
      list = [...list.slice(0, idx + 1), op.val, ...list.slice(idx + 1)];
      used.add(op.val);
    }
    else if (op.type === 'insert-at') {
      const idx = op.pos - 1;
      list = [...list.slice(0, idx), op.val, ...list.slice(idx)];
      used.add(op.val);
    }
    else if (op.type === 'delete-head')  { used.delete(list[0]); list = list.slice(1); }
    else if (op.type === 'delete')       { used.delete(op.val);  list = list.filter(v => v !== op.val); }
  }

  return { initial, ops };
}

// What the player must click (node value or 'null') — null for insert-at (uses buttons)
export function opTarget(op, list) {
  switch (op.type) {
    case 'traverse':     return list[op.pos - 1];
    case 'insert-head':  return list.length > 0 ? list[0] : 'null';
    case 'insert-after': {
      const idx = list.indexOf(op.afterVal);
      return idx < list.length - 1 ? list[idx + 1] : 'null';
    }
    case 'delete-head':  return list.length > 1 ? list[1] : 'null';
    case 'delete': {
      const idx = list.indexOf(op.val);
      return idx < list.length - 1 ? list[idx + 1] : 'null';
    }
    case 'insert-at':    return null;
    default:             return null;
  }
}

export function opSource(op, list) {
  switch (op.type) {
    case 'traverse':     return null;
    case 'insert-head':  return 'new-node';
    case 'insert-after': return 'new-node';
    case 'insert-at':    return null;
    case 'delete-head':  return 'head';
    case 'delete': {
      const idx = list.indexOf(op.val);
      return idx > 0 ? list[idx - 1] : 'head';
    }
    default: return null;
  }
}

export function opInstruction(op, list) {
  switch (op.type) {
    case 'traverse':
      return `Find position ${op.pos}. Click that node.`;
    case 'insert-head':
      return `Inserting ${op.val} as new head. Where does new node ${op.val} point?`;
    case 'insert-after':
      return `Inserting ${op.val} after node ${op.afterVal}. Where does new node ${op.val} point?`;
    case 'insert-at': {
      const steps = op.pos - 1;
      return `Insert ${op.val} at position ${op.pos}. Traverse ${steps} step${steps === 1 ? '' : 's'} from HEAD, then Insert Here.`;
    }
    case 'delete-head':
      return `Deleting head (${list[0]}). HEAD now skips to which node?`;
    case 'delete': {
      const idx = list.indexOf(op.val);
      const pred = idx > 0 ? `Node ${list[idx - 1]}` : 'HEAD';
      return `Deleting node ${op.val}. ${pred}'s next now points to?`;
    }
    default: return '';
  }
}

function wrongMessage(op, clicked, list) {
  switch (op.type) {
    case 'traverse': {
      if (clicked === 'null') return 'NULL is the end sentinel, not a traversal node.';
      const pos = list.indexOf(clicked) + 1;
      return `That's position ${pos}, not ${op.pos}. Count from HEAD.`;
    }
    case 'insert-head': {
      const dest = list.length > 0 ? `node ${list[0]}` : 'NULL';
      return `New node ${op.val} should point to the old first node — click ${dest}.`;
    }
    case 'insert-after': {
      const idx = list.indexOf(op.afterVal);
      const dest = idx < list.length - 1 ? `node ${list[idx + 1]}` : 'NULL';
      return `New node ${op.val} follows ${op.afterVal} — it should point to ${dest}.`;
    }
    case 'insert-at':
      return 'Use the Next and Insert Here buttons for this operation.';
    case 'delete-head': {
      const dest = list.length > 1 ? `node ${list[1]}` : 'NULL';
      return `After removing head, HEAD should point to ${dest}.`;
    }
    case 'delete': {
      const idx  = list.indexOf(op.val);
      const pred = idx > 0 ? `Node ${list[idx - 1]}` : 'HEAD';
      const dest = idx < list.length - 1 ? `node ${list[idx + 1]}` : 'NULL';
      return `${pred} should bypass ${op.val} to reach ${dest}.`;
    }
    default: return 'Wrong click.';
  }
}

function applyOp(list, op) {
  switch (op.type) {
    case 'insert-head':  return [op.val, ...list];
    case 'insert-after': {
      const idx = list.indexOf(op.afterVal);
      return [...list.slice(0, idx + 1), op.val, ...list.slice(idx + 1)];
    }
    case 'insert-at': {
      const idx = op.pos - 1;
      return [...list.slice(0, idx), op.val, ...list.slice(idx)];
    }
    case 'delete-head':  return list.slice(1);
    case 'delete':       return list.filter(v => v !== op.val);
    case 'traverse':     return list;
    default:             return list;
  }
}

export function startSLL() {
  return generateOps(OPS_PER_GAME);
}

export function getSLLStartMsg(ops, list) {
  if (!ops?.length) return { text: 'No operations.', type: 'info' };
  return { text: opInstruction(ops[0], list), type: 'info' };
}

export function handleSLLClick(state, clicked) {
  const { sllList, sllOps, sllOpIdx, score, mistakes, totalOps } = state;
  const op = sllOps[sllOpIdx];
  if (!op) return state;
  if (op.type === 'insert-at') return state; // insert-at uses button mechanic

  const target = opTarget(op, sllList);

  if (String(clicked) !== String(target)) {
    return {
      ...state,
      mistakes: mistakes + 1,
      message: { text: wrongMessage(op, clicked, sllList), type: 'bad' },
    };
  }

  const newList  = applyOp(sllList, op);
  const nextIdx  = sllOpIdx + 1;
  const done     = nextIdx >= sllOps.length;

  if (done) {
    return {
      ...state,
      sllList:        newList,
      sllOpIdx:       nextIdx,
      sllTraverseStep: 0,
      score:          score + 10 + 50,
      totalOps:       totalOps + 1,
      won:            true,
      message:        { text: 'All operations complete! +50 bonus!', type: 'good' },
    };
  }

  const nextOp = sllOps[nextIdx];
  return {
    ...state,
    sllList:        newList,
    sllOpIdx:       nextIdx,
    sllTraverseStep: 0,
    score:          score + 10,
    totalOps:       totalOps + 1,
    message:        { text: opInstruction(nextOp, newList), type: 'info' },
  };
}

// Advance the traversal cursor one step for insert-at ops
export function handleSLLNext(state) {
  const { sllList, sllOps, sllOpIdx, sllTraverseStep = 0 } = state;
  const op = sllOps[sllOpIdx];
  if (!op || op.type !== 'insert-at') return state;
  if (sllTraverseStep >= sllList.length) return state;

  const newStep = sllTraverseStep + 1;
  const nodeVal = sllList[newStep - 1];
  return {
    ...state,
    sllTraverseStep: newStep,
    message: {
      text: `Passed node ${nodeVal} (position ${newStep}). Insert here = position ${newStep + 1}.`,
      type: 'info',
    },
  };
}

// Confirm insert at current traversal position for insert-at ops
export function handleSLLInsertAt(state) {
  const { sllList, sllOps, sllOpIdx, sllTraverseStep = 0, score, mistakes, totalOps } = state;
  const op = sllOps[sllOpIdx];
  if (!op || op.type !== 'insert-at') return state;

  const correctStep = op.pos - 1;
  if (sllTraverseStep !== correctStep) {
    const hint = sllTraverseStep < correctStep ? 'Keep traversing.' : 'You went too far.';
    return {
      ...state,
      sllTraverseStep: 0,
      mistakes: mistakes + 1,
      message: {
        text: `Wrong — position ${op.pos} needs ${correctStep} traversal${correctStep === 1 ? '' : 's'}. ${hint}`,
        type: 'bad',
      },
    };
  }

  const newList = applyOp(sllList, op);
  const nextIdx = sllOpIdx + 1;
  const done    = nextIdx >= sllOps.length;

  if (done) {
    return {
      ...state,
      sllList:        newList,
      sllOpIdx:       nextIdx,
      sllTraverseStep: 0,
      score:          score + 10 + 50,
      totalOps:       totalOps + 1,
      won:            true,
      message:        { text: 'All operations complete! +50 bonus!', type: 'good' },
    };
  }

  const nextOp = sllOps[nextIdx];
  return {
    ...state,
    sllList:        newList,
    sllOpIdx:       nextIdx,
    sllTraverseStep: 0,
    score:          score + 10,
    totalOps:       totalOps + 1,
    message:        { text: opInstruction(nextOp, newList), type: 'info' },
  };
}

// Reset traversal cursor to HEAD for insert-at ops
export function handleSLLResetTraverse(state) {
  const op = state.sllOps?.[state.sllOpIdx];
  if (!op || op.type !== 'insert-at') return state;
  return {
    ...state,
    sllTraverseStep: 0,
    message: { text: 'Traversal reset — start again from HEAD.', type: 'info' },
  };
}

export function getSLLHint(sllList, sllOps, sllOpIdx) {
  const op = sllOps?.[sllOpIdx];
  if (!op) return { text: 'All done!', type: 'good' };

  if (op.type === 'insert-at') {
    const steps = op.pos - 1;
    return {
      text: `Hint: press Next ${steps} time${steps === 1 ? '' : 's'}, then Insert Here.`,
      type: 'info',
    };
  }

  const target = opTarget(op, sllList);
  const label  = target === 'null' ? 'NULL' : `node ${target}`;
  return { text: `Hint: click ${label}. ${opInstruction(op, sllList)}`, type: 'info' };
}
