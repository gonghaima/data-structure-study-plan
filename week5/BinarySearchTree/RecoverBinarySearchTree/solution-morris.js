/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * Morris in-order traversal (left -> node -> right) with O(1) extra space.
 * This answers the question's follow-up.
 *
 * Instead of a stack, each node is reached again through a temporary
 * "thread": the largest node in its left subtree (the node visited just
 * before it in in-order) gets its empty right pointer aimed back at it.
 * The first time we meet a thread we create it and go left; the second
 * time we remove it, visit the node, and go right.
 *
 * The traversal must run to the end even after both wrong nodes are found,
 * otherwise some threads would be left in the tree.
 *
 * @param {TreeNode} root
 * @return {void} Do not return anything, modify root in-place instead.
 */
var recoverTree = function (root) {
  let node = root;
  let prev = null;
  let first = null;
  let second = null;

  const visit = (current) => {
    if (prev && prev.val > current.val) {
      if (!first) first = prev;
      second = current;
    }
    prev = current;
  };

  while (node) {
    if (!node.left) {
      // Nothing smaller left to visit: handle this node, then go to larger values
      visit(node);
      node = node.right;
      continue;
    }

    // Find the rightmost node of the left subtree (stop if already threaded)
    let pred = node.left;
    while (pred.right && pred.right !== node) {
      pred = pred.right;
    }

    if (!pred.right) {
      // First visit: thread back to node, then process the left subtree
      pred.right = node;
      node = node.left;
    } else {
      // Second visit: left subtree done, remove the thread and handle node
      pred.right = null;
      visit(node);
      node = node.right;
    }
  }

  [first.val, second.val] = [second.val, first.val];
};

module.exports = recoverTree;
