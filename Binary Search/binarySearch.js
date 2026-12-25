
// function binarySearch(arr, target) {
//     let left = 0;
//     let right = arr.length - 1;

//     while (left <= right) {

//         // Find the middle index
//         let mid = Math.floor((left + right) / 2);

//         // Target found
//         if (arr[mid] === target) {
//             return mid;
//         }

//         // Search in the right half
//         else if (arr[mid] < target) {
//             left = mid + 1;
//         }

//         // Search in the left half
//         else {
//             right = mid - 1;
//         }
//     }

//     // Target not found
//     return -1;
// }

// let arr = [2, 4, 6, 8, 10, 12, 14];
// let target = 10;

// console.log(binarySearch(arr, target));




let arr = [2, 4, 6, 8, 10, 12, 14];
let target = 10;

function binarySearch(arr, target) {

    // Initial values
    let left = 0;         []         // First index = 0
    let right = arr.length - 1;    // Last index = 6

    // Repeat until left crosses right
    while (left <= right) {

        // Calculate middle index
        let mid = Math.floor((left + right) / 2);

        // Example: First iteration
        // left = 0, right = 6
        // mid = Math.floor((0 + 6) / 2) = 3 position
        // arr[3] = 8

        // Check if middle element equals target
        if (arr[mid] === target) {

            // If arr[mid] = 10 and target = 10
            // Target found! Return index
            return mid;
        }

        // Check if middle element is smaller than target
        else if (arr[mid] < target) {

            // Example: 8 < 10 (true)
            // Search right half
            // Move left to mid + 1
            left = mid + 1;

            // left = 3 + 1 = 4
            // mid [4]= 10 value
        }

        // If middle element is greater than target
        else {

            // Example: 12 > 10 (true)
            // Search left half
            // Move right to mid - 1
            right = mid - 1;

            // right = 5 - 1 = 4
        }
    }

    // Target not found
    return -1;  // option
}


// -------------------------------
// Example 1
// -------------------------------

// let arr = [2, 4, 6, 8, 10, 12, 14];
// let target = 10;

// let result = binarySearch(arr, target);

// console.log("Target index:", result);

// OUTPUT: Target index: 4


// -------------------------------
// DRY RUN
// -------------------------------

// Iteration 1:
// left = 0, right = 6
// mid = 3
// arr[3] = 8
// 8 < 10, so left = 4

// Iteration 2:
// left = 4, right = 6
// mid = 5
// arr[5] = 12
// 12 > 10, so right = 4

// Iteration 3:
// left = 4, right = 4
// mid = 4
// arr[4] = 10
// 10 === 10, TARGET FOUND!
// return 4
