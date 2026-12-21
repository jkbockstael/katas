// Cricket World Cup Qualifier
// difficulty rating: 203
// https://www.codechef.com/practice/course/basic-programming-concepts/DIFF500/problems/CWC23QUALIF

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const gte = n => x => x >= n;
const asYesNo = bool => bool ? 'YES' : 'NO';
const print = s => console.log(s);

input
    .map(asInt)
    .map(gte(12))
    .map(asYesNo)
    .map(print);

