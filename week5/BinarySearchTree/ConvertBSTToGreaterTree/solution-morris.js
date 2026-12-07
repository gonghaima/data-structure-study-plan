/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * Reverse Morris traversal (right -> node -> left) with O(1) extra space.
 *
 * Instead of a stack, each node is reached again through a temporary
 * "thread": the smallest node in its right subtree (the node visited just
 * before it in reverse order) gets its empty left pointer aimed back at it.
 * The first time we meet a thread we create it and go right; the second
 * time we remove it, visit the node, and go left. The tree is restored.
 *
 * @param {TreeNode} root
 * @return {TreeNode}
 */
var convertBST = function (root) {
  let node = root;
  let sum = 0;

  while (node) {
    if (!node.right) {
      // Nothing larger left to visit: handle this node, then go to smaller keys
      sum += node.val;
      node.val = sum;
      node = node.left;
      continue;
    }

    // Find the leftmost node of the right subtree (stop if already threaded)
    let succ = node.right;
    while (succ.left && succ.left !== node) {
      succ = succ.left;
    }

    if (!succ.left) {
      // First visit: thread back to node, then process the right subtree
      succ.left = node;
      node = node.right;
    } else {
      // Second visit: right subtree done, remove the thread and handle node
      succ.left = null;
      sum += node.val;
      node.val = sum;
      node = node.left;
    }
  }

  return root;
};

module.exports = convertBST;
