import { maximumWealth } from "./solution";

interface Case {
  name: string;
  accounts: number[][];
  expected: number;
}

const cases: Case[] = [
  {
    name: "example 1",
    accounts: [
      [1, 2, 3],
      [3, 2, 1],
    ],
    expected: 6,
  },
  {
    name: "example 2",
    accounts: [
      [1, 5],
      [7, 3],
      [3, 5],
    ],
    expected: 10,
  },
  {
    name: "example 3",
    accounts: [
      [2, 8, 7],
      [7, 1, 3],
      [1, 9, 5],
    ],
    expected: 17,
  },
  { name: "one customer, one bank", accounts: [[5]], expected: 5 },
  { name: "one customer, one bank, min value", accounts: [[1]], expected: 1 },
  { name: "one customer, one bank, max value", accounts: [[100]], expected: 100 },
  { name: "one customer, several banks", accounts: [[4, 9, 2]], expected: 15 },
  { name: "several customers, one bank", accounts: [[3], [8], [5]], expected: 8 },
  {
    name: "richest customer is first",
    accounts: [
      [9, 9],
      [1, 1],
      [2, 2],
    ],
    expected: 18,
  },
  {
    name: "richest customer is in the middle",
    accounts: [
      [1, 2],
      [50, 60],
      [3, 4],
    ],
    expected: 110,
  },
  {
    name: "richest customer is last",
    accounts: [
      [1, 1],
      [2, 2],
      [9, 9],
    ],
    expected: 18,
  },
  {
    name: "all values equal",
    accounts: [
      [7, 7],
      [7, 7],
      [7, 7],
    ],
    expected: 14,
  },
  {
    name: "tie for richest",
    accounts: [
      [4, 6],
      [5, 5],
      [1, 1],
    ],
    expected: 10,
  },
  {
    name: "richest customer wins by one",
    accounts: [
      [10, 10],
      [10, 11],
    ],
    expected: 21,
  },
  {
    name: "richest customer does not hold the largest single amount",
    accounts: [
      [100, 1, 1],
      [40, 40, 40],
    ],
    expected: 120,
  },
  {
    name: "more banks than customers",
    accounts: [
      [1, 2, 3, 4, 5],
      [5, 5, 5, 5, 5],
    ],
    expected: 25,
  },
  {
    name: "more customers than banks",
    accounts: [
      [1, 2],
      [3, 4],
      [5, 6],
      [7, 8],
    ],
    expected: 15,
  },
];

const copy = (accounts: number[][]): number[][] => accounts.map((row) => [...row]);

const grid = (m: number, n: number, value: (i: number, j: number) => number): number[][] =>
  Array.from({ length: m }, (_, i) => Array.from({ length: n }, (_, j) => value(i, j)));

describe("maximumWealth", () => {
  test.each(cases)("$name", ({ accounts, expected }) => {
    expect(maximumWealth(copy(accounts))).toBe(expected);
  });

  test("maximum size, all max values", () => {
    const accounts = grid(50, 50, () => 100);
    expect(maximumWealth(accounts)).toBe(5000);
  });

  test("maximum size, all min values", () => {
    const accounts = grid(50, 50, () => 1);
    expect(maximumWealth(accounts)).toBe(50);
  });

  test("maximum size, every customer richer than the one before", () => {
    const accounts = grid(50, 50, (i) => i + 1);
    expect(maximumWealth(accounts)).toBe(2500);
  });

  test("maximum number of customers, one bank", () => {
    const accounts = grid(50, 1, (i) => i + 1);
    expect(maximumWealth(accounts)).toBe(50);
  });

  test("maximum number of banks, one customer", () => {
    const accounts = grid(1, 50, (_, j) => j + 1);
    expect(maximumWealth(accounts)).toBe(1275);
  });

  test("does not change the input", () => {
    const accounts = [
      [3, 1, 4],
      [1, 5, 9],
    ];
    maximumWealth(accounts);
    expect(accounts).toStrictEqual([
      [3, 1, 4],
      [1, 5, 9],
    ]);
  });
});
