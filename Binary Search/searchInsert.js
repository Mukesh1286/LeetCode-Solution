// LeetCode 35 – Search Insert Position (JavaScript)
// Let's solve this using Binary Search, with explanations and dry-run comments directly inside the code.
// 1. Problem understanding
// Given a sorted array of distinct integers and a target value:
// - If the target exists, return its index.
// - If the target does not exist, return the index where it should be inserted to maintain sorted order.
// Example 1:
// Input:
// nums = [1, 3, 5, 6]
// target = 5

// Output: 2

// Explanation:
// 5 already exists at index 2.


// Example 2:
// Input:
// nums = [1, 3, 5, 6]
// target = 2

// Output: 1

// Explanation:
// 2 should be inserted between 1 and 3.


// 2. JavaScript solution with comments inside code
// Binary Search – O(log n)



function searchInsert(nums, target) {

    // Step 1: Initialize left and right pointers
    let left = 0;
    let right = nums.length - 1;

    // Step 2: Run Binary Search
    while (left <= right) {

        // Step 3: Find middle index
        let mid = Math.floor((left + right) / 2);

        // Example:
        // nums = [1, 3, 5, 6]
        // target = 2
        //
        // left = 0, right = 3
        // mid = Math.floor((0 + 3) / 2)
        // mid = 1
        // nums[mid] = 3i

          
        // Step 4: If target is found
        if (nums[mid] === target) {

            // Return existing index
            return mid;
        }

        // Step 5: If target is greater than middle element
        else if (nums[mid] < target) {

            // Search in right half
            left = mid + 1;

        }

        // Step 6: If target is smaller than middle element
        else {

            // Search in left half
            right = mid - 1;

        }
    }

    // Step 7: Target is not found
    // left represents the correct insertion position
    return left;
}


// Example 1
let nums = [1, 3, 5, 6];
let target = 2;

console.log(searchInsert(nums, target));

// Output: 1






// 3. Dry Run – Step by Step
// Input:
// nums = [1, 3, 5, 6]
// target = 2


// Iteration 1
// left = 0;
// right = 3;

// mid = Math.floor((0 + 3) / 2);
// // mid = 1

// nums[mid] = 3;

// // Compare:
// 3 === 2  // false
// 3 < 2    // false

// // Execute else:
// right = mid - 1;

// // right = 1 - 1 = 0


// Iteration 2
// left = 0;
// right = 0;

// mid = Math.floor((0 + 0) / 2);
// // mid = 0

// nums[mid] = 1;

// // Compare:
// 1 === 2  // false
// 1 < 2    // true

// // Execute else if:
// left = mid + 1;

// // left = 0 + 1 = 1


// Iteration 3
// left = 1;
// right = 0;

// // Check while condition:
// left <= right

// 1 <= 0  // false

// // Loop stops!


// Now:
// return left;

// // return 1


// Final Answer: 1