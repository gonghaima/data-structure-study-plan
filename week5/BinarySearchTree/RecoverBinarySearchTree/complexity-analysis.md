# Complexity Analysis: Recover Binary Search Tree

This document analyzes the time and space complexity of four solutions for the Recover Binary Search Tree problem. Let n be the number of nodes and h the height of the tree.

Every solution relies on the same property: an in-order traversal (left → node → right) of a valid BST visits values in ascending order. Swapping two values breaks that order in one or two places, where a value is smaller than the one before it:

- If the swapped values are next to each other in sorted order (e.g. `1 3 2 4`), there is one such spot, and the two wrong nodes are the pair at that spot.
- If they are further apart (e.g. `1 4 3 2 5`), there are two spots. The first wrong node is the larger value at the first spot, and the second is the smaller value at the last spot.

Recording `first` once and updating `second` at every spot handles both cases. Three of the solutions use this check and differ only in how they walk the tree (recursion, a stack, or temporary links). The fourth skips the check and sorts the values instead.

The tree is **not** guaranteed to be balanced, so h ranges from about log₂ n (balanced) to n (a single chain). With n ≤ 1000, even a fully skewed tree is shallow enough for recursion in JavaScript.

All solutions swap **values**, never nodes, so the tree's structure is unchanged and no new tree is allocated.

---

## Solution: Recursive In-Order Traversal

**File:** solution.js

- **Time Complexity:** O(n)
  - Each node is visited once and does O(1) work: compare it with `prev`, possibly record it, then move `prev` forward.
  - The final swap is O(1).
- **Space Complexity:** O(h)
  - The recursion depth equals the height of the tree: O(log n) when balanced, O(n) when skewed.
  - Besides the call stack, only three node references are kept (`prev`, `first`, `second`).

---

## Solution: Iterative In-Order Traversal (Explicit Stack)

**File:** solution-iterative.js

- **Time Complexity:** O(n)
  - Each node is pushed onto the stack exactly once and popped exactly once.
- **Space Complexity:** O(h)
  - The stack holds the current path down the left side of the unvisited part of the tree, so it never grows beyond the height.
  - Same bound as recursion, but the memory is in an array on the heap, so a deeply skewed tree cannot overflow the call stack.

---

## Solution: Morris In-Order Traversal

**File:** solution-morris.js

- **Time Complexity:** O(n)
  - Finding the rightmost node of a left subtree takes a walk, and it happens twice per node (once to add the temporary link, once to remove it).
  - Each edge is walked a small constant number of times in total, so the overall cost stays linear, with a larger constant than the stack-based versions.
- **Space Complexity:** O(1)
  - No recursion and no stack. The rightmost node of each left subtree has an empty `right` pointer, which temporarily links back to the current node so the traversal can return.
  - This is the answer to the question's follow-up.
  - The traversal must run to the end even after both wrong nodes are found, so that every temporary link is removed and the tree's structure is restored.

---

## Solution: Collect, Sort, Rewrite

**File:** solution-sort.js

- **Time Complexity:** O(n log n)
  - The in-order traversal and the rewrite are both O(n). Sorting the n values dominates at O(n log n).
  - The comparator `(a, b) => a - b` is required: the default `sort()` compares values as strings.
- **Space Complexity:** O(n)
  - One array of node references and one array of values, each of length n.
  - The in-order recursion adds O(h), which is dominated by the arrays.
  - It never works out which two nodes were swapped, so it would still produce a valid BST if more than two values were out of place.

---

## Summary Table

| Solution                      | Time Complexity | Space Complexity | Notes                                                          |
| ----------------------------- | --------------- | ---------------- | -------------------------------------------------------------- |
| Recursive in-order            | O(n)            | O(h)             | **Standard answer** - one pass, shortest code                  |
| Iterative in-order (stack)    | O(n)            | O(h)             | Same order and bounds; cannot overflow the call stack          |
| Morris in-order               | O(n)            | O(1)             | Answers the follow-up; temporarily changes pointers            |
| Collect, sort, rewrite        | O(n log n)      | O(n)             | Easiest to get right; ignores the BST ordering and pays for it |

**Recommendation:**

- Use the recursive in-order solution (`solution.js`). It is a single O(n) pass, short to write, and the answer most interviewers expect first.
- Use the explicit-stack version when recursion depth is a concern. With n ≤ 1000 it rarely is here, but the same code scales to larger trees.
- Use Morris traversal when the interviewer asks the follow-up for O(1) space. Remember to let it finish so every temporary link is removed.
- The sort-and-rewrite version is a useful first idea and a correctness baseline, but it is the slowest and uses the most memory.
