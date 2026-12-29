/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * Recursive with array slices.
 *
 * The last value of postorder is the root. Its position `mid` in inorder
 * says how many values are in the left subtree, which splits both arrays:
 *   inorder:   [left subtree (mid values) | root | right subtree]
 *   postorder: [left subtree (mid values) | right subtree | root]
 * Recurse on the matching slices.
 *
 * Each call gets its own copies, so unlike the shared-index solutions the
 * order of the two recursive calls does not matter. The cost is that every
 * call copies its slices and searches with indexOf: O(n^2) in the worst case.
 *
 * @param {number[]} inorder
 * @param {number[]} postorder
 * @return {TreeNode}
 */
var buildTree = function (inorder, postorder) {
  if (!postorder.length) return null;

  const rootVal = postorder[postorder.length - 1];
  const mid = inorder.indexOf(rootVal);

  return {
    val: rootVal,
    left: buildTree(inorder.slice(0, mid), postorder.slice(0, mid)),
    right: buildTree(inorder.slice(mid + 1), postorder.slice(mid, -1)),
  };
};

module.exports = buildTree;
