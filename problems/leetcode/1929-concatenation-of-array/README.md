# Concatenation of Array

- **Platform:** leetcode
- **Language:** typescript
- **Link:** <https://leetcode.com/problems/concatenation-of-array/>
- **Difficulty:** Easy
- **Tags:** Array, Simulation

## Problem

Given an array `nums` of length `n`, return a new array `ans` of length `2n` that holds all of `nums` followed by all of
`nums` again. In other words, `ans[i]` and `ans[i + n]` are both equal to `nums[i]` for every `i` from `0` to `n - 1`.

### Examples

```txt
Input: nums = [1,2,1]
Output: [1,2,1,1,2,1]
Explanation: The array ans is formed as follows:
- ans = [nums[0],nums[1],nums[2],nums[0],nums[1],nums[2]]
- ans = [1,2,1,1,2,1]
```

```txt
Input: nums = [1,3,2,1]
Output: [1,3,2,1,1,3,2,1]
Explanation: The array ans is formed as follows:
- ans = [nums[0],nums[1],nums[2],nums[3],nums[0],nums[1],nums[2],nums[3]]
- ans = [1,3,2,1,1,3,2,1]
```

### Constraints

- `n == nums.length`
- `1 <= n <= 1000`
- `1 <= nums[i] <= 1000`

## Approach

Make one loop over the `2n` output positions, from `0` to `2n - 1`. For the first `n` positions, copy `nums[i]`. For
the last `n` positions, copy `nums[i - n]`, which starts again from the beginning of `nums`. Each slot of `ans` is
set once, and `nums` is never changed.

Gotcha: `i - n` is only read when `i >= n`, so it never goes below `0`.

## Complexity

- Time: O(n), the loop runs `2n` times and the constant 2 is dropped.
- Space: O(n) for the new array `ans` (O(1) extra beyond it).
