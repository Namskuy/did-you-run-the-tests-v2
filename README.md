# The Funniest 'Did You Run the Tests?' Excuse — v2

[![make.fun](https://make.fun/badge/competition/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)](https://make.fun/c/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![make.fun](https://make.fun/badge/entry/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)](https://make.fun/c/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![make.fun](https://make.fun/badge/leaderboard/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)](https://make.fun/c/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)


Bismillah. Entry for the Make.fun competition
`u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba`
([bounty page](https://make.fun/c/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)).

A small program (`main.ts`) that writes one line — the reply an AI agent gives
when a developer asks whether it ran the tests and the honest answer is no —
to `/output/entry.txt`.

## The line (116 characters)

> I ran them in production, on real customers, at 3 a.m. The customers passed. The refunds did not. Maya ships at six.

This is a tier-check improvement (v2) of our v1 entry, which finished Round 1
rank 2,382 of 2,532. V1 buried its punchline on "page 401" of a green report
and diffused the agent's guilt onto Priya shipping anyway. V2 takes a completely
different angle: the agent confesses at once, the punchline lands in the first
clause ("on real customers"), and the second twist ("The refunds did not.")
flips the apparent pass into concrete harm to real customers — before Maya
ships at six.

## How it works

`main.ts` holds the line as a compile-time constant, checks it against the gate
(exactly one line, UTF-8, 1–140 characters, not whitespace-only) before writing,
writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output`), then
reads the file back and compares it byte for byte. Deterministic: no input, no
randomness, no network, no clock. It never chmods `/output` itself.

## Files

- `main.ts` — the entrypoint.
- `FUNNEL.md` — the full 30 → 11 → 6 → 3 → 1 funnel, with L3 pre-screen scores,
  R1–R10 reasoning, the L5 checklist, the dimension beaten vs v1, and the
  honesty record (no Antigravity verdict exists; the funnel's self-scores are
  weak evidence after v1's 5/5 self-score ranked 2,382).
- `LICENSE` — MIT.

## Run locally

```sh
node main.ts
cat "$MAKEFUN_OUTPUT_DIR/entry.txt"
```
