import { shuffle } from '../store/initialState';

// Same target-output mechanic as stack but FIFO.
// Player enqueues (adds to back) and dequeues (removes from front).
// FIFO means items always dequeue in the order they were enqueued — very different feel from stack.

export const QUEUE_N = 5;

export function generateQueuePuzzle() {
  const input = shuffle(Array.from({ length: 9 }, (_, i) => i + 1)).slice(0, QUEUE_N);
  let idx = 0, queue = [];
  const output = [];

  while (idx < input.length || queue.length > 0) {
    const canEnq = idx < input.length;
    const canDeq = queue.length > 0;
    const doEnq  = !canDeq || (canEnq && Math.random() < 0.5);

    if (doEnq) queue.push(input[idx++]);
    else        output.push(queue.shift());
  }

  return { input, target: output };
}

export function startQueue() {
  return generateQueuePuzzle();
}

export function handleQueueEnqueue(state) {
  const { qInput, qQueue, totalOps } = state;
  if (qInput.length === 0) {
    return { ...state, message: { text: 'Nothing left to enqueue.', type: 'bad' } };
  }
  const val = qInput[0];
  return {
    ...state,
    qInput:   qInput.slice(1),
    qQueue:   [...qQueue, val],
    totalOps: totalOps + 1,
    message:  { text: `Enqueued ${val} at the back.`, type: 'info' },
  };
}

export function handleQueueDequeue(state) {
  const { qQueue, qOutput, qTarget, score, mistakes, totalOps } = state;
  if (qQueue.length === 0) {
    return { ...state, message: { text: 'Queue is empty — enqueue first.', type: 'bad' } };
  }
  const front  = qQueue[0];
  const needed = qTarget[qOutput.length];

  if (front !== needed) {
    return {
      ...state,
      mistakes: mistakes + 1,
      message:  { text: `Target needs ${needed} next, but front is ${front}. Enqueue more before dequeuing.`, type: 'bad' },
    };
  }

  const newOutput = [...qOutput, front];
  const won = newOutput.length === qTarget.length;

  return {
    ...state,
    qQueue:   qQueue.slice(1),
    qOutput:  newOutput,
    score:    score + 10 + (won ? 50 : 0),
    totalOps: totalOps + 1,
    won,
    message:  won
      ? { text: `Dequeued ${front}. Output complete! +50 bonus!`, type: 'good' }
      : { text: `Dequeued ${front}. ${qTarget.length - newOutput.length} more to go.`, type: 'good' },
  };
}

export function getQueueHint(qInput, qQueue, qOutput, qTarget) {
  const needed = qTarget[qOutput.length];
  if (needed === undefined) return { text: 'All done!', type: 'good' };
  const front = qQueue.length > 0 ? qQueue[0] : null;
  if (front === needed)
    return { text: `Hint: Dequeue — front (${front}) matches the next target value.`, type: 'info' };
  if (qInput.length > 0)
    return { text: `Hint: Enqueue ${qInput[0]} — need ${needed} next but front is ${front ?? 'nothing'}.`, type: 'info' };
  return { text: `Hint: You need ${needed} but front is ${front} — you may be stuck. Start a new round.`, type: 'info' };
}
