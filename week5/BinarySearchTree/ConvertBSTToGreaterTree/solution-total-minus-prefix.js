/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * Total minus prefix, using a normal (ascending) in-order traversal.
 *
 * 1. Sum every key in the tree: `total`.
 * 2. Walk in ascending order keeping `smaller`, the sum of keys already seen.
 *    For each node, keys >= it add up to `total - smaller`.
 *
 * Useful when you only have (or prefer) a standard left -> node -> right
 * traversal instead of reversing the order.
 *
 * @param {TreeNode} root
 * @return {TreeNode}
 */
var convertBST = function (root) {
  const sumAll = (node) => (node ? node.val + sumAll(node.left) + sumAll(node.right) : 0);
  const total = sumAll(root);

  let smaller = 0;

  const inorder = (node) => {
    if (!node) return;
    inorder(node.left);

    const original = node.val;
    node.val = total - smaller;
    smaller += original;

    inorder(node.right);
  };

  inorder(root);
  return root;
};

module.exports = convertBST;
