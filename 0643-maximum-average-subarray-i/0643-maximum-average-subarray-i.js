/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findMaxAverage = function(nums, k) {
    let sum = 0;
    k = Math.min(k, nums.length);

    for (let i = 0; i < k; i++) {
        sum += nums[i];
    }

    let maxSum = sum;

    for (let i = k; i < nums.length; i++) {
        sum -= nums[i - k];
        sum += nums[i];

        maxSum = Math.max(sum, maxSum);
    }

    maxSum = Math.max(sum, maxSum);

    return maxSum / k;
};