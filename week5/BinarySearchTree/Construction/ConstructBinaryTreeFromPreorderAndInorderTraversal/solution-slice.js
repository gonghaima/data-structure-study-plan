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
 * preorder[0] is the root. Its position `mid` in inorder says how many
 * values are in the left subtree, which splits both arrays:
 *   preorder: [root | left subtree (mid values) | right subtree]
 *   inorder:  [left subtree (mid values) | root | right subtree]
 * Recurse on the matching slices.
 *
 * The shortest version to write and read, but every call copies its
 * slices and searches with indexOf, so it is O(n^2) in the worst case.
 *
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @return {TreeNode}
 */
var buildTree = function (preorder, inorder) {
  if (!preorder.length) return null;

  const rootVal = preorder[0];
  const mid = inorder.indexOf(rootVal);

  return {
    val: rootVal,
    left: buildTree(preorder.slice(1, mid + 1), inorder.slice(0, mid)),
    right: buildTree(preorder.slice(mid + 1), inorder.slice(mid + 1)),
  };
};

module.exports = buildTree;
