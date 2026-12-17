// Best of N Sets
// difficulty rating: 830
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/BESTOFTENNIS

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const parseAsInts = parse(asInt);
const spread = func => list => func(...list);
const max2 = (a, b) => (a > b) ? a : b;
const print = s => console.log(s);

const multiply = n => x => x * n;
const decrement = n => n - 1;

tail(input)
    .map(parseAsInts)
    .map(spread(max2))
    .map(multiply(2))
    .map(decrement)
    .map(print);

