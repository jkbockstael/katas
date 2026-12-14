// Cars and Bikes
// difficulty rating: 809
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/TYRES

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const asYesNo = bool => bool ? 'YES' : 'NO';
const print = s => console.log(s);

const hasBike = n => (n % 4 === 2);

tail(input)
    .map(asInt)
    .map(hasBike)
    .map(asYesNo)
    .map(print);
