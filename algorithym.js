// Variables let and const store values in a block scope
// Conditionals if, else make decisions in code
// Loops for, while repeat code blocks
// Functions store reusable blocks of code
// Arrays & Objects stores and organizes data

// find element in a list
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

console.log(linearSearch([1, 2, 3, 4, 5], 5));

// Arrange elements in order
function bubbleSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j+1]] = [arr[j+1], arr[j]]; // swap
      }
    }
  }
  return arr;
}

console.log(bubbleSort([5, 3, 8, 4]));

// A function that calls itself
function factorial(n) {
  if (n === 0) return 1; // base case
  return n * factorial(n - 1); // recursive step
}

console.log(factorial(5)); // 120

// Greedy algorithm to make change with minimum coins
function minCoins(amount, coins) {
  coins.sort((a, b) => b - a); 
  let count = 0;
  for (let coin of coins) {
    while (amount >= coin) {
      amount -= coin;
      count++;
    }
  }
  return count;
}

console.log(minCoins(27, [25, 10, 5, 1]));

//Binary Search: Cut the list in half each time (requires sorted data).
function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

console.log(binarySearch([1, 3, 5, 7, 9], 7)); // 3

// Merge Sort: Divide and conquer.
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  let mid = Math.floor(arr.length / 2);
  let left = mergeSort(arr.slice(0, mid));
  let right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  let result = [], i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return [...result, ...left.slice(i), ...right.slice(j)];
}

console.log(mergeSort([4, 2, 7, 1])); // [1, 2, 4, 7]

// Recursive algorithms solve problems by breaking them into smaller ones.
// Fibonacci sequence
function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}

console.log(fib(6)); // 8

// Check if a string is a palindrome
function isPalindrome(str) {
  let reversed = str.split('').reverse().join('');
  return str === reversed;
}

console.log(isPalindrome("racecar")); // true

// FizzBuzz: Print numbers 1-15, replacing multiples of 3 with "Fizz", multiples of 5 with "Buzz", and multiples of both with "FizzBuzz".
for (let i = 1; i <= 15; i++) {
  if (i % 3 === 0 && i % 5 === 0) console.log("FizzBuzz");
  else if (i % 3 === 0) console.log("Fizz");
  else if (i % 5 === 0) console.log("Buzz");
  else console.log(i);
}

// Reverse a string
function reverseString(str) {
  return str.split('').reverse().join('');
}

console.log(reverseString("hello")); // olleh





