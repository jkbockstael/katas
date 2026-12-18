// The Block Game
// difficulty rating: 720
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/PALL01

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asList = s => s.split('');
const reverse = list => list.toReversed();
const spread = func => list => func(...list);
const zipWith = func => ([listA, listB]) => Array.from(
    { length: Math.min(listA.length, listB.length) },
    (_, i) => func(listA[i], listB[i]));
const id = x => x;
const project = map => x => map[`${x}`];
const print = s => console.log(s);

const splitWith = func => x => [x, func(x)]
const equal = (a, b) => (a === b);
const every = func => list => list.reduce((a, b) => a && func(b), true);
const asOutcome = project({
    true: 'wins',
    false: 'loses',
});

tail(input)
    .map(asList)
    .map(splitWith(reverse))
    .map(zipWith(equal))
    .map(every(id))
    .map(asOutcome)
    .map(print);

