// Example 1:
// nums = [3, 4, 5, 1, 2];

// Output: 1


// Example 2:
// nums = [4, 5, 6, 7, 0, 1, 2];

// Output: 0


// Example 3:
let nums = [11, 13, 15, 17];

// Output: 11


// 2. Visualize the array
// Original sorted array:
// [1, 2, 3, 4, 5]


// After rotation:
// [3, 4, 5, 1, 2]

var findMin = function(nums) {

    // Step 1: Initialize two pointers
    let left = 0;
    let right = nums.length - 1;

    // Step 2: Run Binary Search
    while (left < right) {

        // Find middle index
        let mid = Math.floor((left + right) / 2);

        // Step 3: Compare middle element with right element
        if (nums[mid] > nums[right]) {

            // Minimum is in the right half
            left = mid + 1;

        } else {

            // Minimum is at mid or in the left half
            right = mid;
        }
    }

    // Step 4: Return minimum element
    return nums[left];
};