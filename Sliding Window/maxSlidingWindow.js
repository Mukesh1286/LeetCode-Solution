// LeetCode 239 — Sliding Window Maximum
// Let's learn this problem from the beginning using simple JavaScript, comments, and a step-by-step dry run.
// 1. Problem in simple words
// You are given:
// - An array of numbers.
// - A window size k.
// Find the largest number in every window as the window moves from left to right.

// Example:
// nums = [1, 3, -1, -3, 5, 3, 6, 7];
// k = 3;


// Expected output:
// [3, 3, 5, 5, 6, 7]



function maxSlidingWindow(nums, k) {

    // Store indexes of array elements
    let deque = [];

    // Store maximum values of each window
    let result = [];

    // Move right pointer through the array
    for (let right = 0; right < nums.length; right++) {

        // STEP 1: Remove indexes outside the current window
        while (deque.length > 0 && deque[0] <= right - k) {
            deque.shift();
        }

        // STEP 2: Remove smaller elements from the back
        while (
            deque.length > 0 &&
            nums[deque[deque.length - 1]] <= nums[right]
        ) {
            deque.pop();
        }

        // STEP 3: Add current index to deque
        deque.push(right);

        // STEP 4: Check whether window contains k elements
        if (right >= k - 1) {

            // Front index points to the maximum element
            result.push(nums[deque[0]]);
        }
    }

    return result;
}

// Example
let nums = [1, 3, -1, -3, 5, 3, 6, 7];
let k = 3;

console.log(maxSlidingWindow(nums, k));

// Output: [3, 3, 5, 5, 6, 7]