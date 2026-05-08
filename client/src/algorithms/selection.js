import { N, isSorted } from '../store/initialState';

export function getSelectionBarState(i, { sSortedCount, sPhase, sCurrentMin }) {
  if (i < sSortedCount) return 'sorted';
  if (i === sSortedCount) return 'target';
  if (sPhase === 'find-min' && i === sCurrentMin) return 'scanning';
  if (sPhase === 'confirm-swap' && i === sCurrentMin) return 'selected';
  return 'normal';
}

function findTrueMin(arr, sSortedCount) {
  let minIdx = sSortedCount;
  for (let i = sSortedCount + 1; i < N; i++) {
    if (arr[i] < arr[minIdx]) minIdx = i;
  }
  return minIdx;
}

export function handleSelectionClick(state, idx) {
  const { arr, sSortedCount, sPhase, sCurrentMin, score, mistakes, totalSwaps } = state;

  if (idx < sSortedCount) {
    return { ...state, message: { text: 'Already in place — work in the unsorted region.', type: 'bad' } };
  }

  const actualMin = findTrueMin(arr, sSortedCount);

  if (sPhase === 'find-min') {
    // First click — set initial candidate
    if (sCurrentMin === -1) {
      const isActualMin = idx === actualMin;
      return {
        ...state,
        sCurrentMin: idx,
        sPhase: isActualMin ? 'confirm-swap' : 'find-min',
        message: isActualMin
          ? { text: 'Found the minimum! Now click it again (or the target slot) to place it.', type: 'good' }
          : { text: 'Tracking current candidate. Is there something smaller?', type: 'info' },
      };
    }

    // New value is smaller → update candidate
    if (arr[idx] < arr[sCurrentMin]) {
      return {
        ...state,
        sCurrentMin: idx,
        message: { text: 'New minimum found! Keep scanning or confirm.', type: 'info' },
      };
    }

    // Clicked current candidate again → try to confirm
    if (idx === sCurrentMin) {
      if (sCurrentMin !== actualMin) {
        return {
          ...state,
          sCurrentMin: -1,
          mistakes: mistakes + 1,
          message: { text: "That's not the true minimum. Look for a smaller value!", type: 'bad' },
        };
      }
      return {
        ...state,
        sPhase: 'confirm-swap',
        message: { text: 'Confirmed! Now click the blue target slot to place it there.', type: 'good' },
      };
    }

    return {
      ...state,
      message: { text: "That's not smaller. Keep scanning, or click your current min to confirm.", type: 'info' },
    };
  }

  // confirm-swap phase: clicking target slot or the selected min completes the placement
  if (idx === sSortedCount || idx === sCurrentMin) {
    if (sCurrentMin !== actualMin) {
      return {
        ...state,
        sPhase: 'find-min',
        sCurrentMin: -1,
        mistakes: mistakes + 1,
        message: { text: 'Wrong minimum selected! Find the smallest unsorted value.', type: 'bad' },
      };
    }

    const didSwap = sCurrentMin !== sSortedCount;
    const newArr = [...arr];
    if (didSwap) [newArr[sSortedCount], newArr[sCurrentMin]] = [newArr[sCurrentMin], newArr[sSortedCount]];
    const newSortedCount = sSortedCount + 1;
    const sorted = isSorted(newArr);

    return {
      ...state,
      arr: newArr,
      sSortedCount: newSortedCount,
      sPhase: 'find-min',
      sCurrentMin: -1,
      score: score + (didSwap ? 10 : 0) + (sorted ? 50 : 0),
      totalSwaps: didSwap ? totalSwaps + 1 : totalSwaps,
      won: sorted,
      message: sorted
        ? { text: 'Sorted! +50 bonus!', type: 'good' }
        : { text: 'Placed! Find the next minimum.', type: 'good' },
    };
  }

  return {
    ...state,
    mistakes: mistakes + 1,
    message: { text: 'Click the highlighted minimum or the blue target slot to complete the swap.', type: 'bad' },
  };
}

export function getSelectionHint(arr, sSortedCount) {
  const m = findTrueMin(arr, sSortedCount);
  return { text: `Hint: the minimum is the bar with value ${arr[m]}.`, type: 'info' };
}
