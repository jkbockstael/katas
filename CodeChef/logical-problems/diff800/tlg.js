// The Lead Game
// difficulty rating: 1190
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/TLG

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const parseAsInts = parse(asInt);
const sub = (a, b) => a - b;
const spread = func => list => func(...list);
const print = s => console.log(s);

const wrap = x => [x];

const cumulativeDiffs = (totals, difference) =>
    [...totals, (totals.at(-1) ?? 0) + difference];

const maxAbs = list => list.reduce((a, b) => 
    (Math.abs(a) > Math.abs(b))
    ? a
    : b
);

const winner = bestLead => [
    (bestLead > 0) ? 1 : 2,
    Math.abs(bestLead)
].join(' ');


wrap(tail(input)
    .map(parseAsInts)
    .map(spread(sub))
    .reduce(cumulativeDiffs, []))
        .map(maxAbs)
        .map(winner)
        .map(print);
