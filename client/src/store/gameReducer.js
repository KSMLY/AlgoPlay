import { ALGO_META, INITIAL_GAME_STATE, freshArray, freshCountingArray, N, COUNTING_MAX } from './initialState';
import { handleBubbleClick, getBubbleHint } from '../algorithms/bubble';
import { handleSelectionClick, getSelectionHint } from '../algorithms/selection';
import { handleInsertionClick, getInsertionHint } from '../algorithms/insertion';
import { handleQuickClick, getQuickHint } from '../algorithms/quicksort';
import { handleMergeClick, getMergeHint, getMergeSchedule } from '../algorithms/mergesort';
import { handleCountingClick, handleCountingBucket, getCountingHint } from '../algorithms/counting';

function startGame(state) {
  const { algo } = state;
  const arr = algo === 'counting' ? freshCountingArray() : freshArray();
  const base = {
    ...state,
    arr,
    won: false,
    message: { text: ALGO_META[algo].startMsg, type: 'info' },
    // reset bubble
    bSelected: -1,
    bSortedCount: 0,
    // reset selection
    sPhase: 'find-min',
    sSortedCount: 0,
    sCurrentMin: -1,
    // reset insertion
    iSortedCount: 1,
    iPos: 1,
    // reset quick
    qStack: [],
    qLo: -1,
    qHi: -1,
    qI: -1,
    qJ: -1,
    qFinalPos: new Array(N).fill(false),
    // reset merge
    mMerges: [],
    mMergeIdx: -1,
    mLo: -1,
    mMid: -1,
    mHi: -1,
    mLSnap: [],
    mRSnap: [],
    mLPtr: 0,
    mRPtr: 0,
    mDoneRanges: [],
    // reset counting
    csPhase: 'count',
    csSelected: -1,
    csBuckets: new Array(COUNTING_MAX).fill(0),
    csPlaced: new Array(N).fill(false),
    csReconNext: 0,
  };

  if (algo === 'quick') {
    const stack = [[0, N - 1]];
    const [lo, hi] = stack[0];
    return {
      ...base,
      qStack: [],
      qLo: lo,
      qHi: hi,
      qI: lo - 1,
      qJ: lo,
      message: {
        text: `Partitioning [1..${N}]. Pivot = ${arr[hi]}. Click blue element to move left (≤ pivot), or click right of it to skip (> pivot).`,
        type: 'info',
      },
    };
  }

  if (algo === 'merge') {
    const merges = getMergeSchedule(N);
    const { lo, mid, hi } = merges[0];
    return {
      ...base,
      mMerges: merges,
      mMergeIdx: 0,
      mLo: lo,
      mMid: mid,
      mHi: hi,
      mLSnap: arr.slice(lo, mid + 1),
      mRSnap: arr.slice(mid + 1, hi + 1),
      mLPtr: 0,
      mRPtr: 0,
      message: { text: `Merge [${lo + 1}..${mid + 1}] and [${mid + 2}..${hi + 1}]. Click the smaller candidate.`, type: 'info' },
    };
  }

  return base;
}

export function gameReducer(state, action) {
  switch (action.type) {
    case 'SWITCH_ALGO':
      return startGame({ ...state, algo: action.algo });

    case 'START_GAME':
      return startGame(state);

    case 'CLICK_BAR': {
      if (state.won) return state;
      const { algo } = state;
      if (algo === 'bubble')    return handleBubbleClick(state, action.index);
      if (algo === 'selection') return handleSelectionClick(state, action.index);
      if (algo === 'insertion') return handleInsertionClick(state, action.index);
      if (algo === 'quick')     return handleQuickClick(state, action.index);
      if (algo === 'merge')     return handleMergeClick(state, action.index);
      if (algo === 'counting')  return handleCountingClick(state, action.index);
      return state;
    }

    case 'CLICK_BUCKET': {
      if (state.won) return state;
      if (state.algo === 'counting') return handleCountingBucket(state, action.bucketIdx);
      return state;
    }

    case 'SHOW_HINT': {
      const { algo, arr, bSortedCount, sSortedCount, iSortedCount, iPos, qLo, qJ, qHi, mLSnap, mRSnap, mLPtr, mRPtr } = state;
      let hint;
      if (algo === 'bubble')    hint = getBubbleHint(arr, bSortedCount);
      else if (algo === 'selection') hint = getSelectionHint(arr, sSortedCount);
      else if (algo === 'insertion') hint = getInsertionHint(arr, iSortedCount, iPos);
      else if (algo === 'quick')     hint = getQuickHint(arr, qLo, qJ, qHi);
      else if (algo === 'merge')    hint = getMergeHint(mLSnap, mRSnap, mLPtr, mRPtr);
      else if (algo === 'counting') hint = getCountingHint(arr, state.csPhase, state.csSelected, state.csPlaced, state.csBuckets);
      else hint = { text: '—', type: 'info' };
      return { ...state, message: hint };
    }

    default:
      return state;
  }
}
