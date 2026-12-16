/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * Collect, sort, rewrite.
 *
 * 1. An in-order traversal collects the nodes in the order a valid BST
 *    would hold its values in ascending order.
 * 2. Copy their values out and sort them: this is what the in-order
 *    sequence should look like.
 * 3. Write the sorted values back into the nodes in the same order.
 *
 * It does not need to reason about which two nodes were swapped, and it
 * would still work if more than two values were out of place. The cost is
 * O(n log n) time for the sort and O(n) space for the arrays.
 *
 * @param {TreeNode} root
 * @return {void} Do not return anything, modify root in-place instead.
 */
var recoverTree = function (root) {
  const nodes = [];

  const inorder = (node) => {
    if (!node) return;
    inorder(node.left);
    nodes.push(node);
    inorder(node.right);
  };

  inorder(root);

  // Numeric comparator: the default sort compares values as strings
  const values = nodes.map((node) => node.val).sort((a, b) => a - b);

  nodes.forEach((node, i) => {
    node.val = values[i];
  });
};

module.exports = recoverTree;
