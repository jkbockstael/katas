// Drunk Alcoholic
// difficulty rating: 874
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/DRUNKALK

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const print = s => console.log(s);

const distance = time =>
    (time % 2 === 0)
    ? time
    : time + 2;

tail(input)
    .map(asInt)
    .map(distance)
    .map(print);

