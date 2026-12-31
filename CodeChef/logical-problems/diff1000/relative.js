// Relativity
// difficulty rating: 872
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/RELATIVE

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const spread = func => list => func(...list);
const print = s => console.log(s);

const minHeight = (g, c) => ((c * c) / (2 * g));

tail(input)
    .map(parse(asInt))
    .map(spread(minHeight))
    .map(print);

