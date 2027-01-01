// Counting Pretty Numbers
// difficulty rating: 873
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/NUM239

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const mapRight = func => pair => [pair[0], func(pair[1])];
const addTo = n => x => x + n;
const parse = func => line => line.split(' ').map(func);
const withPair = func => list => func(list[0], list[1]);
const filter = func => list => list.filter(func);
const count = list => list.length;
const print = s => console.log(s);

const range = (lower, upper) => Array.from(
    {length: upper - lower},
    (_, i) => lower + i);

const isPretty = n => [2, 3, 9].includes(n % 10);

tail(input)
    .map(parse(asInt))
    .map(mapRight(addTo(1)))
    .map(withPair(range))
    .map(filter(isPretty))
    .map(count)
    .map(print);

