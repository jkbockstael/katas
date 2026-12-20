// Melt Gold
// difficulty rating: 835
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/MELTGOLD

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

const timeToHeatRec = (target, starting, elapsed) =>
    (starting >= target)
    ? elapsed
    : timeToHeatRec(target, starting + elapsed + 1, elapsed + 1);

const timeToHeat = (target, starting) => timeToHeatRec(target, starting, 0);

tail(input)
    .map(parseAsInts)
    .map(spread(timeToHeat))
    .map(print)

