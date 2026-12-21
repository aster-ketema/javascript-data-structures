/**
 * Stack follows LIFO: Last In, First Out.
 */
export class Stack {
  constructor() {
    this.items = [];
  }

  push(value) {
    this.items.push(value);
    return this.size();
  }

 pop() {
    if (this.isEmpty()) {
        throw new Error("Cannot pop from an empty stack.");
    

    return this.items.pop();
}
  }

  peek() {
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
