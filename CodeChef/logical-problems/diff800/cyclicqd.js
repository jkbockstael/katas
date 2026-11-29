// Cyclic Quadrilateral
// difficulty rating: 735
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/CYCLICQD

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
const asYesNo = bool => bool ? 'YES' : 'NO';
const print = s => console.log(s);

const isCyclicQuadrilateral = (a, b, c, d) =>
    (a + c === 180) && (b + d === 180);

tail(input)
    .map(parseAsInts)
    .map(spread(isCyclicQuadrilateral))
    .map(asYesNo)
    .map(print);
