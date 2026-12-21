/**
 * Given an integer array nums and an integer k, return true if there are two distinct indices i and j in the array such that nums[i] == nums[j] and abs(i - j) <= k.
 *
 * Example 1:
 * Input: nums = [1,2,3,1], k = 3
 * Output: true
 * Example 2:
 *
 * Input: nums = [1,0,1,1], k = 1
 * Output: true
 * Example 3:
 *
 * Input: nums = [1,2,3,1,2,3], k = 2
 * Output: false
 *
 *
 * Constraints:
 *
 * 1 <= nums.length <= 105
 * -109 <= nums[i] <= 109
 * 0 <= k <= 105
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */

const containsDupe2 = (nums, k) => {
  /**
   * Use sliding window approach on a hash set
   * The size of the window is k
   * Move through the array
   * Check if window size has exceeded k, if i > k remove the element at i - k - 1
   * Check if the hash set has the current element stored, if so return true
   * Add the current element to the hash set
   * Default, if no matches, return false
   * Time complexity of O(n) as we have one calculation that calculates proportionatly to the input n
   * Space complexity O(k) also because we only use a Set that grows in proportion to k as it is the size of our window
   */

  const numsSet = new Set();

  for (let i = 0; i < nums.length; i++) {
    if (i > k) {
      numsSet.delete(nums[i - k - 1]);
    }

    if (numsSet.has(nums[i])) {
      return true;
    }
    numsSet.add(nums[i]);
  }
  return false;
};

const n1 = [1, 2, 3, 1];
const k1 = 3;
const n2 = [1, 0, 1, 1];
const k2 = 1;
const n3 = [1, 2, 3, 1, 2, 3];
const k3 = 2;

console.log(containsDupe2(n1, k1));
console.log(containsDupe2(n2, k2));
console.log(containsDupe2(n3, k3));
