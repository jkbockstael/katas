// Which Division
// difficulty rating: 867
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/WHICHDIV

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const print = s => console.log(s);

const division = rating => 
    (rating < 1600)
    ? 3
    : (rating < 2000)
        ? 2
        : 1;

tail(input)
    .map(asInt)
    .map(division)
    .map(print);

