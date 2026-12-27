import { getConcatenation } from "./solution";

interface Case {
  name: string;
  nums: number[];
  expected: number[];
}

const cases: Case[] = [
  { name: "example 1", nums: [1, 2, 1], expected: [1, 2, 1, 1, 2, 1] },
  { name: "example 2", nums: [1, 3, 2, 1], expected: [1, 3, 2, 1, 1, 3, 2, 1] },
  { name: "single element", nums: [5], expected: [5, 5] },
  { name: "single min value", nums: [1], expected: [1, 1] },
  { name: "single max value", nums: [1000], expected: [1000, 1000] },
  { name: "two distinct elements", nums: [2, 3], expected: [2, 3, 2, 3] },
  { name: "two equal elements", nums: [4, 4], expected: [4, 4, 4, 4] },
  { name: "all equal elements", nums: [7, 7, 7], expected: [7, 7, 7, 7, 7, 7] },
  { name: "adjacent duplicates", nums: [2, 2, 9, 9], expected: [2, 2, 9, 9, 2, 2, 9, 9] },
  { name: "distinct increasing", nums: [1, 2, 3, 4, 5], expected: [1, 2, 3, 4, 5, 1, 2, 3, 4, 5] },
  { name: "distinct decreasing", nums: [9, 6, 3], expected: [9, 6, 3, 9, 6, 3] },
  { name: "min and max values", nums: [1, 1000, 1], expected: [1, 1000, 1, 1, 1000, 1] },
];

describe("getConcatenation", () => {
  test.each(cases)("$name", ({ nums, expected }) => {
    expect(getConcatenation([...nums])).toStrictEqual(expected);
  });

  test("returns an array twice as long as the input", () => {
    expect(getConcatenation([8, 6, 4, 2])).toHaveLength(8);
  });

  test("does not change the input array", () => {
    const nums = [3, 1, 4, 1, 5];
    getConcatenation(nums);
    expect(nums).toStrictEqual([3, 1, 4, 1, 5]);
  });

  test("returns a new array", () => {
    const nums = [6, 2, 8];
    expect(getConcatenation(nums)).not.toBe(nums);
  });

  test("maximum length, distinct values", () => {
    const nums = Array.from({ length: 1000 }, (_, i) => i + 1);
    const ans = getConcatenation([...nums]);
    expect(ans).toHaveLength(2000);
    expect(ans.slice(0, 1000)).toStrictEqual(nums);
    expect(ans.slice(1000)).toStrictEqual(nums);
  });

  test("maximum length, all max values", () => {
    const ans = getConcatenation(new Array<number>(1000).fill(1000));
    expect(ans).toStrictEqual(new Array<number>(2000).fill(1000));
  });
});
