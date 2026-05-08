import { N } from '../store/initialState';

// Lomuto partition: pivot = arr[qHi], scan j from qLo to qHi-1.
// Player clicks qJ to "accept" (arr[j] <= pivot) or clicks qHi to "skip" (arr[j] > pivot).
// Wrong choice = mistake.

export function getQuickBarState(i, { qLo, qHi, qI, qJ, qFinalPos }) {
  if (qFinalPos[i]) return 'sorted';
  if (qLo === -1) return 'normal';
  if (i < qLo || i > qHi) return 'qs_inactive';
  if (i === qHi) return 'qs_pivot';
  if (i === qJ) return 'qs_current';
  if (i <= qI) return 'qs_less';
  if (i < qJ) return 'qs_greater';
  return 'qs_unseen'; // qJ < i < qHi
}

function popNext(state) {
  const { qStack } = state;
  if (!qStack.length) {
    // All done — mark everything sorted
    const allFinal = new Array(N).fill(true);
    return {
      ...state,
      qLo: -1, qHi: -1, qI: -1, qJ: -1,
      qFinalPos: allFinal,
      won: true,
      message: { text: 'Sorted! +50 bonus!', type: 'good' },
      score: state.score + 50,
    };
  }
  const [[lo, hi], ...rest] = qStack;
  return {
    ...state,
    qStack: rest,
    qLo: lo,
    qHi: hi,
    qI: lo - 1,
    qJ: lo,
    message: {
      text: `Partitioning [${lo + 1}..${hi + 1}]. Pivot = ${state.arr[hi]}. Click blue element to move it left (≤ pivot), or click anywhere right of it to skip (> pivot).`,
      type: 'info',
    },
  };
}

function finishPartition(state) {
  const { arr, qLo, qHi, qI, qFinalPos, score } = state;
  const pivotFinalIdx = qI + 1;

  const newArr = [...arr];
  [newArr[pivotFinalIdx], newArr[qHi]] = [newArr[qHi], newArr[pivotFinalIdx]];

  const newFinal = [...qFinalPos];
  newFinal[pivotFinalIdx] = true;

  // Build new stack entries for subarrays of length >= 2
  const leftRange = pivotFinalIdx - 1 >= qLo ? [qLo, pivotFinalIdx - 1] : null;
  const rightRange = pivotFinalIdx + 1 <= qHi ? [pivotFinalIdx + 1, qHi] : null;

  // Handle singletons: mark them as final immediately
  if (leftRange && leftRange[0] === leftRange[1]) {
    newFinal[leftRange[0]] = true;
  }
  if (rightRange && rightRange[0] === rightRange[1]) {
    newFinal[rightRange[0]] = true;
  }

  const newStack = [
    ...(leftRange && leftRange[0] !== leftRange[1] ? [leftRange] : []),
    ...(rightRange && rightRange[0] !== rightRange[1] ? [rightRange] : []),
    ...state.qStack,
  ];

  const nextState = {
    ...state,
    arr: newArr,
    qFinalPos: newFinal,
    qStack: newStack,
    score: score + 10,
    totalSwaps: state.totalSwaps + 1,
  };

  return popNext(nextState);
}

export function handleQuickClick(state, idx) {
  const { arr, qLo, qHi, qI, qJ, mistakes } = state;

  if (qLo === -1) return state;
  if (idx < qLo || idx > qHi) {
    return { ...state, message: { text: 'Click within the highlighted partition.', type: 'bad' } };
  }

  // j has reached pivot — should not happen (finishPartition auto-fires), but guard anyway
  if (qJ >= qHi) return state;

  const pivotVal = arr[qHi];
  const curVal = arr[qJ];

  // Player clicks the current element (idx === qJ): "accept it into left region"
  if (idx === qJ) {
    if (curVal <= pivotVal) {
      // Correct: swap arr[qJ] with arr[qI+1], advance both
      const newArr = [...arr];
      const newI = qI + 1;
      [newArr[qJ], newArr[newI]] = [newArr[newI], newArr[qJ]];
      const newJ = qJ + 1;
      const nextState = { ...state, arr: newArr, qI: newI, qJ: newJ, score: state.score + 10, totalSwaps: state.totalSwaps + 1 };
      if (newJ >= qHi) return finishPartition(nextState);
      return { ...nextState, message: { text: `${curVal} ≤ ${pivotVal}: moved to the left side.`, type: 'good' } };
    } else {
      return {
        ...state,
        mistakes: mistakes + 1,
        message: { text: `${curVal} > ${pivotVal}: that belongs on the right. Click the pivot to skip it.`, type: 'bad' },
      };
    }
  }

  // Player clicks the pivot OR any unseen element to the right of qJ: "skip (> pivot)"
  if (idx > qJ && idx <= qHi) {
    if (curVal > pivotVal) {
      const newJ = qJ + 1;
      const nextState = { ...state, qJ: newJ };
      if (newJ >= qHi) return finishPartition(nextState);
      return { ...nextState, message: { text: `${curVal} > ${pivotVal}: stays right.`, type: 'good' } };
    } else {
      return {
        ...state,
        mistakes: mistakes + 1,
        message: { text: `${curVal} ≤ ${pivotVal}: this belongs left — click the blue element.`, type: 'bad' },
      };
    }
  }

  return { ...state, message: { text: 'Click the blue element to move it left, or click right of it to skip.', type: 'bad' } };
}


export function getQuickHint(arr, qLo, qJ, qHi) {
  if (qLo === -1) return { text: 'Quick sort complete!', type: 'good' };
  const cur = arr[qJ], piv = arr[qHi];
  if (cur <= piv) return { text: `Hint: ${cur} ≤ pivot (${piv}) — click the blue element to move it left.`, type: 'info' };
  return { text: `Hint: ${cur} > pivot (${piv}) — click anywhere right of the blue element to skip it.`, type: 'info' };
}
