// Recent contest problems
// difficulty rating: 793
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/RECENTCONT

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const chunks = count => list => Array.from(
    { length: Math.ceil(list.length / count) },
    (_, i) => list.slice(i * count, (i + 1) * count));
const second = pair => pair[1];
const parse = func => line => line.split(' ').map(func);
const project = map => x => map[`${x}`];
const add = (a, b) => a + b;
const sum = list => list.reduce(add, 0);
const print = s => console.log(s);

const codeToValue = project({
    'START38' : 1,
    'LTIME108' : 0,
});

const codeCounts = values => ([
    sum(values),
    (values.length - sum(values))
].join(' '));

chunks(2)(tail(input))
    .map(second)
    .map(parse(codeToValue))
    .map(codeCounts)
    .map(print);
