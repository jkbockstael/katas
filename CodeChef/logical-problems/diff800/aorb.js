// A or B
// difficulty rating: 728
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/AORB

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
const print = s => console.log(s);

const obtainablePoints = (timeA, timeB) => ([
    500 - (2 * timeA) + 1000 - (4 * (timeA + timeB)),
    1000 - (4 * timeB) + 500 - (2 * (timeB + timeA)),
])
const max2 = (a, b) => (a > b) ? a : b;

tail(input)
    .map(parseAsInts)
    .map(spread(obtainablePoints))
    .map(spread(max2))
    .map(print);
