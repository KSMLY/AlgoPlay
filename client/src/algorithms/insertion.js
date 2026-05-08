import { N, isSorted } from '../store/initialState';

// iSortedCount = length of the sorted prefix (starts at 1)
// iPos = where the "in-flight" element currently sits (starts at iSortedCount each round)

export function getInsertionBarState(i, { iSortedCount, iPos }) {
  if (i === iPos) return 'ins_current';
  if (i <= iSortedCount) return 'sorted';   // shifted right or confirmed sorted
  return 'normal';
}

export function handleInsertionClick(state, idx) {
  const { arr, iSortedCount, iPos, score, mistakes, totalSwaps } = state;

  if (iSortedCount >= N) return state; // already won

  const needsSwap = iPos > 0 && arr[iPos - 1] > arr[iPos];

  if (needsSwap) {
    // Player must click the LEFT NEIGHBOR to execute the swap
    if (idx !== iPos - 1) {
      return {
        ...state,
        mistakes: mistakes + 1,
        message: { text: 'Click the bar to the left to swap it down.', type: 'bad' },
      };
    }
    const newArr = [...arr];
    [newArr[iPos], newArr[iPos - 1]] = [newArr[iPos - 1], newArr[iPos]];
    return {
      ...state,
      arr: newArr,
      iPos: iPos - 1,
      score: score + 10,
      totalSwaps: totalSwaps + 1,
      message: { text: 'Shifted left! Keep going.', type: 'good' },
    };
  }

  // Element is in its correct position — player must click it to confirm
  if (idx !== iPos) {
    return {
      ...state,
      mistakes: mistakes + 1,
      message: { text: 'Element is in place — click it to confirm.', type: 'bad' },
    };
  }

  const newSortedCount = iSortedCount + 1;
  const sorted = isSorted(arr);

  return {
    ...state,
    iSortedCount: newSortedCount,
    iPos: newSortedCount,
    score: score + (sorted ? 50 : 0),
    won: sorted,
    message: sorted
      ? { text: 'Sorted! +50 bonus!', type: 'good' }
      : { text: `Placed! Now insert position ${newSortedCount + 1}.`, type: 'good' },
  };
}

export function getInsertionHint(arr, iSortedCount, iPos) {
  if (iPos > 0 && arr[iPos - 1] > arr[iPos]) {
    return { text: `Hint: click bar ${iPos} (value ${arr[iPos - 1]}) to shift it right.`, type: 'info' };
  }
  return { text: `Hint: click the teal bar (value ${arr[iPos]}) to confirm it's in place.`, type: 'info' };
}
