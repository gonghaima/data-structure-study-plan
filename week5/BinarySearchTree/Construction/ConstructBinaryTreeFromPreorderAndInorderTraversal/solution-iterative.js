/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * Iterative construction with a stack (no recursion, no map).
 *
 * Walk `preorder` and attach each value to the tree:
 *   - The stack holds the current path of nodes whose right child is not
 *     decided yet.
 *   - `inorder[j]` is the next node an in-order walk would finish. While the
 *     top of the stack is not that node, there is still something to its
 *     left, so the next preorder value is its LEFT child.
 *   - When the top matches `inorder[j]`, that node's left side is done. Pop
 *     every node that matches in sequence; the last one popped is where the
 *     next preorder value goes, as its RIGHT child.
 *
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @return {TreeNode}
 */
var buildTree = function (preorder, inorder) {
  if (!preorder.length) return null;

  const root = { val: preorder[0], left: null, right: null };
  const stack = [root];
  let j = 0; // position in inorder

  for (let i = 1; i < preorder.length; i++) {
    const node = { val: preorder[i], left: null, right: null };
    let parent = stack[stack.length - 1];

    if (parent.val !== inorder[j]) {
      // The top still has an unbuilt left side: attach as left child
      parent.left = node;
    } else {
      // Pop nodes whose left side and self are finished in inorder
      while (stack.length && stack[stack.length - 1].val === inorder[j]) {
        parent = stack.pop();
        j++;
      }
      parent.right = node;
    }

    stack.push(node);
  }

  return root;
};

module.exports = buildTree;
