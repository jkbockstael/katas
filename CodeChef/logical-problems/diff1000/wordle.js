// Wordle
// difficulty rating: 804
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/WORDLE

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const chunks = count => list => Array.from(
    { length: Math.ceil(list.length / count) },
    (_, i) => list.slice(i * count, (i + 1) * count));
const asList = s => s.split('');
const map = func => list => list.map(func);
const zipWith = func => (listA, listB) => Array.from(
    { length: Math.min(listA.length, listB.length) },
    (_, i) => func(listA[i], listB[i]));
const spread = func => list => func(...list);
const project = map => x => map[`${x}`];
const asString = list => list.join('');
const print = s => console.log(s);

const equal = (a, b) => (a === b);
const asHint = project({
    true: 'G',
    false: 'B',
});

chunks(2)(tail(input))
    .map(map(asList))
    .map(spread(zipWith(equal)))
    .map(map(asHint))
    .map(asString)
    .map(print);
