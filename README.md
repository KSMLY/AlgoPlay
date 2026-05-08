# AlgoPlay

An interactive browser-based game for learning and practicing core Data Structures and Algorithms. Instead of reading about algorithms, you perform each step yourself — making decisions, getting immediate feedback, and building intuition through play.

## Features

**Sorting Algorithms**
- Bubble Sort, Selection Sort, Insertion Sort
- Quick Sort, Merge Sort, Counting Sort

**Data Structures & Graph Algorithms**
- Singly Linked List (insert, delete, traverse)
- Stack — LIFO push/pop puzzle
- Binary Search Tree — guided insertion
- Breadth-First Search — FIFO queue traversal on a random graph

Every game includes a hint system, per-round scoring (+10 per correct step, +50 on completion), and a mistake counter with visual feedback.

---

## Requirements

- [Node.js](https://nodejs.org/) v18 or higher
- npm (bundled with Node.js)
- A modern browser (Chrome, Firefox, Safari, Edge)

---

## Running the Project

### 1. Install dependencies

```bash
cd client
npm install
```

### 2. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Running on a Local Network (phone / other devices)

To access the app from another device on the same Wi-Fi network:

```bash
npm run dev -- --host
```

Vite will print a **Network** address (e.g. `http://192.168.x.x:5173`). Open that address on any device on the same network. A QR code will appear on the AlgoPlay home screen — scan it to open directly on a phone.

---

## Production Build

To build and serve an optimised production bundle:

```bash
npm run build        # compiles to client/dist/
npm run preview      # serves the built app locally
```

To serve the production build on the local network:

```bash
npm run preview -- --host
```

> For a quick local demo the development server (`npm run dev`) is simpler and works just as well.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [React 18](https://react.dev/) | UI components and state |
| [Vite 5](https://vitejs.dev/) | Dev server and bundler |
| [Tailwind CSS 3](https://tailwindcss.com/) | Styling |
| [qrcode.react](https://github.com/zpao/qrcode.react) | Network QR code |
