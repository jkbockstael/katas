// Best of Two
// difficulty rating: 789
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/DICEGAME2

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
const map = func => list => list.map(func);
const desc = (a, b) => b - a;
const sort = func => list => list.toSorted(func);
const take = count => list => list.slice(0, count);
const init = list => take(list.length - 1)(list);
const add = (a, b) => a + b;
const sum = list => list.reduce(add, 0);
const spread = func => list => func(...list);
const compare = (a,b) => (a < b) ? -1 : (a > b) ? 1 : 0;
const project = map => x => map[`${x}`];
const print = s => console.log(s);

const toName = project({
    '-1': 'Bob',
    0 : 'Tie',
    1 : 'Alice',
});

tail(input)
    .map(parseAsInts)
    .map(chunks(3))
    .map(map(sort(desc)))
    .map(map(init))
    .map(map(sum))
    .map(spread(compare))
    .map(toName)
    .map(print);
