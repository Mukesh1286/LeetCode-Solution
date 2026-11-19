// 1. Understand the Problem
// You are given two sorted arrays:
// nums1 = [1, 3];
// nums2 = [2];


// You need to find the median of both arrays combined.

// First, combine them mentally:
// [1, 2, 3]




var findMedianSortedArrays = function(nums1, nums2) {

    // Step 1: Always perform Binary Search on smaller array
    if (nums1.length > nums2.length) {
        return findMedianSortedArrays(nums2, nums1);
    }

    let m = nums1.length;
    let n = nums2.length;

    // Step 2: Initialize Binary Search pointers
    let left = 0;
    let right = m;

    // Total elements on the left side
    let half = Math.floor((m + n + 1) / 2);

    // Step 3: Binary Search
    while (left <= right) {

        // Partition index of first array
        let i = Math.floor((left + right) / 2);

        // Partition index of second array
        let j = half - i;

        // Step 4: Find boundary values
        let left1 = i === 0 ? -Infinity : nums1[i - 1];
        let right1 = i === m ? Infinity : nums1[i];

        let left2 = j === 0 ? -Infinity : nums2[j - 1];
        let right2 = j === n ? Infinity : nums2[j];

        // Step 5: Check whether partition is correct
        if (left1 <= right2 && left2 <= right1) {

            // Odd total number of elements
            if ((m + n) % 2 === 1) {
                return Math.max(left1, left2);
            }

            // Even total number of elements
            return (
                Math.max(left1, left2) +
                Math.min(right1, right2)
            ) / 2;

        } else if (left1 > right2) {

            // First array has too many elements on left
            right = i - 1;

        } else {

            // First array has too few elements on left
            left = i + 1;
        }
    }

    return 0;
};