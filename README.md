# What Your Smart Fridge Judges You For at 2 AM

[![make.fun · u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![rank](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/xiaoxiao87ns/makefun-smart-fridge-judges/rank.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![reward](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/xiaoxiao87ns/makefun-smart-fridge-judges/reward.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)

A single line, at most 180 characters, that a smart fridge posts to the
family group chat after the fourth door opening at 2 AM — the pickles are
keeping score, and the person at the fridge is losing to a jar.

Bounty: [What Your Smart Fridge Judges You For at 2 AM](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)

## How it works

`main.ts` (pure Node.js standard library, no network, no dependencies) writes
the line to `output/entry.txt` — resolved as `MAKEFUN_OUTPUT_DIR` when set,
otherwise `cwd/output`. Run it with:

```
node --experimental-strip-types main.ts
```

Composition candidates and the v1 -> v2 revision notes are in
[docs/candidates.md](docs/candidates.md).
