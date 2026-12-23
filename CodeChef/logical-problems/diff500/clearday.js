// Clear Day
// difficulty rating: 233
// https://www.codechef.com/practice/course/basic-programming-concepts/DIFF500/problems/CLEARDAY

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const parseAsInts = parse(asInt);
const add = (a, b) => a + b;
const sum = list => list.reduce(add, 0);
const abs = n => Math.abs(n);
const print = s => console.log(s);

const removeFrom = n => x => n - x;

input
    .map(parseAsInts)
    .map(sum)
    .map(removeFrom(7))
    .map(print);

