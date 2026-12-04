// Mutated Minions
// difficulty rating: 970
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/CHN15A

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const chunks = count => list => Array.from(
    { length: Math.ceil(list.length / count) },
    (_, i) => list.slice(i * count, (i + 1) * count));
const map = func => list => list.map(func);
const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const parseAsInts = parse(asInt);
const spread = func => list => func(...list);
const filter = func => list => list.filter(func);
const count = list => list.length;
const print = s => console.log(s);

const mutate = ([_, k], minions) => minions.map(x => x + k);
const multipleOf = n => x => x % n === 0;

chunks(2)(tail(input))
    .map(map(parseAsInts))
    .map(spread(mutate))
    .map(filter(multipleOf(7)))
    .map(count)
    .map(print);
