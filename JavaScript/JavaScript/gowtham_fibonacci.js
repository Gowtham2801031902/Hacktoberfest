// gowtham_fibonacci.js
// Prints first N Fibonacci numbers (beginner-friendly)

function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  const seq = [0, 1];
  while (seq.length < n) {
    const last = seq[seq.length - 1];
    const prev = seq[seq.length - 2];
    seq.push(last + prev);
  }
  return seq;
}

// Example: print first 10 Fibonacci numbers
const N = 10;
console.log(`First ${N} Fibonacci numbers:`, fibonacci(N));
