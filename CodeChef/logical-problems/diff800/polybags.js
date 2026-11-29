// Too many items
// difficulty rating: 738
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/POLYBAGS

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const print = s => console.log(s);

const minPolybags = items => Math.ceil(items / 10);

tail(input)
    .map(asInt)
    .map(minPolybags)
    .map(print);
