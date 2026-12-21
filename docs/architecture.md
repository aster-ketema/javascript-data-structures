# Architecture

## Overview
This project is a reusable JavaScript library containing three data structures: Stack, Queue, and a singly linked list. It uses ES modules and classes.

## Directory and file responsibilities
- `src/stack/Stack.js`: Stack class and LIFO operations.
- `src/queue/Queue.js`: Queue class and FIFO operations.
- `src/linked-list/Node.js`: Node class; each node stores `value` and `next`.
- `src/linked-list/LinkedList.js`: Singly linked list operations.
- `src/index.js`: Central public entry point that exports the classes.
- `examples/usage.js`: Runnable examples of the public API.
- `docs/architecture.md`: This architecture document.
- `README.md`: Installation, API and usage documentation.
- `package.json`: Package metadata, ES module configuration, entry point and npm scripts.

## How the data structures work
- Stack stores values in an array. `push` adds to the end and `pop` removes from the end, implementing LIFO.
- Queue stores values in an array. `enqueue` adds to the end and `dequeue` removes from the front, implementing FIFO.
- LinkedList stores nodes. Each node points to the next node; the list tracks its `head` and `length`.

## Public interface
`src/index.js` exports `Stack`, `Queue`, `Node`, and `LinkedList`. The package entry point in `package.json` points to this file, allowing consumers to import the public classes from one place.

## Design decisions
Each structure has its own file and class to keep responsibilities separate. The linked list uses a separate Node class. No third-party data-structure library is used. Invalid linked-list insertion indexes throw a `RangeError`; `get` and `removeAt` return `undefined` for invalid indexes. Empty Stack/Queue removal or access returns `undefined`.
