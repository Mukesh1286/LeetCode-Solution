// This is LeetCode #643 — Maximum Average Subarray I. It is a great problem to learn the Sliding Window algorithm in JavaScript.
// The main idea is to find the average of a contiguous subarray of exactly k elements and return the maximum average.
// 1. Example
// nums = [1, 12, -5, -6, 50, 3];
// k = 4;


// We need to find the maximum average among all subarrays containing exactly 4 elements.
// The possible windows are:
// Window 1
// 1

// 12

// -5

// -6

// 50

// 3


// Sum = 1 + 12 − 5 − 6 = 2
// Average = 2 / 4 = 0.5

// Window 2
// 1

// 12

// -5

// -6

// 50

// 3


// Sum = 12 − 5 − 6 + 50 = 51
// Average = 51 / 4 = 12.75

// Window 3
// 1

// 12

// -5

// -6

// 50

// 3


// Sum = −5 − 6 + 50 + 3 = 42
// Average = 42 / 4 = 10.5

// Maximum average = 12.75

// 2. JavaScript solution with detailed comments

function findMaxAverage(nums, k) {

    // STEP 1:
    // Calculate the sum of the first k elements.
    // This creates our first window.
    let sum = 0;

    for (let i = 0; i < k; i++) {
        sum =sum + nums[i];
    }

    // STEP 2:
    // Initially, the first window has the maximum sum.
    let maxSum = sum;
                                                                                                                                                                                                                                                                                                       
    // STEP 3:
    // Start from index k because the first k elements
    // have already been added.
    for (let right = k; right < nums.length; right++) {

        // STEP 4:
        // Remove the element that leaves the window.
        // Its index is right - k.
        sum = sum -  nums[right - k];

// // Remove the element that is leaving the window
// sum = sum - nums[right - k];



// // Add the new element entering the window
// sum = sum + nums[right];

        // STEP 5:
        // Add the new element entering the window.
        sum =sum + nums[right];

        // STEP 6:
        // Save the largest window sum found so far.
        maxSum = Math.max(maxSum, sum);
    }

    // STEP 7:
    // Every window contains exactly k elements.
    // Average = sum / number of elements.
    return maxSum / k;
}

// Example
console.log(
    findMaxAverage([1, 12, -5, -6, 50, 3], 4)
);

// Output: 12.75


























function findMaxAverage(nums, k) {

    // STEP 1: Calculate the sum of the first k elements.
    // These elements create our first window.
    //
    // Example:
    // nums = [1, 12, -5, -6, 50, 3]
    // k = 4
    //
    // First window = [1, 12, -5, -6]
    // sum = 1 + 12 + (-5) + (-6) = 2

    let sum = 0;

    for (let i = 0; i < k; i++) {
        sum = sum + nums[i];
    }


    // STEP 2: Initially, the first window has the maximum sum.
    //
    // First window sum = 2
    // So, maxSum = 2

    let maxSum = sum;


    // STEP 3: Slide the window one element to the right.
    //
    // We already added the first k elements:
    // Index 0, 1, 2, 3
    //
    // The next new element is at index k = 4.
    // nums[4] = 50
    //
    // So, start right from k.

    for (let right = k; right < nums.length; right++) {


        // STEP 4: Remove the element that leaves the window.
        //
        // Example: right = 4, k = 4
        //
        // Previous window = [1, 12, -5, -6]
        // New window      = [12, -5, -6, 50]
        //
        // The number 1 leaves the window.
        // Its index is:
        // right - k = 4 - 4 = 0
        //
        // nums[0] = 1
        //
        // Old sum = 2
        // Remove 1:
        // sum = 2 - 1 = 1

        sum = sum - nums[right - k];


        // STEP 5: Add the new element entering the window.
        //
        // right = 4
        // nums[right] = nums[4] = 50
        //
        // Current sum = 1
        // Add 50:
        // sum = 1 + 50 = 51
        //
        // New window = [12, -5, -6, 50]
        // New window sum = 51

        sum = sum + nums[right];


        // STEP 6: Update the maximum sum.
        //
        // Previous maxSum = 2
        // Current window sum = 51
        //
        // maxSum = Math.max(2, 51)
        // maxSum = 51

        maxSum = Math.max(maxSum, sum);
    }


    // STEP 7: Return the maximum average.
    //
    // Every window contains exactly k elements.
    // Average = maximum sum / k
    //
    // maxSum = 51
    // k = 4
    //
    // Average = 51 / 4 = 12.75

    return maxSum / k;
}


// Example
console.log(
    findMaxAverage([1, 12, -5, -6, 50, 3], 4)
);

// Output: 12.75