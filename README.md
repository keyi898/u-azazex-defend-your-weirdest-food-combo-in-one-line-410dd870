# Defend Your Weirdest Food Combo in One Line

Entry for the make.fun competition [Defend Your Weirdest Food Combo in One Line](https://make.fun/c/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870).

![competition](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870.svg)
![rank](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/keyi898/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/rank.svg)
![reward](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/keyi898/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/reward.svg)

## The entry

> Cheese puffs crumbled over tomato soup dissolve into salty orange clouds that thicken it — plus the crunch croutons promise but never deliver.

## How to run

Requires Node 22+ (standard library only, no network, no installs).

```sh
node main.ts
```

This writes the one-line entry as UTF-8 to `/output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that environment variable is set). The program validates its own line (1–199 characters, single line, not whitespace-only) and exits non-zero if invalid. Output is deterministic.
