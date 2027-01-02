// Find the Direction
// difficulty rating: 880
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/FACEDIR

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const rem = d => n => n % d;
const project = map => x => map[`${x}`];
const print = s => console.log(s);

const asDirection = project({
    0: 'North',
    1: 'East',
    2: 'South',
    3: 'West',
});

tail(input)
    .map(asInt)
    .map(rem(4))
    .map(asDirection)
    .map(print);

