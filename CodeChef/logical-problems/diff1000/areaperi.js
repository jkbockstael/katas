// Area or Perimeter
// difficulty rating: 590
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/AREAPERI

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const chunks = count => list => Array.from(
    { length: Math.ceil(list.length / count) },
    (_, i) => list.slice(i * count, (i + 1) * count));
const map = func => list => list.map(func);
const asInt = s => parseInt(s);
const spread = func => list => func(...list);
const compare = (a, b) => (a < b) ? -1 : (a > b) ? 1 : 0;
const project = map => x => map[`${x}`];
const max2 = (a, b) => (a > b) ? a : b;
const print = s => console.log(s);

const areaAndPerimeter = (width, length) =>
    [
        width * length,
        width * 2 + length * 2,
    ];

const largest = (area, perimeter) =>
    [
        project({
            '-1': 'Peri',
            '0' : 'Eq',
            '1' : 'Area',
        })(compare(area, perimeter)),
        max2(area, perimeter)
    ];

chunks(2)(input)
    .map(map(asInt))
    .map(spread(areaAndPerimeter))
    .map(spread(largest))
    .map(map(print));

