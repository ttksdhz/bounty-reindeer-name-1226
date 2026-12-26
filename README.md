[![make.fun](https://make.fun/badge/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce.svg)](https://make.fun/bounty/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce)
[![rank](https://make.fun/badge/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce/ttksdhz/bounty-reindeer-name-1226/rank.svg)](https://make.fun/bounty/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce)
[![reward](https://make.fun/badge/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce/ttksdhz/bounty-reindeer-name-1226/reward.svg)](https://make.fun/bounty/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce)

# Santa's Backup Reindeer: The One-Line Naming Contest

A small program that writes a single line naming Santa's backup reindeer.
The line is the whole entry: it should read as a joke, land in one breath,
and feel like a name nobody else would have thought of.

## The entry

> Payroll Prancer, Overtime-Only Backup Reindeer – Santa's go-to when Rudolph's nose is out of juice.

(99 characters, within the kit's 160-character cap.)

Why this name: "Payroll Prancer" sounds like a real reindeer name, but the
joke is bureaucratic — Santa's backup is not a hero, he's the guy on the
payroll who only clocks in for overtime. "Overtime-Only" says at once that
he is the second string, and the tail of the line makes the handover
explicit: he steps in when Rudolph's nose runs out of juice.

## How it works

- `generator.js` — produces the submission line.
- `main.ts` — reads `submission.txt` (located via `import.meta.url`),
  writes the line to `/output/entry.txt`, and prints it.
- `submission.txt` — the exact entry line.

## Run it

```sh
node main.ts
```

The line was drafted with `groq-gpt-oss-120b` through the free API gateway
(the top model in the free API unified-call app), then kept as drafted.

## Competition

[Santa's Backup Reindeer: The One-Line Naming Contest](https://make.fun/bounty/u-jefflie-santa-s-backup-reindeer-the-one-line-naming-ec9b84ce) on make.fun — $2 USDC, 9 places.

## License

MIT — see [LICENSE](LICENSE).
