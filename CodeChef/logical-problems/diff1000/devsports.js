// Devendra and Water Sports
// difficulty rating: 859
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/DEVSPORTS

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const take = count => list => list.slice(0, count);
const mapLeft = func => pair => [func(pair[0]), pair[1]];
const mapRight = func => pair => [pair[0], func(pair[1])];
const add = (a, b) => a + b;
const sub = (a, b) => a - b;
const sum = list => list.reduce(add, 0);
const diff = list => list.reduce(sub);
const spread = func => list => func(...list);
const compare = (a, b) => (a < b) ? -1 : (a > b) ? 1 : 0;
const gte = n => x => x >= n;
const asYesNo = bool => bool ? 'YES' : 'NO';
const print = s => console.log(s);

const splitAt = count  => list => [take(count)(list), drop(count)(list)];

tail(input)
    .map(parse(asInt))
    .map(splitAt(2))
    .map(mapLeft(diff))
    .map(mapRight(sum))
    .map(spread(compare))
    .map(gte(0))
    .map(asYesNo)
    .map(print);

