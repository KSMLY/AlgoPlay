import { INITIAL_DS_STATE } from './dsInitialState';
import { startSLL, handleSLLClick, handleSLLNext, handleSLLInsertAt, handleSLLResetTraverse, getSLLHint, getSLLStartMsg } from './sll';
import { startStack, handleStackPush, handleStackPop, getStackHint } from './stack';
import { startBST, handleBSTStep, getBSTHint, getBSTStartMsg } from './bst';
import { initBFS, handleBFSNodeClick, getBFSHint } from '../graph/bfs';

function initDS(state) {
  const { ds } = state;
  const base = {
    ...state,
    won: false,
    sllList: [], sllOps: [], sllOpIdx: 0, sllTraverseStep: 0,
    stInput: [], stStack: [], stOutput: [], stTarget: [],
    bstNodes: [], bstToInsert: [], bstInsertIdx: 0, bstCurrentNode: 0,
    bfsNodes: [], bfsEdges: [], bfsPositions: [], bfsAdj: {}, bfsSource: 0, bfsVisited: [], bfsQueue: [],
  };

  if (ds === 'sll') {
    const { initial, ops } = startSLL();
    return { ...base, sllList: initial, sllOps: ops, sllOpIdx: 0, message: getSLLStartMsg(ops, initial) };
  }

  if (ds === 'stack') {
    const { input, target } = startStack();
    return {
      ...base,
      stInput: input, stStack: [], stOutput: [], stTarget: target,
      message: { text: `Target output: [${target.join(', ')}]. Push and Pop to match it.`, type: 'info' },
    };
  }

  if (ds === 'bst') {
    const { nodes, toInsert } = startBST();
    return {
      ...base,
      bstNodes: nodes,
      bstToInsert: toInsert,
      bstInsertIdx: 0,
      bstCurrentNode: 0,
      message: getBSTStartMsg(toInsert, nodes[0]?.val),
    };
  }

  if (ds === 'bfs') {
    const bfsState = initBFS();
    return {
      ...base,
      ...bfsState,
      message: { text: `BFS from node ${bfsState.bfsNodes[bfsState.bfsSource].label}. Click the front of the queue.`, type: 'info' },
    };
  }

  return base;
}

export function dsReducer(state, action) {
  switch (action.type) {
    case 'SWITCH_DS':
      return initDS({ ...state, ds: action.ds });

    case 'START_DS':
      return initDS(state);

    case 'SLL_CLICK':
      if (state.won) return state;
      return handleSLLClick(state, action.clicked);

    case 'SLL_NEXT':
      if (state.won) return state;
      return handleSLLNext(state);

    case 'SLL_INSERT_AT':
      if (state.won) return state;
      return handleSLLInsertAt(state);

    case 'SLL_RESET_TRAVERSE':
      return handleSLLResetTraverse(state);

    case 'STACK_PUSH':
      if (state.won) return state;
      return handleStackPush(state);

    case 'STACK_POP':
      if (state.won) return state;
      return handleStackPop(state);

    case 'BST_LEFT':
      if (state.won) return state;
      return handleBSTStep(state, 'left');

    case 'BST_RIGHT':
      if (state.won) return state;
      return handleBSTStep(state, 'right');

    case 'BFS_CLICK_NODE':
      if (state.won) return state;
      return handleBFSNodeClick(state, action.nodeId);

    case 'SHOW_HINT': {
      const { ds } = state;
      let hint;
      if (ds === 'sll')        hint = getSLLHint(state.sllList, state.sllOps, state.sllOpIdx);
      else if (ds === 'stack') hint = getStackHint(state.stInput, state.stStack, state.stOutput, state.stTarget);
      else if (ds === 'bst')   hint = getBSTHint(state.bstNodes, state.bstToInsert, state.bstInsertIdx, state.bstCurrentNode);
      else if (ds === 'bfs')   hint = getBFSHint(state);
      else hint = { text: '—', type: 'info' };
      return { ...state, message: hint };
    }

    default:
      return state;
  }
}
