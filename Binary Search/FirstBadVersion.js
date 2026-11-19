// First Bad Version – LeetCode (JavaScript)
// Problem: You are given n versions of a product. 
// Some versions are good, and after a certain version, all versions become bad.

// Your task is to find the first bad version.

// We use Binary Search to solve this problem efficiently.
// 1. Example
n = 5
bad = 4


// Versions:
// 1

// Good
// 2

// Good
// 3

// Good
// 4

// Bad
// 5

// Bad

// First bad version = 4


// API function provided by LeetCode
// isBadVersion(version)

// Main function
var solution = function (isBadVersion) {

    return function (n) {

        // Step 1: Initialize two pointers
        let left = 1;
        let right = n;

        // Step 2: Continue until search space is empty
        while (left < right) {

            // Step 3: Find middle version
            let mid = Math.floor((left + right) / 2);

            // Step 4: Check whether mid is bad
            if (isBadVersion(mid)) {

                // Mid is bad.
                // First bad version can be mid or before mid.
                right = mid;

            } else {

                // Mid is good.
                // First bad version must be after mid.
                left = mid + 1;
            }
        }

        // Step 5: Return first bad version
        return left;
    };
};