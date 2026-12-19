// Mileage matters
// difficulty rating: 831
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/MILEAGE

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const parse = func => line => line.split(' ').map(func);
const parseAsInts = parse(asInt);
const spread = func => list => func(...list);
const compare = (a,b) => (a < b) ? -1 : (a > b) ? 1 : 0;
const project = map => x => map[`${x}`];
const print = s => console.log(s);

const costs = (distance, pPrice, dPrice, pMileage, dMileage) =>
    [
        distance / pMileage * pPrice,
        distance / dMileage * dPrice,
    ];

const asChoice = project({
        '-1': 'PETROL',
        0: 'ANY',
        1: 'DIESEL',
    });

tail(input)
    .map(parseAsInts)
    .map(spread(costs))
    .map(spread(compare))
    .map(asChoice)
    .map(print);

