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
 * The mirror image of the #105 stop-value solution. Two pointers move
 * BACKWARDS through the arrays: `p` in postorder (the next root to create,
 * read as root, right, left) and `q` in inorder (the next node a
 * right-to-left in-order walk reaches).
 *
 * build(stop) builds the subtree that ends, reading inorder backwards, just
 * before the value `stop`, which is the value of its nearest ancestor that
 * has the subtree on its RIGHT (undefined for the whole tree):
 *   - If inorder[q] is `stop`, that ancestor comes next, so this subtree is
 *     empty.
 *   - Otherwise create the next postorder value (from the back) as the root.
 *     Its right subtree stops at the root itself. Then the root is reached
 *     (q--), and its left subtree stops where the whole subtree stops.
 *
 * @param {number[]} inorder
 * @param {number[]} postorder
 * @return {TreeNode}
 */
var buildTree = function (inorder, postorder) {
  let p = postorder.length - 1;
  let q = inorder.length - 1;

  const build = (stop) => {
    if (q < 0 || inorder[q] === stop) return null;

    const root = { val: postorder[p--], left: null, right: null };
    root.right = build(root.val);
    q--; // right-to-left inorder reaches the root
    root.left = build(stop);

    return root;
  };

  return build(undefined);
};

module.exports = buildTree;
