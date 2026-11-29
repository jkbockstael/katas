# Second Largest
# difficulty rating: 520
# https://www.codechef.com/practice/course/logical-problems/DIFF800/problems/FLOW017

import sys

input = sys.stdin.readlines();
for line in input[1:]:
    print(sorted(map(int, line.strip().split(' ')))[1])
