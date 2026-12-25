// Is it a Vowel or Consonant
// difficulty rating: 520
// https://www.codechef.com/practice/course/logical-problems/DIFF1000/problems/VOWELTB

const input = require('fs')
    .readFileSync(0, 'utf-8')
    .split('\n')
    .filter(s => s !== '');

const project = map => x => map[`${x}`];
const print = s => console.log(s);

const VOWELS = ['A', 'E', 'I', 'O', 'U'];
const isIncludedIn = set => x => set.includes(x);

const asVowelOrConsonant = project({
    true: 'Vowel',
    false: 'Consonant',
});

input
    .map(isIncludedIn(VOWELS))
    .map(asVowelOrConsonant)
    .map(print);

