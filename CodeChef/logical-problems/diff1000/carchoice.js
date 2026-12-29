// Car Choice
// difficulty rating: 861
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/CARCHOICE

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const chunks = count => list => Array.from(
    { length: Math.ceil(list.length / count) },
    (_, i) => list.slice(i * count, (i + 1) * count));
const zipWith = func => ([listA, listB]) => Array.from(
    { length: Math.min(listA.length, listB.length) },
    (_, i) => func(listA[i], listB[i]));
const spread = func => list => func(...list);
const compare = (a, b) => (a < b) ? -1 : (a > b) ? 1 : 0;
const print = s => console.log(s);

const fuelCost = (range, cost) => cost / range;

tail(input)
    .map(parse(asInt))
    .map(chunks(2))
    .map(zipWith(fuelCost))
    .map(spread(compare))
    .map(print);

