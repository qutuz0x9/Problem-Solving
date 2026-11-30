# Running Sum of 1d Array

- **Platform:** leetcode
- **Language:** typescript
- **Link:** <https://leetcode.com/problems/running-sum-of-1d-array/>
- **Difficulty:** Easy
- **Tags:** Array, Prefix Sum

## Problem

Given an array `nums`, return its running sum: a new array where the value at index `i` is the sum of every element
from index `0` up to and including index `i`.

### Examples

```txt
Input: nums = [1,2,3,4]
Output: [1,3,6,10]
Explanation: Running sum is obtained as follows: [1, 1+2, 1+2+3, 1+2+3+4].
```

```txt
Input: nums = [1,1,1,1,1]
Output: [1,2,3,4,5]
Explanation: Running sum is obtained as follows: [1, 1+1, 1+1+1, 1+1+1+1, 1+1+1+1+1].
```

```txt
Input: nums = [3,1,2,10,1]
Output: [3,4,6,16,17]
```

### Constraints

- `1 <= nums.length <= 1000`
- `-10^6 <= nums[i] <= 10^6`

## Approach

Calc the sum of the previous element in array with the current index. `arr[i - 1]` already holds the sum of everything
before index `i`, so each step only adds `nums[i]`. The function builds a new array and leaves `nums` unchanged.

Gotcha: it relies on the constraint `nums.length >= 1`. `arr[0] = nums[0]` runs before the loop, so an empty input
would give `[undefined]`.

## Complexity

- Time: O(n), one pass over `nums`.
- Space: O(n) for the returned array (O(1) extra beyond it).
