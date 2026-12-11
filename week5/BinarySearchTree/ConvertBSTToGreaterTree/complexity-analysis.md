# Complexity Analysis: Convert BST to Greater Tree

This document analyzes the time and space complexity of six solutions for the Convert BST to Greater Tree problem. Let n be the number of nodes and h the height of the tree.

Every solution relies on the same property: an in-order traversal of a BST visits keys in ascending order. Reversing it (right → node → left) visits keys from largest to smallest, so a running sum of the keys seen so far is exactly "this key plus every larger key". Five solutions use that reverse order directly. The sixth uses the normal ascending order and subtracts the smaller keys from the tree's total instead. The solutions differ in how they walk the tree (recursion, a stack, threaded pointers, an array) and in where they keep the running sum.

The input is a valid BST but is **not** guaranteed to be balanced, so h ranges from about log₂ n (balanced) to n (a single chain). With n ≤ 10⁴, a fully skewed tree means up to 10⁴ nested recursive calls.

All solutions modify the tree in place, so none of them allocate an output tree.

---

## Solution: Reverse In-Order Recursion (Shared Sum)

**File:** solution.js

- **Time Complexity:** O(n)
  - Each node is visited once and does O(1) work: add its key to `sum`, then overwrite it.
- **Space Complexity:** O(h)
  - The recursion depth equals the height of the tree: O(log n) when balanced, O(n) when skewed.
  - The running sum is a single variable shared by all calls through a closure.

---

## Solution: Reverse In-Order Recursion (Accumulator Passed and Returned)

**File:** solution-accumulator.js

- **Time Complexity:** O(n)
  - Same traversal as `solution.js`: one visit per node, O(1) work each.
- **Space Complexity:** O(h)
  - The recursion depth is the tree height.
  - No shared variable: each call receives the sum of all larger keys as `acc` and returns the new running total. That makes every call depend only on its arguments, which is easier to reason about.

---

## Solution: Iterative Reverse In-Order (Explicit Stack)

**File:** solution-iterative.js

- **Time Complexity:** O(n)
  - Each node is pushed onto the stack exactly once and popped exactly once.
- **Space Complexity:** O(h)
  - The stack holds the current path down the right side of the unvisited part of the tree, so it never grows beyond the height.
  - Same bound as recursion, but the memory is in an array on the heap. A skewed tree of 10⁴ nodes cannot overflow the call stack.

---

## Solution: Reverse Morris Traversal

**File:** solution-morris.js

- **Time Complexity:** O(n)
  - Finding the leftmost node of a right subtree takes a walk, and it happens twice per node (once to add the temporary link, once to remove it).
  - Each edge is walked a small constant number of times in total, so the overall cost stays linear, with a larger constant than the stack-based versions.
- **Space Complexity:** O(1)
  - No recursion and no stack. The leftmost node of each right subtree has an empty `left` pointer, which temporarily links back to the current node so the traversal can return.
  - Every temporary link is removed on the second visit, so the tree's structure is restored when the function returns.

---

## Solution: In-Order Collect, Then Suffix Sum

**File:** solution-two-pass.js

- **Time Complexity:** O(n)
  - One in-order pass to collect the nodes in ascending order, plus one backwards pass over the array to write the suffix sums.
- **Space Complexity:** O(n)
  - The array holds a reference to every node.
  - The in-order recursion adds O(h), which is dominated by the array.
  - The array stores node references rather than values, so writing `nodes[i].val` updates the tree directly.

---

## Solution: Total Minus Smaller Keys

**File:** solution-total-minus-prefix.js

- **Time Complexity:** O(n)
  - One pass to sum every key, plus one ascending in-order pass. Each visit does O(1) work: the new value is `total - smaller`, then `smaller` grows by the original key.
- **Space Complexity:** O(h)
  - Both passes are recursive, so the depth is the tree height.
  - Walks the tree twice instead of once, but only needs the standard left → node → right traversal.

---

## Summary Table

| Solution                        | Time Complexity | Space Complexity | Notes                                                          |
| ------------------------------- | --------------- | ---------------- | -------------------------------------------------------------- |
| Reverse in-order (shared sum)   | O(n)            | O(h)             | **Standard answer** - one pass, shortest code                  |
| Reverse in-order (accumulator)  | O(n)            | O(h)             | Same pass with no shared variable; the sum is passed and returned |
| Iterative (explicit stack)      | O(n)            | O(h)             | Same order and bounds; cannot overflow the call stack          |
| Reverse Morris traversal        | O(n)            | O(1)             | Optimal space; temporarily changes pointers, hardest to read   |
| Collect, then suffix sum        | O(n)            | O(n)             | Turns it into an array problem; uses the most memory           |
| Total minus smaller keys        | O(n)            | O(h)             | Two passes; uses a normal ascending in-order traversal         |

**Recommendation:**

- Use the reverse in-order recursion (`solution.js`). It is a single O(n) pass, the shortest to write, and the answer most interviewers expect.
- Switch to the explicit-stack version when the tree may be heavily skewed. Here h can reach 10⁴, which is close to where deep recursion becomes risky in JavaScript.
- Use Morris traversal only when O(1) extra space is a stated requirement. It is the most efficient in memory but the easiest to get wrong.
- The two-pass and total-minus-smaller versions are useful stepping stones for understanding the problem, but they do more work than needed.
