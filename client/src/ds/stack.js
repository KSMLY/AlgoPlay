import { shuffle } from '../store/initialState';

// Player is given an input sequence and a target output sequence.
// They must push and pop to reproduce the target in LIFO order.
// Wrong pop = mistake + undone (so they can retry after thinking).

export const STACK_N = 5;

export function generateStackPuzzle() {
  const input = shuffle(Array.from({ length: 9 }, (_, i) => i + 1)).slice(0, STACK_N);
  let idx = 0, stack = [];
  const output = [];

  while (idx < input.length || stack.length > 0) {
    const canPush = idx < input.length;
    const canPop  = stack.length > 0;
    const doPush  = !canPop || (canPush && Math.random() < 0.5);

    if (doPush) stack.push(input[idx++]);
    else        output.push(stack.pop());
  }

  return { input, target: output };
}

export function startStack() {
  return generateStackPuzzle();
}

export function handleStackPush(state) {
  const { stInput, stStack, totalOps } = state;
  if (stInput.length === 0) {
    return { ...state, message: { text: 'Nothing left to push.', type: 'bad' } };
  }
  const val = stInput[0];
  return {
    ...state,
    stInput:  stInput.slice(1),
    stStack:  [...stStack, val],
    totalOps: totalOps + 1,
    message:  { text: `Pushed ${val}. Top is now ${val}.`, type: 'info' },
  };
}

export function handleStackPop(state) {
  const { stStack, stOutput, stTarget, score, mistakes, totalOps } = state;
  if (stStack.length === 0) {
    return { ...state, message: { text: 'Stack is empty — push first.', type: 'bad' } };
  }
  const top    = stStack[stStack.length - 1];
  const needed = stTarget[stOutput.length];

  if (top !== needed) {
    return {
      ...state,
      mistakes: mistakes + 1,
      message:  { text: `Target needs ${needed} next, but top is ${top}. Push more before popping.`, type: 'bad' },
    };
  }

  const newOutput = [...stOutput, top];
  const won = newOutput.length === stTarget.length;

  return {
    ...state,
    stStack:  stStack.slice(0, -1),
    stOutput: newOutput,
    score:    score + 10 + (won ? 50 : 0),
    totalOps: totalOps + 1,
    won,
    message:  won
      ? { text: `Popped ${top}. Output complete! +50 bonus!`, type: 'good' }
      : { text: `Popped ${top}. ${stTarget.length - newOutput.length} more to go.`, type: 'good' },
  };
}

export function getStackHint(stInput, stStack, stOutput, stTarget) {
  const needed = stTarget[stOutput.length];
  if (needed === undefined) return { text: 'All done!', type: 'good' };
  const top = stStack.length > 0 ? stStack[stStack.length - 1] : null;
  if (top === needed)
    return { text: `Hint: Pop — top (${top}) matches the next target value.`, type: 'info' };
  if (stInput.length > 0)
    return { text: `Hint: Push ${stInput[0]} — need ${needed} next but top is ${top ?? 'nothing'}.`, type: 'info' };
  return { text: `Hint: You need ${needed} but top is ${top} — you may be stuck. Start a new round.`, type: 'info' };
}
