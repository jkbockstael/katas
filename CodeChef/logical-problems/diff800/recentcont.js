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
const map = func => list => list.map(func);
const count = list => list.length;
const print = s => console.log(s);

const id = x => x;

const partition = predicate => list =>
    ([list.filter(predicate), list.filter(x => !predicate(x))]);

const join = string => list => list.join(string)

chunks(2)(tail(input))
    .map(second)
    .map(parse(id))
    .map(partition(code => code === 'START38'))
    .map(map(count))
    .map(join(' '))
    .map(print);
