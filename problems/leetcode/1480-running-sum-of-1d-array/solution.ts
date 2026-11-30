/**
 * Running Sum of 1d Array (leetcode)
 * https://leetcode.com/problems/running-sum-of-1d-array/
 */

export function runningSum(nums: number[]): number[] {
  const arr: number[] = [];
  arr[0] = nums[0];
  for (let i: number = 1; i < nums.length; i++) {
    arr[i] = arr[i - 1] + nums[i];
  }

  return arr;
}
