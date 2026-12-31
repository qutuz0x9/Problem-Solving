/**
 * Richest Customer Wealth (leetcode)
 * https://leetcode.com/problems/richest-customer-wealth/
 */

export function maximumWealth(accounts: number[][]): number {
  let sum: number = 0;
  let maxWealth: number = 0;
  for (let i: number = 0; i < accounts.length; i++) {
    const bankAccount: number[] = accounts[i];
    for (let j: number = 0; j < bankAccount.length; j++) {
      sum += bankAccount[j];
    }
    if (sum > maxWealth) {
      maxWealth = sum;
    }
    sum = 0;
  }
  return maxWealth;
}
