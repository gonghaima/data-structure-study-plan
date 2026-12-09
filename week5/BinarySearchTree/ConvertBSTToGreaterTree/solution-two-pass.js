/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * Two passes: flatten, then rewrite.
 *
 * 1. A normal in-order traversal collects the nodes in ascending key order.
 * 2. Walk that list from the end, keeping a running suffix sum, and write
 *    the sum back into each node.
 *
 * Easy to reason about because it turns the tree problem into an array
 * problem, at the cost of O(n) extra space for the list.
 *
 * @param {TreeNode} root
 * @return {TreeNode}
 */
var convertBST = function (root) {
  const nodes = [];

  const inorder = (node) => {
    if (!node) return;
    inorder(node.left);
    nodes.push(node);
    inorder(node.right);
  };

  inorder(root);

  let sum = 0;
  for (let i = nodes.length - 1; i >= 0; i--) {
    sum += nodes[i].val;
    nodes[i].val = sum;
  }

  return root;
};

module.exports = convertBST;
