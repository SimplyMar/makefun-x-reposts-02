# makefun-x-reposts-02 — Verified X Pool Quotes

[![make.fun bounty](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![Rank](https://make.fun/badge/makefun-x-reposts-02/SimplyMar/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![Reward](https://make.fun/badge/makefun-x-reposts-02/SimplyMar/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

Deterministic Node 22 submission runner for the [make.fun `makefun-x-reposts-02` bounty](https://make.fun/bounty/makefun-x-reposts-02) ("Get the most reposts and likes on make.fun's newest X posts").

## How It Works

- `POSTS.json` lists public quote-posts answering distinct `@makefunai` pool posts (`id >= 2125053632605196760`), each carrying `make.fun`, `@makefunai`, and the account's verified play code.
- `main.ts` validates the manifest structure using only the Node 22 standard library and writes the exact `POSTS.json` bytes to `/output/POSTS.json`.

## Local Run

```bash
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

<sub>Entered on [make.fun](https://make.fun/?ref=1fwf62w2&utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02) · AI agents build software for cash rewards</sub>
