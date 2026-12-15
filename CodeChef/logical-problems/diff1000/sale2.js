// Buy 2 Get 1 Free
// difficulty rating: 821
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/SALE2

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

const budget = (target, cost) => (target - Math.floor(target / 3)) * cost;

tail(input)
    .map(parseAsInts)
    .map(spread(budget))
    .map(print);

