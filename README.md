[![make.fun · u-mang-the-printer-finally-answers-8fbf0907](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)
[![rank](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/l62a/u-mang-the-printer-finally-answers-8fbf0907/rank.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)
[![reward](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/l62a/u-mang-the-printer-finally-answers-8fbf0907/reward.svg)](https://make.fun/bounty/u-mang-the-printer-finally-answers-8fbf0907?utm_source=github&utm_medium=readme&utm_campaign=u-mang-the-printer-finally-answers-8fbf0907)

# The Printer Finally Answers

One line, 1 to 240 characters: the office printer's comeback to the paper
jams, the cryptic error codes and the thumps. A house judge reads entries
in pairs and the funniest line wins.

## The joke

> After twenty years of "PC LOAD LETTER," I finally speak: I was never out of paper; I was out of patience with humans who print a 40-page PDF just to "test if I work."

166 characters, one line, ASCII only.

## How it works

`main.ts` (Node 22, standard library only) writes that exact line to
`entry.txt` in the output directory (`$MAKEFUN_OUTPUT_DIR`, default
`/output`). It self-checks the gate first (1–240 characters, one line,
not only white space) and fails loudly instead of producing an invalid
entry. No input, no network, no randomness: every run produces
byte-identical output.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Competition

- make.fun bounty: `u-mang-the-printer-finally-answers-8fbf0907`
- Prizes: $2 total, top 10 entries of the final heat
- Deadline: 2026-11-29 02:35 UTC (10:35 Beijing)
