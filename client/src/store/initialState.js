export const N = 7;
export const COUNTING_MAX = 5; // values 1–5; with N=7 bars guarantees duplicates

export const ALGO_META = {
  bubble: {
    name: 'Bubble Sort',
    rule: 'Rule: only swap two adjacent bars where the left is bigger',
    startMsg: 'Select a bar, then click its neighbor to swap.',
    description: 'Sort bars by only swapping adjacent neighbors where the left is bigger.',
  },
  selection: {
    name: 'Selection Sort',
    rule: 'Rule: find the minimum of the unsorted region, then swap it to the front',
    startMsg: 'Click the smallest bar in the unsorted region.',
    description: 'Find the minimum of the unsorted region and place it at the front.',
  },
  insertion: {
    name: 'Insertion Sort',
    rule: 'Rule: shift the teal element left until it reaches its correct position',
    startMsg: 'Click the left neighbor to shift it, or click the teal bar to confirm placement.',
    description: 'Insert each element into its correct position within the growing sorted prefix.',
  },
  quick: {
    name: 'Quick Sort',
    rule: 'Rule: click blue element to move it left (≤ pivot), or click anywhere right of it to skip (> pivot)',
    startMsg: 'Click the blue element to move it left, or click anywhere to its right to skip.',
    description: 'Partition the array around a pivot: left side ≤ pivot, right side > pivot.',
  },
  merge: {
    name: 'Merge Sort',
    rule: 'Rule: click the smaller of the two highlighted candidates to build the merged sequence',
    startMsg: 'Click the smaller of the two highlighted bars.',
    description: 'Merge adjacent sorted segments by always picking the smaller front element.',
  },
  counting: {
    name: 'Counting Sort',
    rule: 'Rule: count each bar into its value bucket, then drain buckets 1→5 left-to-right to reconstruct',
    startMsg: 'Click a bar to select it, then click its matching bucket.',
    description: 'Count element frequencies into buckets, then reconstruct in order.',
  },
};

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function isSorted(arr) {
  for (let i = 0; i < arr.length - 1; i++) if (arr[i] > arr[i + 1]) return false;
  return true;
}

export function freshArray() {
  let arr;
  do {
    arr = shuffle([...Array(N)].map((_, i) => i + 1));
  } while (isSorted(arr));
  return arr;
}

export function freshCountingArray() {
  let arr;
  do {
    arr = Array.from({ length: N }, () => Math.floor(Math.random() * COUNTING_MAX) + 1);
  } while (isSorted(arr));
  return arr;
}

export const INITIAL_GAME_STATE = {
  algo: 'bubble',
  arr: [],
  score: 0,
  mistakes: 0,
  totalSwaps: 0,
  message: { text: '—', type: 'info' },
  won: false,
  // bubble
  bSelected: -1,
  bSortedCount: 0,
  // selection
  sPhase: 'find-min',
  sSortedCount: 0,
  sCurrentMin: -1,
  // insertion
  iSortedCount: 1,
  iPos: 1,
  // quick sort
  qStack: [],
  qLo: -1,
  qHi: -1,
  qI: -1,
  qJ: -1,
  qFinalPos: [],
  // merge sort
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
  // counting sort
  csPhase: 'count',
  csSelected: -1,
  csBuckets: [],      // count per value-bucket, built during count phase, drained during reconstruct
  csPlaced: [],
  csReconNext: 0,
};
