/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * Recursive in-order traversal that spots the out-of-order pairs.
 *
 * In-order visits a valid BST in ascending order. Swapping two values
 * creates "drops" where prev.val > node.val:
 *   - values next to each other in sorted order -> one drop
 *     (the swapped nodes are prev and node of that drop);
 *   - values further apart -> two drops
 *     (the first node is prev of the first drop, the second is node of the last).
 * Recording `first` once and always updating `second` covers both cases.
 *
 * @param {TreeNode} root
 * @return {void} Do not return anything, modify root in-place instead.
 */
var recoverTree = function (root) {
  let prev = null;
  let first = null;
  let second = null;

  const inorder = (node) => {
    if (!node) return;

    inorder(node.left);

    if (prev && prev.val > node.val) {
      if (!first) first = prev;
      second = node;
    }
    prev = node;

    inorder(node.right);
  };

  inorder(root);

  [first.val, second.val] = [second.val, first.val];
};

module.exports = recoverTree;
