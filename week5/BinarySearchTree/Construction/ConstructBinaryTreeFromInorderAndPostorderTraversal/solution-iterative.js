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
 * The mirror image of the #105 stack solution: walk `postorder` from the
 * END (root, right subtree, left subtree) and `inorder` from the END too
 * (right subtree, root, left subtree).
 *   - The stack holds the current path of nodes whose left child is not
 *     decided yet.
 *   - `inorder[j]` is the next node a right-to-left in-order walk reaches.
 *     While the top of the stack is not that node, there is still something
 *     to its right, so the next value is its RIGHT child.
 *   - When the top matches `inorder[j]`, its right side is done. Pop every
 *     node that matches in sequence; the last one popped is where the next
 *     value goes, as its LEFT child.
 *
 * @param {number[]} inorder
 * @param {number[]} postorder
 * @return {TreeNode}
 */
var buildTree = function (inorder, postorder) {
  if (!postorder.length) return null;

  const n = postorder.length;
  const root = { val: postorder[n - 1], left: null, right: null };
  const stack = [root];
  let j = n - 1; // position in inorder, moving backwards

  for (let i = n - 2; i >= 0; i--) {
    const node = { val: postorder[i], left: null, right: null };
    let parent = stack[stack.length - 1];

    if (parent.val !== inorder[j]) {
      // The top still has an unbuilt right side: attach as right child
      parent.right = node;
    } else {
      // Pop nodes whose right side and self are finished (reading inorder backwards)
      while (stack.length && stack[stack.length - 1].val === inorder[j]) {
        parent = stack.pop();
        j--;
      }
      parent.left = node;
    }

    stack.push(node);
  }

  return root;
};

module.exports = buildTree;
