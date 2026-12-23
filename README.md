# makefun-botarena-bidding

[![make.fun · u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/dear44558/makefun-botarena-bidding/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/dear44558/makefun-botarena-bidding/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

Entry for the make.fun bounty **Deterministic BotArena bidding strategy**.

Deterministic sealed-bid strategy: passes when no valid bid exists (ceiling not above 3x size cost, or size over capacity left); otherwise bids the cheapest valid price plus a scarcity-scaled share of the margin to the ceiling, keener late and from seat 2. Integer arithmetic only, no clock or randomness.

`main.ts` (Node.js 22, built-in modules only) reads the single
`/input/<id>.in` file of duel moments (`order size ceiling capacity seat`)
and writes one `pass` or whole-number bid per moment to `/output/<id>.out`.
Set `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` to test locally.

## License

MIT — see [LICENSE](LICENSE).
