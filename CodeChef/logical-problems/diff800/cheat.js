// Dracula Eats
// difficulty rating: 763
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/CHEAT

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const print = s => console.log(s);

const tuesdays = days => Math.ceil((days - 1) / 7)

tail(input)
    .map(asInt)
    .map(tuesdays)
    .map(print);
