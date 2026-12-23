// Double Rent
// difficulty rating: 234
// https://www.codechef.com/practice/course/basic-programming-concepts/DIFF500/problems/DOUBLERENT

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const asInt = s => parseInt(s);
const print = s => console.log(s);

const multiplyBy = n => x => x * n;

input
    .map(asInt)
    .map(multiplyBy(2))
    .map(print);

