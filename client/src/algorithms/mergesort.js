import { N } from '../store/initialState';

// Bottom-up merge sort. Pre-compute all merge steps once.
// During each merge: bars in [mLo..mMid] show mLSnap values, bars in [mMid+1..mHi] show mRSnap.
// Player clicks the bar whose value should come next (smaller of left-ptr vs right-ptr).
// When one side is exhausted, remaining elements auto-copy (no click needed).

export function getMergeSchedule(n) {
  const merges = [];
  for (let size = 1; size < n; size *= 2) {
    for (let lo = 0; lo < n - size; lo += 2 * size) {
      const mid = lo + size - 1;
      const hi = Math.min(lo + 2 * size - 1, n - 1);
      merges.push({ lo, mid, hi });
    }
  }
  return merges;
}

// Returns display value for bar i during an active merge
export function getMergeDisplayValue(i, arr, { mLo, mMid, mHi, mLSnap, mRSnap, mMergeIdx, mMerges }) {
  if (mMergeIdx < 0 || mMergeIdx >= mMerges.length) return arr[i];
  if (i >= mLo && i <= mMid) return mLSnap[i - mLo];
  if (i > mMid && i <= mHi) return mRSnap[i - mMid - 1];
  return arr[i];
}

export function getMergeBarState(i, { mLo, mMid, mHi, mLPtr, mRPtr, mLSnap, mRSnap, mMergeIdx, mMerges, mDoneRanges }) {
  if (mMergeIdx < 0) return 'normal';
  if (mMergeIdx >= mMerges.length) return 'sorted';

  // Active merge range takes priority — check it first so pass-2 bars aren't
  // shadowed by pass-1 entries still sitting in mDoneRanges.
  if (i >= mLo && i <= mHi) {
    if (i <= mMid) {
      const lOffset = i - mLo;
      if (lOffset < mLPtr) return 'ms_done';
      if (lOffset === mLPtr && mLPtr < mLSnap.length) return 'ms_l_ptr';
      return 'ms_left';
    } else {
      const rOffset = i - mMid - 1;
      if (rOffset < mRPtr) return 'ms_done';
      if (rOffset === mRPtr && mRPtr < mRSnap.length) return 'ms_r_ptr';
      return 'ms_right';
    }
  }

  // Bars outside the active merge: show as done if covered by a previous merge
  for (const { lo, hi } of mDoneRanges) {
    if (i >= lo && i <= hi) return 'ms_done';
  }

  return 'ms_inactive';
}

function advanceMerge(state) {
  const { mMergeIdx, mMerges, mLo, mHi } = state;
  const nextIdx = mMergeIdx + 1;
  const newDoneRanges = [...state.mDoneRanges, { lo: mLo, hi: mHi }];

  if (nextIdx >= mMerges.length) {
    return {
      ...state,
      mMergeIdx: nextIdx,
      mDoneRanges: newDoneRanges,
      won: true,
      score: state.score + 50,
      message: { text: 'Sorted! +50 bonus!', type: 'good' },
    };
  }

  const { lo, mid, hi } = mMerges[nextIdx];
  return {
    ...state,
    mMergeIdx: nextIdx,
    mLo: lo, mMid: mid, mHi: hi,
    mLSnap: [...state.arr.slice(lo, mid + 1)],
    mRSnap: [...state.arr.slice(mid + 1, hi + 1)],
    mLPtr: 0, mRPtr: 0,
    mDoneRanges: newDoneRanges,
    message: { text: `Merge [${lo + 1}..${mid + 1}] and [${mid + 2}..${hi + 1}]. Click the smaller candidate.`, type: 'info' },
  };
}

// Place the next element (from snapshot) into arr, returning updated arr
function placeNext(arr, lo, outputCount, value) {
  const newArr = [...arr];
  newArr[lo + outputCount] = value;
  return newArr;
}

function autoCompleteIfNeeded(state) {
  const { mLSnap, mRSnap, mLPtr, mRPtr } = state;

  if (mLPtr >= mLSnap.length && mRPtr >= mRSnap.length) {
    return advanceMerge(state);
  }

  // One side just became exhausted — tell the player to flush the other
  if (mLPtr >= mLSnap.length) {
    return { ...state, message: { text: 'Left done — click remaining right elements.', type: 'info' } };
  }
  if (mRPtr >= mRSnap.length) {
    return { ...state, message: { text: 'Right done — click remaining left elements.', type: 'info' } };
  }

  return state;
}

export function handleMergeClick(state, idx) {
  const { arr, mLo, mMid, mHi, mLSnap, mRSnap, mLPtr, mRPtr, score, mistakes, totalSwaps } = state;

  if (state.mMergeIdx < 0 || state.mMergeIdx >= state.mMerges.length) return state;

  const lValid = mLPtr < mLSnap.length;
  const rValid = mRPtr < mRSnap.length;

  const isLeftPtr = idx === mLo + mLPtr && lValid;
  const isRightPtr = idx === mMid + 1 + mRPtr && rValid;

  if (!isLeftPtr && !isRightPtr) {
    return { ...state, message: { text: 'Click one of the two highlighted candidates.', type: 'bad' } };
  }

  const lVal = lValid ? mLSnap[mLPtr] : Infinity;
  const rVal = rValid ? mRSnap[mRPtr] : Infinity;

  // Determine which is smaller
  const shouldPickLeft = lVal <= rVal;
  const pickedLeft = isLeftPtr;

  if (pickedLeft !== shouldPickLeft) {
    return {
      ...state,
      mistakes: mistakes + 1,
      message: {
        text: shouldPickLeft
          ? `${rVal} > ${lVal}: pick the left (smaller) element first.`
          : `${lVal} > ${rVal}: pick the right (smaller) element first.`,
        type: 'bad',
      },
    };
  }

  const outputCount = mLPtr + mRPtr;
  const pickedVal = pickedLeft ? lVal : rVal;
  const newArr = placeNext(arr, mLo, outputCount, pickedVal);
  const nextState = {
    ...state,
    arr: newArr,
    mLPtr: pickedLeft ? mLPtr + 1 : mLPtr,
    mRPtr: pickedLeft ? mRPtr : mRPtr + 1,
    score: score + 10,
    totalSwaps: totalSwaps + 1,
    message: { text: `Picked ${pickedVal}.`, type: 'good' },
  };

  return autoCompleteIfNeeded(nextState);
}

export function getMergeHint(mLSnap, mRSnap, mLPtr, mRPtr) {
  const lVal = mLPtr < mLSnap.length ? mLSnap[mLPtr] : Infinity;
  const rVal = mRPtr < mRSnap.length ? mRSnap[mRPtr] : Infinity;
  if (lVal <= rVal) return { text: `Hint: pick left (${lVal} ≤ ${rVal}).`, type: 'info' };
  return { text: `Hint: pick right (${rVal} < ${lVal}).`, type: 'info' };
}
