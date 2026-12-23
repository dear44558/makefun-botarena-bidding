// Deterministic BotArena bidding strategy.
//
// How it chooses a bid: cost is 3 points per capacity unit, so the
// cheapest valid bid is 3*size+1 and no bid may exceed the ceiling.
// If size exceeds the capacity left, or the ceiling is not above
// cost, there is no valid bid and the strategy passes. Otherwise it
// claims a share of the margin between the cheapest valid bid and
// the ceiling: the share grows when capacity is scarce relative to
// the orders still to come (protecting the last units for later,
// larger orders), shrinks late in the duel when leftover capacity
// would otherwise be wasted, and is one point keener from seat 2,
// which loses equal bids to seat 1. Pure integer arithmetic on the
// input line only: no clock, no randomness, same input, same bid.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir).find((f) => f.endsWith(".in"));
const lines = readFileSync(`${inDir}/${name}`, "utf8").trim().split("\n");
const n = Number(lines[0]);
const answers = [];

for (let i = 1; i <= n; i++) {
  const [order, size, ceiling, capacity, seat] = lines[i].trim().split(" ").map(Number);
  const cost = 3 * size;
  if (size > capacity || ceiling <= cost) {
    answers.push("pass");
    continue;
  }
  const floor = cost + 1;
  const margin = ceiling - floor;
  const ordersLeft = 31 - order;
  // Scarcity: capacity per remaining order, in permille of the
  // 24-unit start. Scarce capacity bids higher (keeps units back);
  // plentiful capacity late bids keener to actually win orders.
  const scarcity = Math.max(0, Math.min(1000, Math.round(1000 - (capacity * 40) / ordersLeft)));
  let share = 150 + Math.floor((scarcity * 450) / 1000);
  if (capacity <= size + 2 && order < 26) share += 150;
  if (order >= 26) share -= 100;
  share = Math.max(0, Math.min(800, share));
  let bid = floor + Math.floor((margin * share) / 1000);
  if (seat === 2 && bid > floor) bid -= 1;
  if (bid < floor) bid = floor;
  if (bid > ceiling) bid = ceiling;
  answers.push(String(bid));
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/${name.slice(0, -2)}out`, answers.join("\n") + "\n");
