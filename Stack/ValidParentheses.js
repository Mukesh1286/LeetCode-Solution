
function isValid(s) {

    // Step 1: Create an empty stack
    // We will store opening brackets here
    let stack = [];

    // Step 2: Create matching bracket pairs
    let pairs = {
        ')': '(',
        '}': '{',
        ']': '['
    };

    // Step 3: Loop through every character
    for (let i = 0; i < s.length; i++) {

        let char = s[i];

        // Step 4: Check if it is an opening bracket
        if (char === '(' || char === '{' || char === '[') {

            // Store opening bracket in stack
            stack.push(char);

        } else {

            // Step 5: Remove the last opening bracket
            let last = stack.pop();

            // Step 6: Check if brackets match
            if (last !== pairs[char]) {

                // No matching bracket found
                return false;
            }
        }
    }

    // Step 7: Stack must be empty
    // If brackets are left unmatched, return false
    return stack.length === 0;
}


// Example 1
let s = "()";

console.log(isValid(s));
// Output: true


// Example 2
let s2 = "([{}])";

console.log(isValid(s2));
// Output: true


// Example 3
let s3 = "(]";

console.log(isValid(s3));
// Output: false
