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
 * Postorder is left subtree, right subtree, root, so reading it from the
 * END gives root, right subtree, left subtree: the next unused value from
 * the back of `postorder` is always the root of the subtree being built.
 * Inorder is left subtree, root, right subtree, so finding that root in
 * `inorder` splits the range into the left and right subtrees.
 *
 * Because postorder is read backwards, the RIGHT subtree must be built
 * before the left one.
 *
 * @param {number[]} inorder
 * @param {number[]} postorder
 * @return {TreeNode}
 */
var buildTree = function (inorder, postorder) {
  const indexOf = new Map();
  inorder.forEach((val, i) => indexOf.set(val, i));

  let postIndex = postorder.length - 1;

  // Build the subtree whose values are inorder[lo..hi]
  const build = (lo, hi) => {
    if (lo > hi) return null;

    const rootVal = postorder[postIndex--];
    const mid = indexOf.get(rootVal);

    // Right first: read backwards, postorder lists the right subtree before the left
    const right = build(mid + 1, hi);
    const left = build(lo, mid - 1);

    return { val: rootVal, left, right };
  };

  return build(0, inorder.length - 1);
};

module.exports = buildTree;
