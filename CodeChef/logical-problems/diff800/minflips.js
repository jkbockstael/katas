// Minimum number of Flips
// difficulty rating: 781
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/MINFLIPS

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const chunks = count => list => Array.from(
    { length: Math.ceil(list.length / count) },
    (_, i) => list.slice(i * count, (i + 1) * count));
const second = pair => pair[1];
const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const parseAsInts = parse(asInt);
const add = (a, b) => a + b;
const sum = list => list.reduce(add, 0);
const print = s => console.log(s);

const minFlips = items =>
    (items.length % 2 === 1)
    ? -1
    : Math.abs(sum(items) / 2);

chunks(2)(tail(input))
    .map(second)
    .map(parseAsInts)
    .map(minFlips)
    .map(print);
