import { useReducer, useEffect, useRef, useState } from 'react';
import { dsReducer } from '../ds/dsReducer';
import { INITIAL_DS_STATE, DS_META } from '../ds/dsInitialState';
import DSTabs from './DSTabs';
import StatsBar from './StatsBar';
import SLLDisplay from './SLLDisplay';
import StackDisplay from './StackDisplay';
import BSTDisplay from './BSTDisplay';
import BFSDisplay from './BFSDisplay';

const MSG_CLASS = {
  info: 'text-slate-400',
  good: 'text-emerald-400',
  bad:  'text-red-400',
};

export default function DSGameArena({ initialDS, onHome }) {
  const [state, dispatch] = useReducer(dsReducer, {
    ...INITIAL_DS_STATE,
    ds: initialDS,
  });

  const prevMistakesRef = useRef(0);
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    dispatch({ type: 'START_DS' });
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

  useEffect(() => {
    if (!state.won) return;
    const t = setTimeout(() => dispatch({ type: 'START_DS' }), 1600);
    return () => clearTimeout(t);
  }, [state.won]);

  const meta = DS_META[state.ds];

  function renderDisplay() {
    if (state.ds === 'sll') {
      return (
        <SLLDisplay
          state={state}
          onSLLClick={(clicked) => dispatch({ type: 'SLL_CLICK', clicked })}
          onSLLNext={() => dispatch({ type: 'SLL_NEXT' })}
          onSLLInsert={() => dispatch({ type: 'SLL_INSERT_AT' })}
          onSLLReset={() => dispatch({ type: 'SLL_RESET_TRAVERSE' })}
        />
      );
    }
    if (state.ds === 'stack') {
      return (
        <StackDisplay
          state={state}
          onPush={() => dispatch({ type: 'STACK_PUSH' })}
          onPop={() => dispatch({ type: 'STACK_POP' })}
        />
      );
    }
    if (state.ds === 'bst') {
      return (
        <BSTDisplay
          state={state}
          onLeft={() => dispatch({ type: 'BST_LEFT' })}
          onRight={() => dispatch({ type: 'BST_RIGHT' })}
        />
      );
    }
    if (state.ds === 'bfs') {
      return (
        <BFSDisplay
          state={state}
          onNodeClick={(nodeId) => dispatch({ type: 'BFS_CLICK_NODE', nodeId })}
        />
      );
    }
    return null;
  }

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
              Data Structures
            </p>
          </div>
          <StatsBar
            score={state.score}
            mistakes={state.mistakes}
            totalSwaps={state.totalOps}
            swapsLabel="Ops"
          />
        </div>

        {/* DS tabs */}
        <DSTabs
          current={state.ds}
          onChange={(ds) => dispatch({ type: 'SWITCH_DS', ds })}
        />

        {/* Game arena */}
        <div className={`relative bg-slate-800 rounded-2xl border p-5 flex flex-col items-center gap-4 select-none ${shaking ? 'shake border-red-500' : 'border-slate-700'}`}>

          {/* Rule banner */}
          <div className="text-sm text-slate-400 bg-slate-900/60 border border-slate-700 rounded-lg px-4 py-1.5 text-center w-full">
            {meta.rule}
          </div>

          {/* DS-specific display */}
          {renderDisplay()}

          {/* Win overlay */}
          {state.won && (
            <div className="absolute inset-0 bg-slate-900/90 rounded-2xl flex flex-col items-center justify-center gap-2 z-10 p-6 text-center">
              <div className="text-2xl font-semibold text-emerald-400">Done!</div>
              <div className="text-slate-400 text-sm">+50 bonus points</div>
              <div className="text-slate-600 text-xs mt-1">Starting new round…</div>
            </div>
          )}
        </div>

        {/* Message */}
        <div className={`text-center text-sm min-h-[1.25rem] ${MSG_CLASS[state.message.type]}`}>
          {state.message.text}
        </div>

        {/* Controls */}
        <div className="flex gap-2.5 justify-center flex-wrap pb-4">
          <button
            onClick={() => dispatch({ type: 'START_DS' })}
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
