// Construct N
// difficulty rating: 860
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/CONN

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const asYesNo = bool => bool ? 'YES' : 'NO';
const print = s => console.log(s);

const canBeConstructed = n => (n % 2 === 0) || (n >= 7);

tail(input)
    .map(asInt)
    .map(canBeConstructed)
    .map(asYesNo)
    .map(print);

