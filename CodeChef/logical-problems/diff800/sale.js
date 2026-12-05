// Get Lowest Free
// difficulty rating: 778
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/SALE

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const parseAsInts = parse(asInt);
const desc = (a, b) => b - a;
const sort = func => list => list.toSorted(func);
const take = count => list => list.slice(0, count);
const init = list => take(list.length - 1)(list);
const add = (a, b) => a + b;
const sum = list => list.reduce(add, 0);
const print = s => console.log(s);

tail(input)
    .map(parseAsInts)
    .map(sort(desc))
    .map(init)
    .map(sum)
    .map(print);
