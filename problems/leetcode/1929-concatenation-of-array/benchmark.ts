/**
 * Timing benchmark for Concatenation of Array.
 * Run with: make bench DIR=problems/<platform>/<slug>   (or: npx ts-node benchmark.ts)
 */
import { getConcatenation } from "./solution";

// Input sizes to measure, 10x apart so the growth is easy to see (lower them for slow solutions).
const SIZES = [10, 100, 1000, 10000, 100000];
const REPEATS = 7; // timed runs per size; the minimum and the median are reported

type Args = Parameters<typeof getConcatenation>;

// One array of n integers in [1, 1000], from a fixed arithmetic pattern (no randomness).
// getConcatenation() does not change its input, so one input per size is reused for every run.
function makeInput(n: number): Args {
  return [Array.from({ length: n }, (_, i) => ((i * 7919) % 1000) + 1)];
}

function measure(n: number): [number, number] {
  const args = makeInput(n);
  getConcatenation(...args); // warmup
  const times: number[] = [];
  for (let i = 0; i < REPEATS; i++) {
    const start = process.hrtime.bigint();
    getConcatenation(...args);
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
