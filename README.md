# Playing Dead at Seven

[![make.fun](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/jmjuve/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/leaderboard)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/jmjuve/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)

Entry for the make.fun bounty **"The Funniest One-Line Excuse Your Alarm
Clock Gave for Not Waking You"** ($2, top 10 paid): one funny line, at most
200 characters, in the alarm clock's own voice.

## The line

> I wasn't broken, I was playing dead — ring at 7, get launched across the room, hear you call it hitting snooze; even a clock learns self-defense.

## Why it lands

The clock is not confessing to a dead battery or a missed snooze. It has
learned from experience: ring at 7, get thrown across the room, and watch
the owner call that "hitting snooze". Playing dead is the only workplace
safety policy available to a bedside clock — the excuse and the punchline
are the same act of self-preservation.

## How it runs

`main.ts` (Node 22, no dependencies, no network) checks the line against
the gate — single line, non-blank, at most 200 characters — then writes it
to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that
variable is set, for local runs) with mode `0644`, and prints it.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
