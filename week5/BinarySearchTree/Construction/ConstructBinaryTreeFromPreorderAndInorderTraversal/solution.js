/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * Recursive divide and conquer with a value -> index map.
 *
 * Preorder is root, left subtree, right subtree, so the next unused value
 * in `preorder` is always the root of the subtree being built.
 * Inorder is left subtree, root, right subtree, so finding that root in
 * `inorder` splits the range into the left and right subtrees.
 *
 * The map gives the root's inorder position in O(1) (values are unique),
 * and passing index bounds avoids copying any part of the arrays.
 *
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @return {TreeNode}
 */
var buildTree = function (preorder, inorder) {
  const indexOf = new Map();
  inorder.forEach((val, i) => indexOf.set(val, i));

  let preIndex = 0;

  // Build the subtree whose values are inorder[lo..hi]
  const build = (lo, hi) => {
    if (lo > hi) return null;

    const rootVal = preorder[preIndex++];
    const mid = indexOf.get(rootVal);

    // Left first: preorder lists the whole left subtree before the right one
    const left = build(lo, mid - 1);
    const right = build(mid + 1, hi);

    return { val: rootVal, left, right };
  };

  return build(0, inorder.length - 1);
};

module.exports = buildTree;
