import { useReducer, useEffect, useRef, useState } from 'react';
import { gameReducer } from '../store/gameReducer';
import { INITIAL_GAME_STATE, ALGO_META } from '../store/initialState';
import AlgoTabs from './AlgoTabs';
import BarsDisplay from './BarsDisplay';
import MergeSortDisplay from './MergeSortDisplay';
import CountingSortDisplay from './CountingSortDisplay';
import StatsBar from './StatsBar';
import Legend from './Legend';

const MSG_CLASS = {
  info: 'text-slate-400',
  good: 'text-emerald-400',
  bad:  'text-red-400',
};

export default function GameArena({ initialAlgo, onHome }) {
  const [state, dispatch] = useReducer(gameReducer, {
    ...INITIAL_GAME_STATE,
    algo: initialAlgo,
  });

  const prevMistakesRef = useRef(0);
  const [shaking, setShaking] = useState(false);

  // Start game on mount
  useEffect(() => {
    dispatch({ type: 'START_GAME' });
  }, []);

  useEffect(() => {
    if (state.mistakes > prevMistakesRef.current) {
      setShaking(true);
      const t = setTimeout(() => setShaking(false), 400);
      prevMistakesRef.current = state.mistakes;
      return () => clearTimeout(t);
    }
    prevMistakesRef.current = state.mistakes;
  }, [state.mistakes]);

  // Auto-restart 1.6 s after win — matches original behaviour
  useEffect(() => {
    if (!state.won) return;
    const t = setTimeout(() => dispatch({ type: 'START_GAME' }), 1600);
    return () => clearTimeout(t);
  }, [state.won]);

  const meta = ALGO_META[state.algo];

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col p-4 sm:p-6">
      <div className="w-full max-w-xl mx-auto flex flex-col gap-4">

        {/* Header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-3">
              <button
                onClick={onHome}
                className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
              >
                ← Back
              </button>
              <h1 className="text-xl font-semibold text-slate-100 font-orbitron">AlgoPlay</h1>
            </div>
            <p className="text-sm text-slate-500 mt-0.5 ml-[3.25rem]">
              Follow the algorithm rules to sort
            </p>
          </div>
          <StatsBar
            score={state.score}
            mistakes={state.mistakes}
            totalSwaps={state.totalSwaps}
          />
        </div>

        {/* Algorithm tabs */}
        <AlgoTabs
          current={state.algo}
          onChange={(algo) => dispatch({ type: 'SWITCH_ALGO', algo })}
        />

        {/* Game arena */}
        <div className={`relative bg-slate-800 rounded-2xl border p-5 flex flex-col items-center gap-4 select-none ${shaking ? 'shake border-red-500' : 'border-slate-700'}`}>

          {/* Rule banner */}
          <div className="text-sm text-slate-400 bg-slate-900/60 border border-slate-700 rounded-lg px-4 py-1.5 text-center w-full">
            {meta.rule}
          </div>

          {/* Bars / algo-specific display */}
          {state.arr.length > 0 && (() => {
            const barClick = (i) => dispatch({ type: 'CLICK_BAR', index: i });
            const bucketClick = (b) => dispatch({ type: 'CLICK_BUCKET', bucketIdx: b });
            if (state.algo === 'merge')    return <MergeSortDisplay state={state} onBarClick={barClick} />;
            if (state.algo === 'counting') return <CountingSortDisplay state={state} onBarClick={barClick} onBucketClick={bucketClick} />;
            return <BarsDisplay state={state} onBarClick={barClick} />;
          })()}

          {/* Win overlay */}
          {state.won && (
            <div className="absolute inset-0 bg-slate-900/90 rounded-2xl flex flex-col items-center justify-center gap-2 z-10 p-6 text-center">
              <div className="text-2xl font-semibold text-emerald-400">Sorted!</div>
              <div className="text-slate-400 text-sm">+50 bonus points</div>
              <div className="text-slate-600 text-xs mt-1">Starting new round…</div>
            </div>
          )}
        </div>

        {/* Legend */}
        <Legend algo={state.algo} />

        {/* Message */}
        <div className={`text-center text-sm min-h-[1.25rem] ${MSG_CLASS[state.message.type]}`}>
          {state.message.text}
        </div>

        {/* Controls */}
        <div className="flex gap-2.5 justify-center flex-wrap pb-4">
          <button
            onClick={() => dispatch({ type: 'START_GAME' })}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-sm transition-colors"
          >
            New round
          </button>
          <button
            onClick={() => dispatch({ type: 'SHOW_HINT' })}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-sm transition-colors"
          >
            Hint
          </button>
        </div>

      </div>
    </div>
  );
}
