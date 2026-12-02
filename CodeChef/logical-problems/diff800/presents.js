// Presents for Cheffina
// difficulty rating: 757
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/PRESENTS

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const print = s => console.log(s);

const budget = target => target - Math.floor(target / 5);

tail(input)
    .map(asInt)
    .map(budget)
    .map(print);
