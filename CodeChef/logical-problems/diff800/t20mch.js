// Possible Victory
// difficulty rating: 769
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/T20MCH

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const parseAsInts = parse(asInt);
const spread = func => list => func(...list);
const asYesNo = bool => bool ? 'YES' : 'NO';
const print = s => console.log(s);

const canWin = (aScore, bOvers, bRuns) => 
    (((20 - bOvers) * 6 * 6 + bRuns) > aScore);

input
    .map(parseAsInts)
    .map(spread(canWin))
    .map(asYesNo)
    .map(print);
