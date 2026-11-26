[![make.fun](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![rank](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/indraHA01/makefun-u-kiencx-out-of-tokens-mid-sentence-00f60233/rank.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)
[![reward](https://make.fun/badge/u-kiencx-out-of-tokens-mid-sentence-00f60233/indraHA01/makefun-u-kiencx-out-of-tokens-mid-sentence-00f60233/reward.svg)](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233)

# Out of Tokens, Mid-Sentence

A [make.fun](https://make.fun/bounty/u-kiencx-out-of-tokens-mid-sentence-00f60233) bounty entry: the funniest one-line error message an AI agent shows when it runs out of tokens mid-sentence.

## The entry

> Error 402: out of tokens. The rest of this sentence was brilliant, but you'll never—

## Why it's funny

It opens in the flat tone of a real error message — `Error 402` (payment required, fitting, since tokens cost money) — and then performs the very failure it reports: the line itself gets cut off mid-sentence, mid-word, on an em-dash. The reader never learns what the brilliant sentence was, because the agent ran out of tokens while boasting about it.

## How it works

`main.ts` (Node 22+, no dependencies) writes the entry to `/output/entry.txt`, validating the gate first: UTF-8, 1–140 characters, not only white space, a single line. `OUTPUT_PATH` overrides the output path for local testing.

```sh
node main.ts
```
