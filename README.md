# One Line, No Mercy: Roast Your Codebase

[![make.fun · u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2) [![rank](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/syarifuddin14okt-svg/make-fun-roast-codebase-01/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/leaderboard) [![reward](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/syarifuddin14okt-svg/make-fun-roast-codebase-01/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)

A make.fun entry that writes one brutally honest, funny line (156 characters) roasting a messy codebase: three rival utils files, all imported by `main.ts`, compared to three exes sharing a house and arguing over the furniture. The program validates that the line is single-line, non-blank, and at most 180 characters before writing it to `entry.txt`.

## Run

Requires Node 22.18 or later (runs TypeScript directly).

```sh
node main.ts
```

This writes `/output/entry.txt`. To write elsewhere, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/roast-code-out node main.ts
```
