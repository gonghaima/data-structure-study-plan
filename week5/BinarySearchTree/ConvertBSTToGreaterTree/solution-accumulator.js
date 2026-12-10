/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * Reverse in-order recursion that passes the running sum through
 * parameters and return values instead of a shared outer variable.
 *
 * update(node, acc): `acc` is the sum of every key larger than the whole
 * subtree rooted at `node`. It rewrites that subtree and returns the new
 * running sum (acc + sum of all keys in the subtree).
 *
 * @param {TreeNode} root
 * @return {TreeNode}
 */
var convertBST = function (root) {
  const update = (node, acc) => {
    if (!node) return acc;

    const afterRight = update(node.right, acc);
    node.val += afterRight;
    return update(node.left, node.val);
  };

  update(root, 0);
  return root;
};

module.exports = convertBST;