// Equal Integers
// difficulty rating: 852
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/INCREAR

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const spread = func => list => func(...list);
const div = d => n => Math.floor(n / d);
const print = s => console.log(s);

const minOperations = (x, y) =>
    (x === y)
    ? 0
    : (y > x)
        ? y - x
        : (x % 2 === y % 2)
            ? (x - y) / 2
            : div(2)(x - y) + 2;

tail(input)
    .map(parse(asInt))
    .map(spread(minOperations))
    .map(print);

