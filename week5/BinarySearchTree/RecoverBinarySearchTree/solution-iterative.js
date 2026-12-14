/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * Iterative in-order traversal with an explicit stack.
 * Same left -> node -> right order and the same drop detection as the
 * recursive version, but the stack lives on the heap, so a deeply skewed
 * tree cannot overflow the call stack.
 *
 * @param {TreeNode} root
 * @return {void} Do not return anything, modify root in-place instead.
 */
var recoverTree = function (root) {
  const stack = [];
  let node = root;
  let prev = null;
  let first = null;
  let second = null;

  while (node || stack.length) {
    // Walk as far left as possible: the smallest unvisited value ends up on top
    while (node) {
      stack.push(node);
      node = node.left;
    }

    node = stack.pop();

    if (prev && prev.val > node.val) {
      if (!first) first = prev;
      second = node;
    }
    prev = node;

    // Next: the values larger than this one
    node = node.right;
  }

  [first.val, second.val] = [second.val, first.val];
};

module.exports = recoverTree;
