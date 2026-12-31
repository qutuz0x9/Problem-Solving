import { shuffle } from "./solution";

interface Case {
  name: string;
  nums: number[];
  n: number;
  expected: number[];
}

const cases: Case[] = [
  { name: "example 1", nums: [2, 5, 1, 3, 4, 7], n: 3, expected: [2, 3, 5, 4, 1, 7] },
  { name: "example 2", nums: [1, 2, 3, 4, 4, 3, 2, 1], n: 4, expected: [1, 4, 2, 3, 3, 2, 4, 1] },
  { name: "example 3", nums: [1, 1, 2, 2], n: 2, expected: [1, 2, 1, 2] },
  { name: "smallest size, distinct values", nums: [8, 3], n: 1, expected: [8, 3] },
  { name: "smallest size, equal values", nums: [6, 6], n: 1, expected: [6, 6] },
  { name: "smallest size, min values", nums: [1, 1], n: 1, expected: [1, 1] },
  { name: "smallest size, max values", nums: [1000, 1000], n: 1, expected: [1000, 1000] },
  { name: "two pairs, distinct values", nums: [1, 2, 3, 4], n: 2, expected: [1, 3, 2, 4] },
  {
    name: "odd number of pairs",
    nums: [10, 20, 30, 40, 50, 11, 21, 31, 41, 51],
    n: 5,
    expected: [10, 11, 20, 21, 30, 31, 40, 41, 50, 51],
  },
  { name: "all values equal", nums: [7, 7, 7, 7, 7, 7], n: 3, expected: [7, 7, 7, 7, 7, 7] },
  { name: "both halves the same", nums: [4, 9, 2, 4, 9, 2], n: 3, expected: [4, 4, 9, 9, 2, 2] },
  { name: "decreasing values", nums: [6, 5, 4, 3, 2, 1], n: 3, expected: [6, 3, 5, 2, 4, 1] },
  { name: "min and max values", nums: [1, 1000, 1000, 1], n: 2, expected: [1, 1000, 1000, 1] },
];

describe("shuffle", () => {
  test.each(cases)("$name", ({ nums, n, expected }) => {
    expect(shuffle([...nums], n)).toStrictEqual(expected);
  });

  test("maximum size, all max values", () => {
    const nums = new Array<number>(1000).fill(1000);
    expect(shuffle(nums, 500)).toStrictEqual(new Array<number>(1000).fill(1000));
  });

  test("maximum size, one value per half", () => {
    const nums = [...new Array<number>(500).fill(1), ...new Array<number>(500).fill(1000)];
    const expected = Array.from({ length: 500 }, () => [1, 1000]).flat();
    expect(shuffle(nums, 500)).toStrictEqual(expected);
  });

  test("maximum size, distinct values", () => {
    const odds = Array.from({ length: 500 }, (_, i) => 2 * i + 1);
    const evens = Array.from({ length: 500 }, (_, i) => 2 * i + 2);
    const expected = Array.from({ length: 1000 }, (_, i) => i + 1);
    expect(shuffle([...odds, ...evens], 500)).toStrictEqual(expected);
  });
});
