/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * Iterative reverse in-order traversal with an explicit stack.
 * Same right -> node -> left order as the recursive version, but the stack
 * lives on the heap, so a 10^4-node skewed tree cannot overflow the call stack.
 *
 * @param {TreeNode} root
 * @return {TreeNode}
 */
var convertBST = function (root) {
  const stack = [];
  let node = root;
  let sum = 0;

  while (node || stack.length) {
    // Walk as far right as possible: the largest unvisited key ends up on top
    while (node) {
      stack.push(node);
      node = node.right;
    }

    node = stack.pop();
    sum += node.val;
    node.val = sum;

    // Next: the keys smaller than this one
    node = node.left;
  }

  return root;
};

module.exports = convertBST;
