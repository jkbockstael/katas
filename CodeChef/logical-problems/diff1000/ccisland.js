// Chef On Island
// difficulty rating: 878
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/CCISLAND

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const take = count => list => list.slice(0, count);
const splitAt = count  => list => [take(count)(list), drop(count)(list)];
const head = list => list[0];
const mapRight = func => pair => [pair[0], func(pair[1])];
const mapLeft = func => pair => [func(pair[0]), pair[1]];
const zipWith = func => ([listA, listB]) => Array.from(
    { length: Math.min(listA.length, listB.length) },
    (_, i) => func(listA[i], listB[i]));
const withPair = func => list => func(list[0], list[1]);
const compare = (a,b) => (a < b) ? -1 : (a > b) ? 1 : 0;
const gte = n => x => x >= n;
const asYesNo = bool => bool ? 'YES' : 'NO';
const print = s => console.log(s);

const intDiv = (a, b) => Math.floor(a / b);
const min2 = (a, b) => (a < b) ? a : b;

tail(input)
    .map(parse(asInt))
    .map(splitAt(4))
    .map(mapRight(head))
    .map(mapLeft(splitAt(2)))
    .map(mapLeft(zipWith(intDiv)))
    .map(mapLeft(withPair(min2)))
    .map(withPair(compare)) 
    .map(gte(0))
    .map(asYesNo)
    .map(print);

