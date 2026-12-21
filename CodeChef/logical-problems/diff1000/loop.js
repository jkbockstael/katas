// Circular Track
// difficulty rating: 838
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/LOOP

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const parseAsInts = parse(asInt);
const abs = n => Math.abs(n);
const spread = func => list => func(...list);
const print = s => console.log(s);

const distance = (start, destination, points) =>
    (abs(destination - start) > (points / 2))
    ? (points - abs(destination - start))
    : abs(destination - start);

tail(input)
    .map(parseAsInts)
    .map(spread(distance))
    .map(print);

