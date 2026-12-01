# Complexity Analysis: Convert Sorted Array to Binary Search Tree

This document analyzes the time and space complexity of five solutions for the Convert Sorted Array to Binary Search Tree problem. Let n be the length of `nums`.

Every solution relies on the same idea: the middle element of a sorted range becomes the root, everything to its left builds the left subtree, and everything to its right builds the right subtree. Because the two halves differ in size by at most one, the resulting tree is height-balanced with height ⌈log₂(n + 1)⌉. The solutions differ only in how they walk the ranges (recursion, a stack, a queue, array copies, or an in-order pointer).

All space figures below exclude the output tree itself, which is always O(n) - one node per element.

---

## Solution: Recursive Divide and Conquer (Index Bounds)

**File:** solution.js

- **Time Complexity:** O(n)
  - Each call creates exactly one node and does O(1) work besides its two recursive calls, so there are n node-creating calls (plus n + 1 calls that hit an empty range and return `null`).
- **Space Complexity:** O(log n)
  - The recursion depth equals the tree height, which is ⌈log₂(n + 1)⌉ because the tree is balanced.
  - Passing `lo`/`hi` indexes means no part of the array is ever copied.

---

## Solution: Iterative Divide and Conquer (Explicit Stack)

**File:** solution-iterative.js

- **Time Complexity:** O(n)
  - Each element is popped from the stack exactly once and assigned to one node in O(1).
- **Space Complexity:** O(log n)
  - The stack works depth-first: it holds at most one pending sibling per level along the current path, plus the current node, so its size is bounded by the tree height.
  - Same behavior as the recursive version, with the call stack replaced by an array - useful where deep recursion is a concern.

---

## Solution: Recursive with Array Slices

**File:** solution-slice.js

- **Time Complexity:** O(n log n)
  - Every call copies its two halves with `slice`. Across one level of recursion the copies add up to about n elements, and there are about log₂ n levels, giving O(n log n) copying in total.
- **Space Complexity:** O(n)
  - At any moment, the live copies are those along the current recursion path: n/2 + n/4 + n/8 + ... ≈ n elements. The recursion depth adds O(log n).
  - The shortest and easiest version to read, but it pays for that in copying.

---

## Solution: In-Order Simulation

**File:** solution-inorder.js

- **Time Complexity:** O(n)
  - Builds nodes in in-order sequence (left subtree, node, right subtree). The `[lo, hi]` range only sets the tree's shape; values come from a single pointer that walks `nums` once from left to right.
- **Space Complexity:** O(log n)
  - The recursion depth is the tree height.
  - For an array, this is a roundabout version of the first solution. It matters because it never needs random access to the middle element, which makes it the standard O(n) approach for LeetCode 109 (Convert Sorted List to Binary Search Tree).

---

## Solution: Level-Order Construction (BFS Queue)

**File:** solution-bfs.js

- **Time Complexity:** O(n)
  - Each node is enqueued and processed exactly once.
  - The queue is read with a `head` index rather than `queue.shift()`. `shift()` is O(n) per call in JavaScript and would make the whole solution O(n²).
- **Space Complexity:** O(n)
  - Breadth-first order holds an entire level at once, and the bottom level of a balanced tree has about n/2 nodes.
  - In this implementation the queue array is never shrunk, so it ends up holding all n entries.

---

## Summary Table

| Solution                          | Time Complexity | Space Complexity | Notes                                                              |
| --------------------------------- | --------------- | ---------------- | ------------------------------------------------------------------ |
| Recursive (index bounds)          | O(n)            | O(log n)         | **Standard answer** - optimal, short, no copying                   |
| Iterative (explicit stack)        | O(n)            | O(log n)         | Same tree and bounds, no recursion                                 |
| Recursive with slices             | O(n log n)      | O(n)             | Easiest to read, but copies the array at every level               |
| In-order simulation               | O(n)            | O(log n)         | Sequential access only - the technique to reuse for LeetCode 109   |
| Level-order (BFS queue)           | O(n)            | O(n)             | Builds top-down by level; queue grows to the width of the tree     |

**Recommendation:**

- Use the recursive index-bounds solution (`solution.js`). It is optimal in time and space and is the answer most interviewers expect.
- Switch to the explicit-stack version if recursion depth is a concern. For this problem it rarely is: n ≤ 10⁴ gives a height of only 14.
- Avoid the slice version beyond quick prototyping, since it adds a log n factor of copying.
- Learn the in-order simulation for LeetCode 109, where the input is a linked list and the middle cannot be reached in O(1).
