# JavaScript Data Structures Library

A reusable JavaScript library implementing three fundamental data structures: **Stack**, **Queue**, and **Singly Linked List**.

## Features

- Stack using LIFO (Last In, First Out).
- Queue using FIFO (First In, First Out).
- Singly linked list with a separate Node class.
- ES module exports from one central entry point.
- No third-party dependencies.

## Requirements

- Node.js (an ES-module-compatible modern version)
- npm

## Installation in this project

```bash
npm install
```

## Run the examples

```bash
npm run demo
```

## Import

Inside this repository:

```javascript
import { Stack, Queue, LinkedList } from "../src/index.js";
```

When consumed as a published/installed package:

```javascript
import { Stack, Queue, LinkedList } from "javascript-data-structures-library";
```

Publishing to the public npm registry is optional for this assignment. The package can also be tested locally from another project using a local folder install, for example `npm install ../javascript-data-structures`.

## Stack

```javascript
const stack = new Stack();
stack.push(10);
stack.push(20);
stack.peek(); // 20
stack.pop(); // 20
stack.size(); // 1
stack.isEmpty(); // false
stack.clear();
```

Methods: `push(value)` adds and returns the new size; `pop()` removes/returns the top value; `peek()` reads the top value; `isEmpty()` checks emptiness; `size()` returns count; `clear()` empties the stack. - `pop()` – Removes and returns the top element. Throws an error if the stack is empty.

## Queue

```javascript
const queue = new Queue();
queue.enqueue("A");
queue.enqueue("B");
queue.front(); // "A"
queue.rear(); // "B"
queue.dequeue(); // "A"
queue.size(); // 1
queue.clear();
```

Methods: `enqueue(value)` adds and returns the new size; `dequeue()` removes/returns the first value; `front()` reads the first value; `rear()` reads the last value; `isEmpty()` checks emptiness; `size()` returns count; `clear()` empties the queue. `dequeue()`, `front()`, and `rear()` return `undefined` when unavailable.- `toArray()` – Returns a copy of all queue elements as an array.- `dequeue()` – Removes and returns the front element. Throws an error if the queue is empty.

## Linked List

```javascript
const list = new LinkedList();
list.append(10);
list.prepend(5);
list.insertAt(1, 7);
list.toArray(); // [5, 7, 10]
list.get(1); // 7
list.find(10); // { node, index }
list.remove(7); // true
list.removeAt(0); // 5
list.size(); // 1
list.clear();
```

Methods: `append(value)` adds to end; `prepend(value)` adds to beginning; `insertAt(index, value)` inserts at an index from `0` through `size`; `remove(value)` removes the first matching value and returns true/false; `removeAt(index)` removes and returns the value; `find(value)` returns `{ node, index }` or `null`; `get(index)` returns a value; `size()` returns node count; `isEmpty()` checks emptiness; `clear()` empties the list; `toArray()` returns all values as an array.

## License

MIT. See [LICENSE](./LICENSE).
