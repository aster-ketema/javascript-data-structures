// Demonstration of the public library interface.
import { Stack, Queue, LinkedList } from "../src/index.js";

console.log("=== STACK (LIFO) ===");
const stack = new Stack();
stack.push("A");
stack.push("B");
stack.push("C");
console.log("Top:", stack.peek());        // C
console.log("Removed:", stack.pop());    // C
console.log("Size:", stack.size());      // 2
console.log("Empty?", stack.isEmpty());  // false
stack.clear();
console.log("Stack elements:", stack.toArray());

console.log("After clear:", stack.size()); // 0
try {
    stack.pop();
} catch (error) {
    console.log(error.message);
}
console.log("\n=== QUEUE (FIFO) ===");
const queue = new Queue();
queue.enqueue("A");
queue.enqueue("B");
queue.enqueue("C");
console.log("Front:", queue.front());       // A
console.log("Rear:", queue.rear());         // C
console.log("Removed:", queue.dequeue());   // A
console.log("Size:", queue.size());  
console.log("Queue elements:", queue.toArray());       // 2
queue.clear();
console.log("Empty after clear?", queue.isEmpty()); // true
console.log("\nTesting Queue error handling:");

try {
    const emptyQueue = new Queue();
    emptyQueue.dequeue();
} catch (error) {
    console.log("Queue Error:", error.message);
}
console.log("\n=== LINKED LIST ===");
const list = new LinkedList();
list.append(10);
list.append(30);
list.prepend(5);
list.insertAt(2, 20);
console.log("List:", list.toArray());        // [5, 10, 20, 30]
console.log("Get index 2:", list.get(2));    // 20
console.log("Find 30:", list.find(30));      // object with node and index
console.log("Remove value 10:", list.remove(10)); // true
console.log("Remove index 0:", list.removeAt(0)); // 5
console.log("List now:", list.toArray());    // [20, 30]
console.log("Size:", list.size());           // 2
list.clear();
console.log("After clear:", list.toArray()); // []
