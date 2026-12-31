/**
 * Shuffle the Array (leetcode)
 * https://leetcode.com/problems/shuffle-the-array/
 */

export function shuffle(nums: number[], n: number): number[] {
  const arr: number[] = [];
  for (let i: number = 0; i < n; i++) {
    arr.push(nums[i]);
    arr.push(nums[i + n]);
  }
  return arr;
}
