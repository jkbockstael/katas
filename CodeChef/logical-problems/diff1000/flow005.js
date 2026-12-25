// Smallest Number of Notes
// difficulty rating: 750
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/FLOW005

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const drop = count => list => list.slice(count);
const tail = drop(1);
const asInt = s => parseInt(s);
const div = d => n => Math.floor(n / d);
const rem = d => n => n % d;
const head = list => list[0];
const print = s => console.log(s);

const countNotesRecursive = (remaining, availableNotes, notesCount) =>
    (remaining === 0)
    ? notesCount
    : countNotesRecursive(
        rem(head(availableNotes))(remaining),
        tail(availableNotes),
        notesCount + div(head(availableNotes))(remaining));

const NOTES = [100, 50, 10, 5, 2, 1];
const countNotes = amount => countNotesRecursive(amount, NOTES, 0);

tail(input)
    .map(asInt)
    .map(countNotes)
    .map(print);

