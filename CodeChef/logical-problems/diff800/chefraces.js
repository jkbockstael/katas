// Chef and Races
// difficulty rating: 745
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/CHEFRACES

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
const spread = func => list => func(...list);
const count = list => list.length;
const print = s => console.log(s);

// CodeChef's environment doesnt provide the Set class
const setDiff = b => a => a.filter(x => !b.includes(x));
const medals = (chefCategories, rivalCategories) =>
    setDiff(rivalCategories)(chefCategories);

tail(input)
    .map(parseAsInts)
    .map(chunks(2))
    .map(spread(medals))
    .map(count)
    .map(print);
