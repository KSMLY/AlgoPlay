export const DS_META = {
  sll: {
    name: 'Singly Linked List',
    rule: 'Rule: the highlighted node\'s pointer changes — click where it should now point',
  },
  stack: {
    name: 'Stack (LIFO)',
    rule: 'Rule: push and pop to produce the target output sequence — last in, first out',
  },
  bst: {
    name: 'Binary Search Tree',
    rule: 'Rule: at each node go Left if value < node, Right if value > node — insert until placed',
  },
  bfs: {
    name: 'Breadth-First Search',
    rule: 'Rule: always click the front node of the queue — BFS explores level by level',
  },
};

export const DS_CARDS = [
  {
    id: 'sll',
    name: 'Singly Linked List',
    badge: 'Pointers',
    description: 'Navigate pointer changes for insertions, deletions, and traversals.',
  },
  {
    id: 'stack',
    name: 'Stack (LIFO)',
    badge: 'Linear',
    description: 'Push and pop to reproduce a target output sequence using last-in-first-out.',
  },
  {
    id: 'bst',
    name: 'Binary Search Tree',
    badge: 'Tree',
    description: 'Insert values by navigating left (smaller) or right (larger) at each node.',
  },
  {
    id: 'bfs',
    name: 'Breadth-First Search',
    badge: 'Graph',
    description: 'Click nodes in BFS order — always dequeue the front of the FIFO queue.',
  },
];

export const INITIAL_DS_STATE = {
  ds: 'sll',
  score: 0,
  mistakes: 0,
  totalOps: 0,
  message: { text: '—', type: 'info' },
  won: false,
  // SLL
  sllList:        [],
  sllOps:         [],
  sllOpIdx:       0,
  sllTraverseStep: 0,
  // Stack
  stInput:  [],
  stStack:  [],
  stOutput: [],
  stTarget: [],
  // BST
  bstNodes:      [],
  bstToInsert:   [],
  bstInsertIdx:  0,
  bstCurrentNode: 0,
  // BFS
  bfsNodes:     [],
  bfsEdges:     [],
  bfsPositions: [],
  bfsAdj:       {},
  bfsSource:    0,
  bfsVisited:   [],
  bfsQueue:     [],
};
