
// 1. Example
// Suppose we have this linked list:
// 1 → 2 → 3 → 4 → 5 → null


// We need to reverse it:
// 5 → 4 → 3 → 2 → 1 → null

var reverseList = function(head) {

    // Initially, previous is null
    let prev = null;

    // Current starts from the head node
    let current = head;

    // Continue until current becomes null
    while (current !== null) {

        // Step 1: Store the next node
        let next = current.next;

        // Step 2: Reverse the current node's pointer
        current.next = prev;

        // Step 3: Move prev one step forward
        prev = current;

        // Step 4: Move current one step forward
        current = next;
    }

    // Previous is now the new head
    return prev;
};



// next = current.next;  // 2
// current.next = prev;  // 1 → null
// prev = current;       // prev = 1
// current = next;       // current = 2

