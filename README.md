# Junctions

A daily Indian word-grouping puzzle, played at **junctions.co.in**.

Find four groups of four among 16 ticket tiles. Each group couples a coach (General, Sleeper, AC 3 Tier, First Class) to the day's train and moves it one station along a real route. Scores are in km; streaks count days played.

## Files
- `index.html`: the game (single page)
- `tools/bank.enc.json`: all puzzles, encrypted (public key in `tools/bank.pub.pem`)
- `tools/release.mjs`: unlocks the days that have arrived and writes `days.json` (needs the `BANK_KEY` secret)
- `tools/encrypt-bank.mjs`: encrypts a new batch of puzzles
- `.github/workflows/deploy.yml`: builds and publishes the site on every push and nightly around midnight IST
- `CHANGELOG.md`: what changed in each version

## Releasing
Every change gets a version number (v1.0.1 fixes, v1.1.0 features or puzzle batches) recorded in `CHANGELOG.md`, a commit message starting with the version, and a git tag.
