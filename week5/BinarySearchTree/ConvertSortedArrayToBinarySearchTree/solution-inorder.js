/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * In-order simulation.
 * An in-order traversal of a BST visits values in sorted order, so build
 * the tree in in-order sequence: create the left subtree first, then take
 * the next unused value from nums for the current node, then build the
 * right subtree. The [lo, hi] range only decides the tree's shape (how many
 * nodes go on each side); the values come from a single pointer that walks
 * nums left to right.
 *
 * @param {number[]} nums
 * @return {TreeNode}
 */
var sortedArrayToBST = function (nums) {
  let next = 0;

  const build = (lo, hi) => {
    if (lo > hi) return null;

    const mid = Math.floor((lo + hi) / 2);
    const left = build(lo, mid - 1);
    const node = { val: nums[next++], left, right: null };
    node.right = build(mid + 1, hi);
    return node;
  };

  return build(0, nums.length - 1);
};

module.exports = sortedArrayToBST;
