// 🔍 Minimum Size Subarray Sum — LeetCode 209
// This problem uses the Sliding Window pattern.

// Don't worry! I'll explain it step by step with an easy example.
// 1. Problem in simple words
// You are given:
// - An array of positive numbers.
// - A target value.
// Find the minimum length of a continuous subarray whose sum is greater than or equal to the target.

// If no such subarray exists, return 0.

// Example:
// nums = [2, 3, 1, 2, 4, 3];
// target = 7;


// We need a continuous subarray with sum at least 7.

// Possible subarrays:
// [2, 3, 1, 2]       Sum = 8, length = 4

// [3, 1, 2, 4]       Sum = 10, length = 4

// [4, 3]             Sum = 7, length = 2


// The shortest subarray is:
// [4, 3]


// Answer = 2


function minSubArrayLen(target, nums) {

  let left = 0;
  let sum = 0;

  let minLength = Infinity;

  for (let right = 0; right < nums.length; right++) {

    // Add current number
    sum = sum + nums[right];

    // Shrink window while sum >= target
    while (sum >= target) {

      let length = right - left + 1;

      minLength = Math.min(minLength, length);

      // Remove left number
      sum = sum - nums[left];

      left++;
    }
  }

  return minLength === Infinity ? 0 : minLength;
}

console.log(minSubArrayLen(7, [2, 3, 1, 2, 4, 3]));







function minSubArrayLen(target, nums) {

  // Starting position of the sliding window
  let left = 0;

  // Stores the sum of the current window
  let sum = 0;

  // Stores the minimum valid subarray length
  let minLength = Infinity;

  // Move right pointer through the entire array
  for (let right = 0; right < nums.length; right++) {

    // Add the current element to the window sum
    sum = sum + nums[right];

    // If sum >= target, we found a valid subarray
    while (sum >= target) {

      // Calculate current window length
      // +1 because both left and right indexes are included
      let length = right - left + 1;

      // Update minimum length if current length is smaller
      minLength = Math.min(minLength, length);

      // Remove the leftmost element from the window sum
      sum = sum - nums[left];

      // Move left pointer forward to shrink the window
      left++;
    }
  }

  // If no valid subarray was found, return 0
  // Otherwise, return the smallest subarray length
  return minLength === Infinity ? 0 : minLength;
}

// Example input
let target = 7;
let nums = [2, 3, 1, 2, 4, 3];

// Call the function
let result = minSubArrayLen(target, nums);

// Print the answer
console.log(result);




// Example input
// let target = 7;
// let nums = [2, 3, 1, 2, 4, 3];

function minSubArrayLen(target, nums) {

  // left = starting index of current window
  let left = 0;

  // sum = total of current window elements
  let sum = 0;

  // Store the smallest valid window length
  let minLength = Infinity;

  // Example: right moves from index 0 to 5
  for (let right = 0; right < nums.length; right++) {

    // Add current number to sum
    // Example: nums[0] = 2, sum = 0 + 2 = 2
    sum = sum + nums[right];

    // If current sum >= target, window is valid   <------------------------
    while (sum >= target) {

      // Calculate current window length
      // Example: right = 3, left = 0
      // Length = 3 - 0 + 1 = 4
      let length = right - left + 1;

      // Keep the smallest length
      minLength = Math.min(minLength, length);

      // Remove the leftmost number
      // Example: sum = 8 - nums[0] is 2 = 6
      sum = sum - nums[left];

      // Move left pointer forward
      // Example: left = 0 becomes 1
      left++;
    }
  }

  // If no valid subarray exists, return 0
  // Otherwise, return the minimum length
  return minLength === Infinity ? 0 : minLength;
}



// Function call
console.log(minSubArrayLen(target, nums));

// Output: 2


// We have:
// let target = 7;
// let nums = [2, 3, 1, 2, 4, 3];


// Step 1: How did we get sum = 8?
// We move right and add numbers one by one.
// nums = [2, 3, 1, 2, 4, 3]

//          2 + 3 + 1 + 2 = 8
//          └───────────┘
//           Current Window


// Our variables:
// left = 0;
// right = 3;
// sum = 8;


// Because:
// sum = nums[0] + nums[1] + nums[2] + nums[3];

// sum = 2 + 3 + 1 + 2;

// sum = 8;


// Step 2: Why do we remove 2?
// Our condition is:
// while (sum >= target)


// Currently:
// sum = 8
// target = 7

// 8 >= 7  // true


// Our window is valid, but we want to find a smaller window.

// So we remove the first element.
// sum = sum - nums[left];


// Remember:
// left = 0;


// Therefore:
// nums[left] = nums[0];


// And:
// nums[0] = 2;


// That's why:
// sum = 8 - 2;

// sum = 6;


// Step 3: Move left forward
// left++;


// Before:
// left = 0

// [2, 3, 1, 2]
//  ↑


// After: <----------------------------------------------
// left = 1

// [2, 3, 1, 2]
//     ↑


// Now our window contains: <-------------------------------------------
// [3, 1, 2]


// Its sum is:
// 3 + 1 + 2 = 6


// Since:
// 6 < 7


// We stop shrinking and move right forward to add another number.

// Visual understanding
// Before removing 2
// 2
// Index 0
// 3
// Index 1
// 1
// Index 2
// 2
// Index 3

// Sum = 8

// Remove nums[left] = nums[0] = 2
// 2
// Removed
// 3
// Index 1
// 1
// Index 2
// 2
// Index 3

// 8 - 2 = 6
// New window = [3, 1, 2]

// Remember this rule
// sum = sum - nums[left];
// left++;


// - nums[left] → tells us which number to remove.
// - sum - nums[left] → removes that number from the current sum.
// - left++ → moves the starting position forward.
// Simple shortcut: When shrinking a sliding window, always remove the number at the current left index, not the right index.