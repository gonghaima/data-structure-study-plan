/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * Level-order (BFS) construction with a queue.
 * Each queue entry is a node plus the index range [lo, hi] it covers.
 * Nodes are filled one level at a time: the node takes the middle value
 * of its range, and a child is queued for each non-empty half.
 *
 * @param {number[]} nums
 * @return {TreeNode}
 */
var sortedArrayToBST = function (nums) {
  if (nums.length === 0) return null;

  const mid = Math.floor((nums.length - 1) / 2);
  const root = { val: nums[mid], left: null, right: null };
  const queue = [[root, 0, nums.length - 1]];

  // Use a head index instead of queue.shift(), which is O(n) per call.
  for (let head = 0; head < queue.length; head++) {
    const [node, lo, hi] = queue[head];
    const m = Math.floor((lo + hi) / 2);

    if (lo <= m - 1) {
      const leftMid = Math.floor((lo + m - 1) / 2);
      node.left = { val: nums[leftMid], left: null, right: null };
      queue.push([node.left, lo, m - 1]);
    }
    if (m + 1 <= hi) {
      const rightMid = Math.floor((m + 1 + hi) / 2);
      node.right = { val: nums[rightMid], left: null, right: null };
      queue.push([node.right, m + 1, hi]);
    }
  }

  return root;
};

module.exports = sortedArrayToBST;
