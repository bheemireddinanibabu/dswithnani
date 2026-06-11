
/**
 * Two Sum
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */

function twoSum(nums, target) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];

        if (map.has(complement)) {
            return [map.get(complement), i];
        }

        map.set(nums[i], i);
    }

    return [];
}

// --------------------
// Test Cases
// --------------------

console.log("Example 1");
console.log("Input: nums = [2,7,11,15], target = 9");
console.log("Output:", twoSum([2, 7, 11, 15], 9));
// Expected: [0, 1]

console.log("\nExample 2");
console.log("Input: nums = [3,2,4], target = 6");
console.log("Output:", twoSum([3, 2, 4], 6));
// Expected: [1, 2]

console.log("\nExample 3");
console.log("Input: nums = [3,3], target = 6");
console.log("Output:", twoSum([3, 3], 6));
// Expected: [0, 1]
