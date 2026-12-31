/**
 * Timing benchmark for Shuffle the Array.
 * Run with: make bench DIR=problems/<platform>/<slug>   (or: npx ts-node benchmark.ts)
 */
import { shuffle } from "./solution";

// Input sizes to measure, 10x apart so the growth is easy to see (lower them for slow solutions).
const SIZES = [10, 100, 1000, 10000, 100000];
const REPEATS = 7; // timed runs per size; the minimum and the median are reported

type Args = Parameters<typeof shuffle>;

// size = nums.length (that is 2n), so shuffle() gets n = size / 2. Every size in SIZES is even.
// Values are in [1, 1000], from a fixed arithmetic pattern (no randomness).
// shuffle() does not change its input, so one input per size is reused for every run.
function makeInput(size: number): Args {
  return [Array.from({ length: size }, (_, i) => ((i * 7919) % 1000) + 1), size / 2];
}

function measure(size: number): [number, number] {
  const args = makeInput(size);
  shuffle(...args); // warmup
  const times: number[] = [];
  for (let i = 0; i < REPEATS; i++) {
    const start = process.hrtime.bigint();
    const shuffled = shuffle(...args);
    times.push(Number(process.hrtime.bigint() - start) / 1e6);
    // Using the result keeps the call from being optimized away.
    if (shuffled.length !== size) throw new Error("unexpected result");
  }
  times.sort((a, b) => a - b);
  return [times[0], times[Math.floor(times.length / 2)]];
}

console.log(
  "size".padEnd(12) + "min ms".padStart(12) + "median ms".padStart(14) + "growth".padStart(10),
);
// One warmup call per size is not enough for Node's JIT to finish optimizing, so run many calls before
// timing anything.
const warmupArgs = makeInput(1000);
for (let i = 0; i < 10000; i++) shuffle(...warmupArgs);

let previous = 0;
for (const size of SIZES) {
  const [fastest, median] = measure(size);
  const growth = previous > 0 ? `x${(fastest / previous).toFixed(1)}` : "-"; // vs the previous size
  console.log(
    String(size).padEnd(12) +
      fastest.toFixed(6).padStart(12) +
      median.toFixed(6).padStart(14) +
      growth.padStart(10),
  );
  previous = fastest;
}
