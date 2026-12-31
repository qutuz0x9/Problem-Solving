# Shuffle the Array

- **Platform:** leetcode
- **Language:** typescript
- **Link:** <https://leetcode.com/problems/shuffle-the-array/>
- **Difficulty:** Easy
- **Tags:** Array

## Problem

You get an array `nums` with `2n` numbers. The first `n` are the x values and the last `n` are the y values:
`[x_1,x_2,...,x_n,y_1,y_2,...,y_n]`. Return them in alternating order: `[x_1,y_1,x_2,y_2,...,x_n,y_n]`.

### Examples

```txt
Input: nums = [2,5,1,3,4,7], n = 3
Output: [2,3,5,4,1,7]
Explanation: Since x_1=2, x_2=5, x_3=1, y_1=3, y_2=4, y_3=7 then the answer is [2,3,5,4,1,7].
```

```txt
Input: nums = [1,2,3,4,4,3,2,1], n = 4
Output: [1,4,2,3,3,2,4,1]
```

```txt
Input: nums = [1,1,2,2], n = 2
Output: [1,2,1,2]
```

### Constraints

- `1 <= n <= 500`
- `nums.length == 2n`
- `1 <= nums[i] <= 10^3`

## Approach

Treat `nums` as two half arrays: the x values are at indexes `0` to `n - 1`, and the y values are at indexes `n` to
`2n - 1`. Loop `i` from `0` to `n - 1`. On each pass, push `nums[i]` (an x value), then push `nums[i + n]` (the matching
y value) into a new array. The pairs come out in the right order.

Gotcha: the loop stops at `n`, not `2n`. Each pass already pushes two numbers, so going to `2n` would add too many.

## Complexity

- Time: O(n), the loop runs n times and pushes two numbers each time.
- Space: O(n) for the new array of 2n numbers. Only the loop counter is extra.
