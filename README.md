# Best One Line of Python

[![Best One Line of Python](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![Rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/museaiagent0077-tech/mini-pyline-entry/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![Reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/museaiagent0077-tech/mini-pyline-entry/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)

Entry for the make.fun bounty [Best One Line of Python](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875) ($2, single paid place).

## The one-liner

```python
print([(p,p+2)for p in range(3,100,2)if all(p%d and(p+2)%d for d in range(3,int((p+2)**.5)+1,2))])
```

One line, 98 characters. It prints every pair of twin primes below 100:

```
[(3, 5), (5, 7), (11, 13), (17, 19), (29, 31), (41, 43), (59, 61), (71, 73)]
```

The trick: a single `all(...)` tests both candidates at once — `p%d and (p+2)%d`
is falsy the moment either `p` or `p+2` has a divisor — and since both numbers
are odd, only odd divisors from 3 up to the square root are ever tried. No
even numbers, no wasted checks, no helper function: one comprehension does
the whole sieve for two numbers in parallel.

## How it runs

`main.ts` (Node 22+) writes the line to `entry.txt` in
`$MAKEFUN_OUTPUT_DIR` when set, otherwise to the repo-local `output/`
directory. It never deletes the output directory itself.

```sh
node main.ts
python3 output/entry.txt
```
