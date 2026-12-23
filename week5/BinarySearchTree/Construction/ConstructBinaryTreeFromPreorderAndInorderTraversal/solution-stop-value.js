/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * Recursive with a "stop" value (no map, no slices).
 *
 * Two pointers move forward through the arrays: `p` in preorder (the next
 * root to create) and `q` in inorder (the next node an in-order walk
 * reaches).
 *
 * build(stop) builds the subtree that ends, in inorder, just before the
 * value `stop`, which is the value of its nearest ancestor that has the
 * subtree on its left (undefined for the whole tree):
 *   - If inorder[q] is `stop`, that ancestor comes next in inorder, so this
 *     subtree is empty.
 *   - Otherwise create the next preorder value as the root. Its left subtree
 *     stops at the root itself. Then the root is reached in inorder
 *     (q++), and its right subtree stops where the whole subtree stops.
 *
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @return {TreeNode}
 */
var buildTree = function (preorder, inorder) {
  let p = 0;
  let q = 0;

  const build = (stop) => {
    if (q === inorder.length || inorder[q] === stop) return null;

    const root = { val: preorder[p++], left: null, right: null };
    root.left = build(root.val);
    q++; // inorder reaches the root
    root.right = build(stop);

    return root;
  };

  return build(undefined);
};

module.exports = buildTree;
