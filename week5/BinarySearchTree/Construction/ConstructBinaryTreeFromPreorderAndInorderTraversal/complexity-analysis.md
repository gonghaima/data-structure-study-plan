# Complexity Analysis: Construct Binary Tree from Preorder and Inorder Traversal

This document analyzes the time and space complexity of four solutions for the Construct Binary Tree from Preorder and Inorder Traversal problem. Let n be the number of nodes (the length of each array) and h the height of the tree.

Every solution relies on the same two facts:

- **Preorder** is root → left subtree → right subtree, so the next unused value in `preorder` is always the root of the subtree being built.
- **Inorder** is left subtree → root → right subtree, so the root's position in `inorder` separates the left subtree's values from the right subtree's.

Because all values are unique, these two traversals determine exactly one tree. The solutions differ in how they find the root's position in `inorder` (a map, a linear search, or not at all) and in how they track each subtree's range (index bounds, array copies, a stop value, or a stack).

The tree is **not** guaranteed to be balanced, so h ranges from about log₂ n (balanced) to n (a single chain). With n ≤ 3000, a fully skewed tree means up to 3000 nested recursive calls.

All space figures below exclude the output tree itself, which is always O(n) - one node per value.

---

## Solution: Recursive Divide and Conquer with a Value → Index Map

**File:** solution.js

- **Time Complexity:** O(n)
  - Building the map takes one pass over `inorder`.
  - Each recursive call creates one node and does O(1) work: read the next preorder value, look up its inorder index, then recurse.
- **Space Complexity:** O(n)
  - The map holds one entry per value.
  - The recursion depth adds O(h), which is dominated by the map.
  - Passing `lo`/`hi` bounds and a shared `preIndex` means no part of either array is ever copied.

---

## Solution: Iterative Construction with a Stack

**File:** solution-iterative.js

- **Time Complexity:** O(n)
  - Each preorder value becomes a node and is pushed onto the stack exactly once, and popped at most once.
  - The inorder pointer `j` only moves forward, so the inner `while` loop runs at most n times in total across the whole build.
- **Space Complexity:** O(h)
  - The stack holds the current path of nodes whose right child is not yet decided, so it never grows beyond the height.
  - No map and no recursion, so a 3000-node chain cannot overflow the call stack.

---

## Solution: Recursive with Array Slices

**File:** solution-slice.js

- **Time Complexity:** O(n²) worst case, O(n log n) when balanced
  - Each call searches its range with `indexOf` and copies its two halves of both arrays with `slice`, so a call on k values costs O(k).
  - In a skewed tree each level's range shrinks by only one value: n + (n − 1) + ... + 1 ≈ n²/2.
  - In a balanced tree the ranges halve at each level, giving about n of work per level over log₂ n levels.
- **Space Complexity:** O(n²) worst case, O(n) when balanced
  - The copies along the current recursion path are all alive at once. In a skewed tree they have sizes n, n − 1, n − 2, ..., which adds up to O(n²). In a balanced tree they halve: n + n/2 + n/4 + ... ≈ 2n.
  - The recursion depth adds O(h).
  - The shortest and easiest version to explain, but it pays for that in searching and copying. At n ≤ 3000 the cost is still small in practice.

---

## Solution: Recursive with a Stop Value

**File:** solution-stop-value.js

- **Time Complexity:** O(n)
  - The preorder pointer `p` and the inorder pointer `q` only move forward, each n steps in total.
  - Each call does O(1) work. There are n calls that create a node and n + 1 that return `null`.
- **Space Complexity:** O(h)
  - Only the recursion stack. No map is built and nothing is copied.
  - Each call is told only the value at which its subtree ends in `inorder` (its nearest ancestor that has the subtree on its left), instead of an index range.

---

## Summary Table

| Solution                    | Time Complexity        | Space Complexity       | Notes                                                       |
| --------------------------- | ---------------------- | ---------------------- | ----------------------------------------------------------- |
| Recursive + index map       | O(n)                   | O(n)                   | **Standard answer** - optimal time, easiest to explain      |
| Iterative stack             | O(n)                   | O(h)                   | No recursion, no map; harder to follow                      |
| Recursive with slices       | O(n²) worst, O(n log n) balanced | O(n²) worst, O(n) balanced | Shortest code; searches and copies the arrays at every level |
| Recursive with stop value   | O(n)                   | O(h)                   | Optimal time and space in about ten lines; hardest idea     |

**Recommendation:**

- Use the recursive solution with the index map (`solution.js`). It is O(n), clearly follows the problem's two key facts, and is the answer most interviewers expect.
- Use the iterative stack version when recursion depth is a concern, or when you want to avoid the map's O(n) memory.
- The stop-value version matches the iterative one's O(h) space while staying recursive. It is worth knowing as an elegant follow-up, but it is harder to derive under pressure.
- Avoid the slice version beyond a first sketch. It is the easiest to write, but `indexOf` and `slice` make it quadratic on skewed trees.
