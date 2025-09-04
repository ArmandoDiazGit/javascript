/* Stack */

// functions: push, pop, peek, length

let letters = []; //this is a stack
let word = "racecar";
let reversedWord = "";

// put letters of words into stack
for (let i = 0; i < word.length; i++) {
  letters.push(word[i]);
}

// pop off the sctack in revers order
for (let i = 0; i < word.length; i++) {
  reversedWord += letters.pop();
}

if (reversedWord === word) {
  console.log(word + " is a palindrome");
} else {
  console.log(word + " is not a palindrome");
}

// creates a stack
class Stack {
  constructor() {
    this.count = 0;
    this.storage = {};
  }

  // adds a value onto the end of the stack
  push(value) {
    this.storage[this.count] = value;
    this.count++;
  }

  // removes and returns the value at the end of the stack
  pop() {
    if (this.count === 0) {
      return undefined;
    }

    this.count--;
    const result = this.storage[this.count];
    delete this.storage[this.count];
    return result;
  }

  size() {
    return this.count;
  }

  //returns the value at the end of the stack
  peek() {
    return this.storage[this.count - 1];
  }
}

const myStack = new Stack();
myStack.push(1);
myStack.push(2);
// console.log(myStack.peek());
// console.log(myStack.pop());
// console.log(myStack.peek());
myStack.push("Gancito");
// console.log(myStack.size());
// console.log(myStack.peek());
// console.log(myStack.pop());
// console.log(myStack.peek());

/* Sets */
class mySet {
  constructor() {
    // collection will hold the set
    this.collection = [];
  }

  // this method will check for the presence of an element and return true or false
  has(element) {
    return this.collection.indexOf(element) !== -1;
  }

  // this method will return all the values in the set
  values() {
    return this.collection;
  }

  // this method will add an element to the set
  add(element) {
    if (!this.has(element)) {
      this.collection.push(element);
      return true;
    }
    return false;
  }

  // this method will remove an element from a set
  remove(element) {
    if (has(element)) {
      const index = collection.indexOf(element);
      collection.splice(index, 1);
      return true;
    }
    return false;
  }

  // this method will return the size of the collection
  size() {
    return collection.length;
  }

  // this method will return the union of two sets
  union(secondSet) {
    const unionSet = new mySet();
    const firstSet = values();
    const secondSet = secondSet.values();

    firstSet.forEach((element) => {
      unionSet.add(element);
    });
    secondSet.forEach((element) => {
      unionSet.add(element);
    });
    return unionSet;
  }

  // this method will return the intersection of two sets as a new set
  intersection(otherset) {
    const intersectionSet = new mySet();
    const firstSet = this.values();

    firstSet.forEach((element) => {
      if (otherset.has(element)) {
        intersectionSet.add(element);
      }
    });
    return intersectionSet;
  }

  // this method will return the difference of two sets as a new set
  difference(secondSet) {
    const differenceSet = new mySet();
    const firstSet = this.values();
    const secondSet = secondSet.values();

    firstSet.forEach((element) => {
      if (!secondSet.has(element)) {
        differenceSet.add(element);
      }
    });
    return differenceSet;
  }

  // this method will test if the set is a subset of a different set
  subset(otherset) {
    const firstSet = this.values();
    return firstSet.every((element) => {
      return otherset.has(element);
    });
  }
}

/* Queue */

class Queue {
  constructor() {
    this.collection = [];
  }

  print() {
    console.log(this.collection);
  }

  enqueue(element) {
    this.collection.push(element);
  }

  dequeue() {
    return this.collection.shift();
  }

  front() {
    return this.collection[0];
  }

  size() {
    return this.collection.length;
  }

  isEmpty() {
    return this.collection.length === 0;
  }
}
