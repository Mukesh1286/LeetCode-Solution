// Search in Rotated Sorted Array – LeetCode 33 🟡 Medium
// Topic: Binary Search
// Language: JavaScript
// Difficulty: Medium

// The goal is to find the index of a target element in a rotated sorted array using O(log n) time complexity.
// 1. Understand the problem
// A rotated sorted array is an array that was originally sorted but rotated at some position.

// Example:
// nums = [4, 5, 6, 7, 0, 1, 2];
// target = 0;


// Originally sorted:
// [0, 1, 2, 4, 5, 6, 7]


// After rotation:
// [4, 5, 6, 7, 0, 1, 2]


// We need to find target = 0.

// Target = 0
// Found at index 4

let nums = [4, 5, 6, 7, 0, 1, 2];
let target = 0;


var search = function(nums, target) {

    // Step 1: Initialize two pointers
    let left = 0;
    let right = nums.length - 1;

    // Step 2: Run Binary Search
    while (left <= right) {

        // Find middle index
        let mid = Math.floor((left + right) / 2);

        // Step 3: Check if target is found
        if (nums[mid] === target) {
            return mid;
        }

        // Step 4: Check if LEFT HALF is sorted
        if (nums[left] <= nums[mid]) {

            // Check whether target is inside left half
            if (target >= nums[left] && target < nums[mid]) {  ///----------------

                // Search in left half
                right = mid - 1;

            } else {

                // Search in right half
                left = mid + 1;
            }

        } else {

            // RIGHT HALF is sorted

            // Check whether target is inside right half
            if (target > nums[mid] && target <= nums[right]) {

                // Search in right half
                left = mid + 1;

            } else {

                // Search in left half
                right = mid - 1;
            }
        }
    }

    // Target not found
    return -1;
};