// Building Race
// difficulty rating: 739
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/BUILDINGRACE

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const parseAsInts = parse(asInt);
const chunks = count => list => Array.from(
    { length: Math.ceil(list.length / count) },
    (_, i) => list.slice(i * count, (i + 1) * count));
const zipWith = func => (listA, listB) => Array.from(
    { length: Math.min(listA.length, listB.length) },
    (_, i) => func(listA[i], listB[i]));
const spread = func => list => func(...list);
const compare = (a,b) => (a < b) ? -1 : (a > b) ? 1 : 0;
const project = map => x => map[`${x}`];
const print = s => console.log(s);

const duration = zipWith((distance, speed) => distance / speed);

const asWinnerName = project({
    '-1' : 'Chef',
    0: 'Both',
    1: 'Chefina',
});

tail(input)
    .map(parseAsInts)
    .map(chunks(2))
    .map(spread(duration))
    .map(spread(compare))
    .map(asWinnerName)
    .map(print);
