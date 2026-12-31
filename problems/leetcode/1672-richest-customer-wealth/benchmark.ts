/**
 * Timing benchmark for Richest Customer Wealth.
 * Run with: make bench DIR=problems/<platform>/<slug>   (or: npx ts-node benchmark.ts)
 */
import { maximumWealth } from "./solution";

// Input sizes to measure, 10x apart so the growth is easy to see (lower them for slow solutions).
const SIZES = [10, 100, 1000, 10000, 100000];
const REPEATS = 7; // timed runs per size; the minimum and the median are reported

type Args = Parameters<typeof maximumWealth>;

// size = total number of amounts in the grid: n / COLUMNS customers (rows), each with COLUMNS banks.
// Values are in [1, 100], from a fixed arithmetic pattern (no randomness).
// maximumWealth() does not change its input, so one input per size is reused for every run.
const COLUMNS = 10; // every size in SIZES is a multiple of this
function makeInput(n: number): Args {
  return [
    Array.from({ length: n / COLUMNS }, (_, row) =>
      Array.from({ length: COLUMNS }, (_, col) => (((row * COLUMNS + col) * 7919) % 100) + 1),
    ),
  ];
}

function measure(n: number): [number, number] {
  const args = makeInput(n);
  maximumWealth(...args); // warmup
  const times: number[] = [];
  for (let i = 0; i < REPEATS; i++) {
    const start = process.hrtime.bigint();
    const richest = maximumWealth(...args);
    times.push(Number(process.hrtime.bigint() - start) / 1e6);
    // Using the result keeps the call from being optimized away (every amount is at least 1).
    if (richest < 1) throw new Error("unexpected result");
  }
  times.sort((a, b) => a - b);
  return [times[0], times[Math.floor(times.length / 2)]];
}

console.log(
  "size".padEnd(12) + "min ms".padStart(12) + "median ms".padStart(14) + "growth".padStart(10),
);
// One warmup call per size is not enough for Node's JIT to finish optimizing, which made a smaller size
// look slower than a 10x larger one. So run many calls before timing anything.
const warmupArgs = makeInput(1000);
for (let i = 0; i < 10000; i++) maximumWealth(...warmupArgs);

let previous = 0;
for (const n of SIZES) {
  const [fastest, median] = measure(n);
  const growth = previous > 0 ? `x${(fastest / previous).toFixed(1)}` : "-"; // vs the previous size
  console.log(
    String(n).padEnd(12) +
      fastest.toFixed(6).padStart(12) +
      median.toFixed(6).padStart(14) +
      growth.padStart(10),
  );
  previous = fastest;
}
