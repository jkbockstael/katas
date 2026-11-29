// Chef Fantasy 11
// difficulty rating: 739
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/FIZZBUZZ2303

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const print = s => console.log(s);

const possibleChoices = n => n * (n - 1);

tail(input)
    .map(asInt)
    .map(possibleChoices)
    .map(print);
