// Equalizing Numbers
// difficulty rating: 823
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/EQLZING

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const parseAsInts = parse(asInt);
const map = func => list => list.map(func);
const sub = (a, b) => a - b;
const diff = list => list.reduce(sub);
const abs = n => Math.abs(n);
const even = n => n % 2 === 0;
const asYesNo = bool => bool ? 'YES' : 'NO';
const print = s => console.log(s);

tail(input)
    .map(parseAsInts)
    .map(diff)
    .map(abs)
    .map(even)
    .map(asYesNo)
    .map(print);

