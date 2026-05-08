import { N } from '../store/initialState';
import { getBubbleBarState } from '../algorithms/bubble';
import { getSelectionBarState } from '../algorithms/selection';
import { getInsertionBarState } from '../algorithms/insertion';
import { getQuickBarState } from '../algorithms/quicksort';
import { getMergeBarState, getMergeDisplayValue } from '../algorithms/mergesort';

const BAR_COLORS = {
  // shared / sorting generics
  sorted:       '#639922',
  normal:       '#888780',
  // bubble + insertion
  selected:     '#1D9E75',
  candidate:    '#1D9E75',
  ins_current:  '#185FA5',
  // selection
  target:       '#185FA5',
  scanning:     '#BA7517',
  // quick sort
  qs_pivot:     '#BA7517',
  qs_current:   '#185FA5',
  qs_less:      '#1D9E75',
  qs_greater:   '#5a5050',
  qs_unseen:    '#888780',
  qs_inactive:  '#3a3a38',
  // merge sort
  ms_l_ptr:     '#185FA5',
  ms_r_ptr:     '#1D9E75',
  ms_left:      '#1B4472',
  ms_right:     '#1A5940',
  ms_done:      '#4a7a30',
  ms_inactive:  '#2e2e2c',
};

function getBarState(i, state) {
  switch (state.algo) {
    case 'bubble':    return getBubbleBarState(i, state);
    case 'selection': return getSelectionBarState(i, state);
    case 'insertion': return getInsertionBarState(i, state);
    case 'quick':     return getQuickBarState(i, state);
    case 'merge':     return getMergeBarState(i, state);
    default:          return 'normal';
  }
}

function getDisplayValue(i, state) {
  if (state.algo === 'merge') return getMergeDisplayValue(i, state.arr, state);
  return state.arr[i];
}

export default function BarsDisplay({ state, onBarClick }) {
  const isSortedBar = (s) => s === 'sorted' || s === 'ms_done';
  const isInactive = (s) => s === 'qs_inactive' || s === 'ms_inactive';

  return (
    <div
      className="flex items-end w-full justify-center px-1 select-none"
      style={{ height: '140px', gap: '6px' }}
    >
      {state.arr.map((_, i) => {
        const barState = getBarState(i, state);
        const displayVal = getDisplayValue(i, state);
        const barHeightPx = Math.round((displayVal / N) * 108);
        const color = BAR_COLORS[barState] ?? BAR_COLORS.normal;
        const nonInteractive = isSortedBar(barState) || isInactive(barState);

        return (
          <div
            key={i}
            onClick={() => onBarClick(i)}
            className={`flex flex-col items-center transition-transform duration-100 ${
              nonInteractive ? 'cursor-default' : 'cursor-pointer hover:-translate-y-1'
            }`}
            style={{ flex: 1, maxWidth: '60px', gap: '4px' }}
          >
            <div
              className="w-full rounded-t-sm transition-all duration-200"
              style={{ height: `${barHeightPx}px`, background: color }}
            />
            <span
              className="text-xs font-medium"
              style={{ color: isInactive(barState) ? '#555' : '#94a3b8' }}
            >
              {displayVal}
            </span>
          </div>
        );
      })}
    </div>
  );
}
