
"""
Two Sum

Time Complexity: O(n)
Space Complexity: O(n)
"""

def two_sum(nums, target):
    num_map = {}

    for i in range(len(nums)):
        complement = target - nums[i]

        if complement in num_map:
            return [num_map[complement], i]

        num_map[nums[i]] = i

    return []


# --------------------
# Test Cases
# --------------------

print("Example 1")
nums = [2, 7, 11, 15]
target = 9
print("Input:", nums, "Target:", target)
print("Output:", two_sum(nums, target))
print()

print("Example 2")
nums = [3, 2, 4]
target = 6
print("Input:", nums, "Target:", target)
print("Output:", two_sum(nums, target))
print()

print("Example 3")
nums = [3, 3]
target = 6
print("Input:", nums, "Target:", target)
print("Output:", two_sum(nums, target))
