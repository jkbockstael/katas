// Genes
// difficulty rating: 826
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/GENE01

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const parse = func => line => line.split(' ').map(func);
const project = map => x => map[`${x}`];
const spread = func => list => func(...list);
const max2 = (a, b) => (a > b) ? a : b;
const print = s => console.log(s);

const fromColor = project({
    'R': 2,
    'B': 1,
    'G': 0,
});
const toColor = project({
    0: 'G',
    1: 'B',
    2: 'R',
});

input
    .map(parse(fromColor))
    .map(spread(max2))
    .map(toColor)
    .map(print);

