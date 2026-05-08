import { N, isSorted } from '../store/initialState';

export function getBubbleBarState(i, { bSelected, bSortedCount }) {
  if (i >= N - bSortedCount) return 'sorted';
  if (i === bSelected) return 'selected';
  if (bSelected !== -1 && Math.abs(i - bSelected) === 1) return 'candidate';
  return 'normal';
}

export function handleBubbleClick(state, idx) {
  const { arr, bSelected, bSortedCount, score, mistakes, totalSwaps } = state;

  if (idx >= N - bSortedCount) {
    return { ...state, message: { text: 'Already sorted — pick from the unsorted region.', type: 'bad' } };
  }

  if (bSelected === -1) {
    return {
      ...state,
      bSelected: idx,
      message: { text: 'Now click an adjacent bar to swap.', type: 'info' },
    };
  }

  if (idx === bSelected) {
    return { ...state, bSelected: -1, message: { text: 'Deselected.', type: 'info' } };
  }

  if (Math.abs(idx - bSelected) !== 1) {
    return {
      ...state,
      bSelected: -1,
      mistakes: mistakes + 1,
      message: { text: 'Not adjacent! Bubble sort only allows neighbor swaps.', type: 'bad' },
    };
  }

  const l = Math.min(idx, bSelected);
  const r = l + 1;

  if (arr[l] <= arr[r]) {
    return {
      ...state,
      bSelected: -1,
      mistakes: mistakes + 1,
      message: { text: 'No need — left is already smaller. Find a pair out of order.', type: 'bad' },
    };
  }

  const newArr = [...arr];
  [newArr[l], newArr[r]] = [newArr[r], newArr[l]];
  const newSortedCount = r === N - bSortedCount - 1 ? bSortedCount + 1 : bSortedCount;
  const sorted = isSorted(newArr);

  return {
    ...state,
    arr: newArr,
    bSelected: -1,
    bSortedCount: newSortedCount,
    score: score + 10 + (sorted ? 50 : 0),
    totalSwaps: totalSwaps + 1,
    won: sorted,
    message: sorted
      ? { text: 'Sorted! +50 bonus!', type: 'good' }
      : { text: 'Good swap! Keep going.', type: 'good' },
  };
}

export function getBubbleHint(arr, bSortedCount) {
  for (let i = 0; i < N - bSortedCount - 1; i++) {
    if (arr[i] > arr[i + 1]) {
      return { text: `Hint: look at positions ${i + 1} and ${i + 2}.`, type: 'info' };
    }
  }
  return { text: 'Array looks sorted!', type: 'good' };
}
