/**
 * Concatenation of Array (leetcode)
 * https://leetcode.com/problems/concatenation-of-array/
 */

export function getConcatenation(nums: number[]): number[] {
  const size = nums.length;
  const ans: number[] = [];
  for (let i: number = 0; i < size * 2; i++) {
    if (i >= size) {
      ans[i] = nums[i - size];
    }
    if (i < size) {
      ans[i] = nums[i];
    }
  }
  return ans;
}
