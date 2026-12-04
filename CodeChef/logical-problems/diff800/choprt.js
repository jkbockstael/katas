// Chef and Operators
// difficulty rating: 520
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/CHOPRT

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
const compare = (a,b) => (a < b) ? -1 : (a > b) ? 1 : 0;
const project = map => x => map[`${x}`];
const print = s => console.log(s);

const asOperator = project({
    '-1': '<',
    '0' : '=',
    '1' : '>',
});

tail(input)
    .map(parseAsInts)
    .map(spread(compare))
    .map(asOperator)
    .map(print);
