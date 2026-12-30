// Badminton Serves
// difficulty rating: 869
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/BADMINTON

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const print = s => console.log(s);

const rightServes = points => Math.floor(points / 2) + 1;

tail(input)
    .map(asInt)
    .map(rightServes)
    .map(print);

