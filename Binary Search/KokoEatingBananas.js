// Example:
// piles = [3, 6, 7, 11];
// h = 8;


// Suppose Koko eats 4 bananas per hour.

// k = 4;
// Output = 4;


var minEatingSpeed = function(piles, h) {

    // Step 1: Find minimum and maximum possible speed
    let left = 1;
    let right = Math.max(...piles);

    // Step 2: Binary Search
    while (left < right) {

        // Calculate middle speed
        let mid = Math.floor((left + right) / 2);

        // Step 3: Calculate total hours required
        let totalHours = 0;

        for (let i = 0; i < piles.length; i++) {

            // Calculate hours needed for each pile
            totalHours += Math.ceil(piles[i] / mid);
        }

        // Step 4: Check whether Koko can finish within h hours
        if (totalHours <= h) {

            // Speed is sufficient.
            // Try a smaller speed.
            right = mid;

        } else {

            // Speed is too slow.
            // Increase the speed.
            left = mid + 1;
        }
    }

    // Step 5: Return minimum eating speed
    return left;
};