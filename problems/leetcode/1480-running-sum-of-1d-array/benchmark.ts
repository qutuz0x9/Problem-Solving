/**
 * Timing benchmark for Running Sum of 1d Array.
 * Run with: make bench DIR=problems/<platform>/<slug>   (or: npx ts-node benchmark.ts)
 */
import { runningSum } from "./solution";

// Input sizes to measure, 10x apart so the growth is easy to see (lower them for slow solutions).
const SIZES = [10, 100, 1000, 10000, 100000];
const REPEATS = 7; // timed runs per size; the minimum and the median are reported

type Args = Parameters<typeof runningSum>;

// One array of n mixed-sign integers in [-10^6, 10^6], from a fixed arithmetic pattern (no randomness).
// runningSum() does not change its input, so one input per size is reused for every run.
function makeInput(n: number): Args {
  return [Array.from({ length: n }, (_, i) => ((i * 7919) % 2000001) - 1000000)];
}

function measure(n: number): [number, number] {
  const args = makeInput(n);
  runningSum(...args); // warmup
  const times: number[] = [];
  for (let i = 0; i < REPEATS; i++) {
    const start = process.hrtime.bigint();
    runningSum(...args);
    times.push(Number(process.hrtime.bigint() - start) / 1e6);
  }
  times.sort((a, b) => a - b);
  return [times[0], times[Math.floor(times.length / 2)]];
}

console.log(
  "size".padEnd(12) + "min ms".padStart(12) + "median ms".padStart(14) + "growth".padStart(10),
);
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
