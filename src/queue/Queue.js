/**
 * Queue follows FIFO: First In, First Out.
 */
export class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(value) {
    this.items.push(value);
    return this.size();
  }

  dequeue() {
    if (this.isEmpty()) {
        throw new Error("Cannot dequeue from an empty queue.");
    }

    return this.items.shift();
}
  front() {
    return this.items[0];
  }

  rear() {
    return this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }
toArray() {
    return [...this.items];
}
  clear() {
    this.items = [];
  }
}
