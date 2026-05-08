import { N, COUNTING_MAX } from '../store/initialState';

// Count phase: select a bar → click its value bucket (1–COUNTING_MAX).
// Bucket count increments each time a bar of that value is placed.
// Reconstruct phase: click buckets left→right; drain each bucket fully before moving right.

export function handleCountingClick(state, idx) {
  if (state.csPhase !== 'count') return state;
  if (state.csPlaced[idx]) {
    return { ...state, message: { text: 'That bar is already counted.', type: 'bad' } };
  }
  if (state.csSelected === idx) {
    return { ...state, csSelected: -1, message: { text: 'Deselected.', type: 'info' } };
  }
  return {
    ...state,
    csSelected: idx,
    message: { text: `Selected ${state.arr[idx]}. Click bucket ${state.arr[idx]}.`, type: 'info' },
  };
}

export function handleCountingBucket(state, bucketIdx) {
  const { arr, csPhase, csSelected, csBuckets, csPlaced, csReconNext, score, mistakes, totalSwaps } = state;

  if (csPhase === 'count') {
    if (csSelected === -1) {
      return { ...state, message: { text: 'Click a bar first, then click its bucket.', type: 'bad' } };
    }
    const expected = arr[csSelected] - 1; // 0-indexed bucket
    if (bucketIdx !== expected) {
      return {
        ...state,
        csSelected: -1,
        mistakes: mistakes + 1,
        message: { text: `${arr[csSelected]} belongs in bucket ${arr[csSelected]}, not ${bucketIdx + 1}.`, type: 'bad' },
      };
    }
    const newBuckets = [...csBuckets];
    newBuckets[expected] = (newBuckets[expected] || 0) + 1;
    const newPlaced = [...csPlaced];
    newPlaced[csSelected] = true;
    const allPlaced = newPlaced.every(Boolean);
    const cnt = newBuckets[expected];
    return {
      ...state,
      csBuckets: newBuckets,
      csPlaced: newPlaced,
      csSelected: -1,
      score: score + 10,
      totalSwaps: totalSwaps + 1,
      csPhase: allPlaced ? 'reconstruct' : 'count',
      message: allPlaced
        ? { text: 'All counted! Click buckets 1→5 left-to-right to reconstruct.', type: 'good' }
        : { text: `${arr[csSelected]} → bucket ${arr[csSelected]} (count now ×${cnt}).`, type: 'good' },
    };
  }

  if (csPhase === 'reconstruct') {
    // Always drain the leftmost non-empty bucket first
    const expectedBucket = csBuckets.findIndex(c => c > 0);
    if (bucketIdx !== expectedBucket) {
      return {
        ...state,
        mistakes: mistakes + 1,
        message: {
          text: `Bucket ${expectedBucket + 1} still has items — drain it first.`,
          type: 'bad',
        },
      };
    }
    const newBuckets = [...csBuckets];
    newBuckets[expectedBucket] -= 1;
    const val = expectedBucket + 1;
    const newArr = [...arr];
    newArr[csReconNext] = val;
    const next = csReconNext + 1;
    if (next >= N) {
      return {
        ...state,
        arr: newArr,
        csBuckets: newBuckets,
        csReconNext: next,
        score: score + 10 + 50,
        totalSwaps: totalSwaps + 1,
        won: true,
        message: { text: 'Sorted! +50 bonus!', type: 'good' },
      };
    }
    const remaining = newBuckets[expectedBucket];
    const nextFull = newBuckets.findIndex(c => c > 0);
    return {
      ...state,
      arr: newArr,
      csBuckets: newBuckets,
      csReconNext: next,
      score: score + 10,
      totalSwaps: totalSwaps + 1,
      message: remaining > 0
        ? { text: `Placed ${val}. Bucket ${val} still has ×${remaining} — click again.`, type: 'good' }
        : { text: `Bucket ${val} empty. Next: bucket ${nextFull + 1}.`, type: 'good' },
    };
  }

  return state;
}

export function getCountingHint(arr, csPhase, csSelected, csPlaced, csBuckets) {
  if (csPhase === 'count') {
    if (csSelected !== -1) return { text: `Hint: click bucket ${arr[csSelected]} to count it.`, type: 'info' };
    const first = arr.findIndex((_, i) => !csPlaced[i]);
    if (first === -1) return { text: 'All placed!', type: 'good' };
    return { text: `Hint: select a bar and click its bucket. Next: ${arr[first]} → bucket ${arr[first]}.`, type: 'info' };
  }
  const nextB = (csBuckets || []).findIndex(c => c > 0);
  if (nextB === -1) return { text: 'All buckets empty — done!', type: 'good' };
  return { text: `Hint: click bucket ${nextB + 1} (×${csBuckets[nextB]} remaining).`, type: 'info' };
}
