// Saving Taxes
// difficulty rating: 252
// https://www.codechef.com/practice/course/basic-programming-concepts/DIFF500/problems/TAXSAVING

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const parseAsInts = parse(asInt);
const sub = (a, b) => a - b;
const diff = list => list.reduce(sub);
const print = s => console.log(s);

tail(input)
    .map(parseAsInts)
    .map(diff)
    .map(print);

