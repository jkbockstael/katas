// Grade the Steel
// difficulty rating: 900
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/FLOW014

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asFloat = s => Number(s);
const parse = func => line => line.split(' ').map(func);
const spread = func => list => func(...list);
const map = func => list => list.map(func);
const asString = list => list.join('');
const project = map => x => map[`${x}`];
const print = s => console.log(s);

const evaluate = (hardness, carbon, strength) =>
    [(hardness > 50), (carbon < 0.7), (strength > 5600)];

const asBit = bool => bool ? 1 : 0;

const asGrade = project({
    '111': 10,
    '110':  9,
    '011':  8,
    '101':  7,
    '100':  6,
    '010':  6,
    '001':  6,
    '000':  5,
    });

tail(input)
    .map(parse(asFloat))
    .map(spread(evaluate))
    .map(map(asBit))
    .map(asString)
    .map(asGrade)
    .map(print);

