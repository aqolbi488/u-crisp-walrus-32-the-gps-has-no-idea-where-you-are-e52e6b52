# The GPS Has No Idea Where You Are

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/c/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/aqolbi488/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/rank.svg)](https://make.fun/c/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/aqolbi488/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/reward.svg)](https://make.fun/c/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

A make.fun bounty entry: the funniest single line a GPS could say to a
driver who is completely lost — one sentence, in the calm, chirpy voice of
a navigation unit that is cheerfully confident about a roundabout that
does not exist.

## What it does

`main.ts` writes exactly one joke line to `/output/entry.txt`:

> In 300 metres, take the third exit at the roundabout; there is no
> roundabout, there never was, but I believe in you.

Deterministic: the same line on every run. No input, no network, no
dependencies — just Node's built-in `node:fs`.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18+ (the grader runs Node 22.23.4).

## Bounty

[The GPS Has No Idea Where You Are](https://make.fun/c/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52) on make.fun — $2 total, 3 paid places. Entered as [@al-qolbi](https://make.fun/r/msc0ap6f).

## License

MIT — see [LICENSE](LICENSE).
