import { N } from '../store/initialState';

// LSD radix sort on 2-digit values (10–99).
// Pass 0: sort by ones digit.  Pass 1: sort by tens digit.
// Each pass: player selects a bar, then clicks the correct digit bucket (0–9).
// After all bars are placed, buckets are read 0→9 automatically to produce the next array.

function digit(val, pass) {
  return pass === 0 ? val % 10 : Math.floor(val / 10) % 10;
}

function readBuckets(buckets) {
  const out = [];
  for (let d = 0; d < 10; d++) out.push(...buckets[d]);
  return out;
}

export function handleRadixClick(state, idx) {
  if (state.rsPlaced[idx]) {
    return { ...state, message: { text: 'That bar is already in a bucket.', type: 'bad' } };
  }
  if (state.rsSelected === idx) {
    return { ...state, rsSelected: -1, message: { text: 'Deselected.', type: 'info' } };
  }
  const d = digit(state.arr[idx], state.rsPass);
  return {
    ...state,
    rsSelected: idx,
    message: { text: `Selected ${state.arr[idx]} — ${state.rsPass === 0 ? 'ones' : 'tens'} digit is ${d}. Click bucket ${d}.`, type: 'info' },
  };
}

export function handleRadixBucket(state, bucketIdx) {
  const { arr, rsPass, rsSelected, rsBuckets, rsPlaced, score, mistakes, totalSwaps } = state;

  if (rsSelected === -1) {
    return { ...state, message: { text: 'Click a bar first, then click its digit bucket.', type: 'bad' } };
  }

  const expected = digit(arr[rsSelected], rsPass);
  if (bucketIdx !== expected) {
    return {
      ...state,
      rsSelected: -1,
      mistakes: mistakes + 1,
      message: { text: `${arr[rsSelected]} has ${rsPass === 0 ? 'ones' : 'tens'} digit ${expected}, not ${bucketIdx}.`, type: 'bad' },
    };
  }

  const newBuckets = rsBuckets.map((b, d) => d === bucketIdx ? [...b, arr[rsSelected]] : [...b]);
  const newPlaced  = [...rsPlaced];
  newPlaced[rsSelected] = true;

  const allPlaced = newPlaced.every(Boolean);

  if (!allPlaced) {
    return {
      ...state,
      rsBuckets: newBuckets,
      rsPlaced: newPlaced,
      rsSelected: -1,
      score: score + 10,
      totalSwaps: totalSwaps + 1,
      message: { text: `${arr[rsSelected]} → bucket ${bucketIdx}.`, type: 'good' },
    };
  }

  // All placed — read back buckets to form next array
  const nextArr = readBuckets(newBuckets);
  const nextPass = rsPass + 1;

  if (nextPass >= 2) {
    return {
      ...state,
      arr: nextArr,
      rsBuckets: newBuckets,
      rsPlaced: newPlaced,
      rsSelected: -1,
      score: score + 10 + 50,
      totalSwaps: totalSwaps + 1,
      won: true,
      message: { text: 'Sorted! +50 bonus!', type: 'good' },
    };
  }

  return {
    ...state,
    arr: nextArr,
    rsPass: nextPass,
    rsBuckets: Array.from({ length: 10 }, () => []),
    rsPlaced: new Array(N).fill(false),
    rsSelected: -1,
    score: score + 10,
    totalSwaps: totalSwaps + 1,
    message: { text: `Pass 1 done! Now sort by tens digit.`, type: 'good' },
  };
}

export function getRadixHint(arr, rsPass, rsSelected, rsPlaced) {
  const first = arr.findIndex((_, i) => !rsPlaced[i]);
  if (rsSelected !== -1) {
    const d = digit(arr[rsSelected], rsPass);
    return { text: `Hint: click bucket ${d} for value ${arr[rsSelected]}.`, type: 'info' };
  }
  if (first === -1) return { text: 'All placed!', type: 'good' };
  const d = digit(arr[first], rsPass);
  return { text: `Hint: select a bar and click its ${rsPass === 0 ? 'ones' : 'tens'} digit bucket. Next: ${arr[first]} → bucket ${d}.`, type: 'info' };
}
