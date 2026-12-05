/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * Reverse in-order traversal (right -> node -> left).
 * In a BST this visits keys from largest to smallest, so a running sum
 * of everything visited so far is exactly "this key + all greater keys".
 *
 * @param {TreeNode} root
 * @return {TreeNode}
 */
var convertBST = function (root) {
  let sum = 0;

  const visit = (node) => {
    if (!node) return;

    visit(node.right);
    sum += node.val;
    node.val = sum;
    visit(node.left);
  };

  visit(root);
  return root;
};

module.exports = convertBST;
