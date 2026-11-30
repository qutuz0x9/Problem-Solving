import { runningSum } from "./solution";

interface Case {
  name: string;
  nums: number[];
  expected: number[];
}

const cases: Case[] = [
  { name: "example 1", nums: [1, 2, 3, 4], expected: [1, 3, 6, 10] },
  { name: "example 2", nums: [1, 1, 1, 1, 1], expected: [1, 2, 3, 4, 5] },
  { name: "example 3", nums: [3, 1, 2, 10, 1], expected: [3, 4, 6, 16, 17] },
  { name: "single element", nums: [5], expected: [5] },
  { name: "single negative element", nums: [-7], expected: [-7] },
  { name: "single zero", nums: [0], expected: [0] },
  { name: "two elements", nums: [2, 3], expected: [2, 5] },
  { name: "all zeros", nums: [0, 0, 0, 0], expected: [0, 0, 0, 0] },
  { name: "all negatives", nums: [-1, -2, -3], expected: [-1, -3, -6] },
  { name: "mixed signs", nums: [3, -1, 2, -10, 1], expected: [3, 2, 4, -6, -5] },
  { name: "sum returns to zero", nums: [4, -4, 4, -4], expected: [4, 0, 4, 0] },
  { name: "leading zeros", nums: [0, 0, 5, 1], expected: [0, 0, 5, 6] },
  { name: "zeros in the middle", nums: [1, 0, 0, 2], expected: [1, 1, 1, 3] },
  {
    name: "max boundary values",
    nums: [1000000, 1000000, 1000000],
    expected: [1000000, 2000000, 3000000],
  },
  {
    name: "min boundary values",
    nums: [-1000000, -1000000, -1000000],
    expected: [-1000000, -2000000, -3000000],
  },
  {
    name: "extremes cancel out",
    nums: [1000000, -1000000, -1000000, 1000000],
    expected: [1000000, 0, -1000000, 0],
  },
];

describe("runningSum", () => {
  test.each(cases)("$name", ({ nums, expected }) => {
    expect(runningSum([...nums])).toEqual(expected);
  });

  test("maximum length, all ones", () => {
    const nums = new Array<number>(1000).fill(1);
    const expected = Array.from({ length: 1000 }, (_, i) => i + 1);
    expect(runningSum(nums)).toEqual(expected);
  });

  test("maximum length, all max values", () => {
    const nums = new Array<number>(1000).fill(1000000);
    const expected = Array.from({ length: 1000 }, (_, i) => (i + 1) * 1000000);
    expect(runningSum(nums)).toEqual(expected);
  });

  test("maximum length, alternating signs", () => {
    const nums = Array.from({ length: 1000 }, (_, i) => (i % 2 === 0 ? 1 : -1));
    const expected = Array.from({ length: 1000 }, (_, i) => (i % 2 === 0 ? 1 : 0));
    expect(runningSum(nums)).toEqual(expected);
  });

  test("returns an array of the same length", () => {
    expect(runningSum([9, 8, 7, 6])).toHaveLength(4);
  });
});
