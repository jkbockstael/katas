// Lucky Seven
// difficulty rating: 460
// https://www.codechef.com/practice/course/basic-programming-concepts/DIFF500/problems/LUCKYSEVEN

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const asList = s => s.split('');
const print = s => console.log(s);

const atIndex = i => list => list[i];

input
    .map(asList)
    .map(atIndex(6))
    .map(print);

