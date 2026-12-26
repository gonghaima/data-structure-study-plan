/**
 * Test data for Construct Binary Tree from Inorder and Postorder Traversal
 * Organized by test categories for better maintainability
 *
 * `input.inorder` and `input.postorder` are the two traversals of the same tree.
 * `expected` is that tree in LeetCode level-order form (null = missing child).
 *
 * Values are unique, which is what makes the tree uniquely determined.
 */

// Build a tree from a LeetCode level-order array
function fromLevelOrder(arr) {
    if (!arr.length) return null;
    const root = { val: arr[0], left: null, right: null };
    const queue = [root];
    let head = 0;
    let i = 1;
    while (head < queue.length && i < arr.length) {
        const node = queue[head++];
        if (i < arr.length && arr[i] !== null) {
            node.left = { val: arr[i], left: null, right: null };
            queue.push(node.left);
        }
        i++;
        if (i < arr.length && arr[i] !== null) {
            node.right = { val: arr[i], left: null, right: null };
            queue.push(node.right);
        }
        i++;
    }
    return root;
}

// Iterative traversals, so 3,000-node chains cannot overflow the call stack
function inorderOf(root) {
    const out = [];
    const stack = [];
    let node = root;
    while (node || stack.length) {
        while (node) {
            stack.push(node);
            node = node.left;
        }
        node = stack.pop();
        out.push(node.val);
        node = node.right;
    }
    return out;
}

// Postorder is the reverse of a root -> right -> left walk
function postorderOf(root) {
    const out = [];
    const stack = root ? [root] : [];
    while (stack.length) {
        const node = stack.pop();
        out.push(node.val);
        if (node.left) stack.push(node.left);
        if (node.right) stack.push(node.right);
    }
    return out.reverse();
}

// Create a test case from the expected level-order array
function caseFrom(description, levelOrder) {
    const root = fromLevelOrder(levelOrder);
    return {
        description,
        input: { inorder: inorderOf(root), postorder: postorderOf(root) },
        expected: levelOrder
    };
}

// Right-skewed chain [1, null, 2, null, 3, ...]
function rightSkewed(n) {
    const out = [];
    for (let v = 1; v <= n; v++) {
        out.push(v);
        if (v < n) out.push(null);
    }
    return out;
}

// Left-skewed chain [n, n-1, null, n-2, null, ...]
function leftSkewed(n) {
    const out = [n];
    for (let v = n - 1; v >= 1; v--) out.push(v, null);
    out.pop();
    return out;
}

const range = (start, end) => Array.from({ length: end - start + 1 }, (_, i) => start + i);

const testData = {
    basicFunctionality: [
        {
            description: 'LeetCode example 1 - five nodes',
            input: { inorder: [9, 3, 15, 20, 7], postorder: [9, 15, 7, 20, 3] },
            expected: [3, 9, 20, null, null, 15, 7]
        },
        {
            description: 'LeetCode example 2 - single negative node',
            input: { inorder: [-1], postorder: [-1] },
            expected: [-1]
        },
        {
            description: 'perfect tree of seven nodes (values form a BST)',
            input: { inorder: [1, 2, 3, 4, 5, 6, 7], postorder: [1, 3, 2, 5, 7, 6, 4] },
            expected: [4, 2, 6, 1, 3, 5, 7]
        },
        {
            description: 'perfect tree of seven nodes (values not a BST)',
            input: { inorder: [4, 2, 5, 1, 6, 3, 7], postorder: [4, 5, 2, 6, 7, 3, 1] },
            expected: [1, 2, 3, 4, 5, 6, 7]
        }
    ],

    edgeCases: [
        {
            description: 'single node with value zero',
            input: { inorder: [0], postorder: [0] },
            expected: [0]
        },
        {
            description: 'two nodes - root with left child',
            input: { inorder: [2, 1], postorder: [2, 1] },
            expected: [1, 2]
        },
        {
            description: 'two nodes - root with right child',
            input: { inorder: [1, 2], postorder: [2, 1] },
            expected: [1, null, 2]
        },
        {
            description: 'boundary values from the constraints',
            input: { inorder: [-3000, 3000], postorder: [-3000, 3000] },
            expected: [3000, -3000]
        }
    ],

    performanceTests: [
        caseFrom('handle a complete tree of 3,000 nodes', range(1, 3000)),
        caseFrom('handle a complete tree of 3,000 mixed-sign nodes', range(-1500, 1499)),
        caseFrom('handle a right-skewed chain of 3,000 nodes', rightSkewed(3000)),
        caseFrom('handle a left-skewed chain of 3,000 nodes', leftSkewed(3000))
    ],

    specialCases: [
        {
            description: 'root is first in inorder - only right children',
            input: { inorder: [1, 2, 3], postorder: [3, 2, 1] },
            expected: [1, null, 2, null, 3]
        },
        {
            description: 'root is last in inorder - only left children',
            input: { inorder: [1, 2, 3], postorder: [1, 2, 3] },
            expected: [3, 2, null, 1]
        },
        {
            description: 'zigzag shape - left then right then left',
            input: { inorder: [2, 4, 3, 1], postorder: [4, 3, 2, 1] },
            expected: [1, 2, null, null, 3, 4]
        },
        {
            description: 'all negative values',
            input: { inorder: [-2, -4, -1, -3], postorder: [-4, -2, -3, -1] },
            expected: [-1, -2, -3, null, -4]
        },
        {
            description: 'unbalanced tree with gaps on both sides',
            input: { inorder: [1, 2, 3, 4, 5, 8, 9], postorder: [2, 1, 4, 3, 9, 8, 5] },
            expected: [5, 3, 8, 1, 4, null, 9, null, 2]
        }
    ]
};

module.exports = testData;
