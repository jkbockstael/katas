// Chef and Contest
// difficulty rating: 872
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/CHEFCONTEST

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const not = p => (...args) => !p(...args);
const partition = p => list => [list.filter(p), list.filter(not(p))];
const map = func => list => list.map(func);
const spread = func => list => func(...list);
const compare = (a, b) => (a < b) ? -1 : (a > b) ? 1 : 0;
const project = map => x => map[`${x}`];
const print = s => console.log(s);

const isAtEvenIndex = (_, index) => index % 2 === 0;
const deinterleave = partition(isAtEvenIndex);
const score = (penalty, wrongAnswers) => penalty + wrongAnswers * 10;
const asName = project({
        '-1': 'Chef',
        '0' : 'Draw',
        '1' : 'Chefina',
    });

tail(input)
    .map(parse(asInt))
    .map(deinterleave)
    .map(map(spread(score)))
    .map(spread(compare))
    .map(asName)
    .map(print);

