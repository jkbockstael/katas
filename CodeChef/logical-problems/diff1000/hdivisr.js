// Highest Divisor
// difficulty rating: 860
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/HDIVISR

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const asInt = s => parseInt(s);
const print = s => console.log(s);

const highestDivisor = limit => n =>
    (n % limit === 0)
    ? limit
    : highestDivisor(limit - 1)(n);

input
    .map(asInt)
    .map(highestDivisor(10))
    .map(print);

