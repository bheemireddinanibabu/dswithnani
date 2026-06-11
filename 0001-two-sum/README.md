# 0001. Two Sum

## Problem Statement

Given an array of integers `nums` and an integer `target`, return the indices of the two numbers such that they add up to the target.

You may assume that each input has exactly one solution, and you may not use the same element twice.

You can return the answer in any order.

---

## Examples

### Example 1

**Input**

```text
nums = [2,7,11,15]
target = 9
```

**Output**

```text
[0,1]
```

**Explanation**

```
nums[0] + nums[1] = 2 + 7 = 9
```

---

### Example 2

**Input**

```text
nums = [3,2,4]
target = 6
```

**Output**

```text
[1,2]
```

---

### Example 3

**Input**

```text
nums = [3,3]
target = 6
```

**Output**

```text
[0,1]
```

---

# Approach

Use a **Hash Map (`Map`)** to store previously visited numbers and their indices.

For each element:

1. Calculate the complement.
2. Check if the complement already exists in the map.
3. If it exists, return the stored index and current index.
4. Otherwise, store the current number and its index.

This allows solving the problem in a single traversal.

---

# Algorithm

```text
Create an empty Map.

Loop through the array:

    complement = target - currentNumber

    If complement exists in Map:
        return [storedIndex, currentIndex]

    Store currentNumber and currentIndex in Map
```

---

# Dry Run

## Input

```text
nums = [2,7,11,15]
target = 9
```

### Iteration 1

```
i = 0

current = 2

complement = 7

Map = {}

7 not found

Store

2 → 0
```

### Map

```
{
    2 => 0
}
```

---

### Iteration 2

```
i = 1

current = 7

complement = 2

2 exists in Map
```

Return

```
[0,1]
```

---

# JavaScript Solution

```javascript
var twoSum = function(nums, target) {

    const map = new Map();

    for (let i = 0; i < nums.length; i++) {

        const complement = target - nums[i];

        if (map.has(complement)) {
            return [map.get(complement), i];
        }

        map.set(nums[i], i);
    }

};
```

---

# Complexity Analysis

| Operation | Complexity |
| --------- | ---------- |
| Time      | O(n)       |
| Space     | O(n)       |

---

# Why Use `Map`?

`Map` provides constant-time lookup and insertion.

Example:

```javascript
const map = new Map();

map.set(2, 0);

map.has(2); // true

map.get(2); // 0
```

Using `Map` makes the solution efficient and avoids nested loops.

---

# Key Interview Points

* Uses a Hash Map for constant-time lookup.
* Traverses the array only once.
* Stores previously seen numbers and their indices.
* Returns the answer immediately when the complement is found.
* Optimal solution with **O(n)** time complexity.

---

# Tags

* Array
* Hash Map
* JavaScript
* LeetCode Easy
* Interview Preparation
