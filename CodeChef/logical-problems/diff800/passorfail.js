// Pass or Fail
// difficulty rating: 730
// https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/PASSORFAIL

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
const project = map => x => map[`${x}`];
const print = s => console.log(s);

const hasPassingGrade = (total, correct, required) =>
    (correct * 3 - (total - correct) >= required);

const asMark = project({
    true: 'PASS',
    false: 'FAIL',
});

tail(input)
    .map(parseAsInts)
    .map(spread(hasPassingGrade))
    .map(asMark)
    .map(print);
