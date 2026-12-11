// Primality Test
// difficulty rating: 850
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/PRB01

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const asYesNo = bool => bool ? 'YES' : 'NO';
const print = s => console.log(s);

const isPrimeRecursive = (n, x) =>
(n % x === 0)
    ? false
    : (x * x > n)
        ? true
        : isPrimeRecursive(n, x + 2);

const isPrime = n =>
    (n < 2)
    ? false
    : (n === 2 || n === 3)
        ? true
        : (n % 2 === 0)
            ? false
            : isPrimeRecursive(n, 3);

tail(input)
    .map(asInt)
    .map(isPrime)
    .map(asYesNo)
    .map(print);
