/**
 * Test data for Construct Binary Tree from Preorder and Inorder Traversal
 * Organized by test categories for better maintainability
 *
 * `input.preorder` and `input.inorder` are the two traversals of the same tree.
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
function preorderOf(root) {
    const out = [];
    const stack = root ? [root] : [];
    while (stack.length) {
        const node = stack.pop();
        out.push(node.val);
        if (node.right) stack.push(node.right);
        if (node.left) stack.push(node.left);
    }
    return out;
}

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

// Create a test case from the expected level-order array
function caseFrom(description, levelOrder) {
    const root = fromLevelOrder(levelOrder);
    return {
        description,
        input: { preorder: preorderOf(root), inorder: inorderOf(root) },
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
            input: { preorder: [3, 9, 20, 15, 7], inorder: [9, 3, 15, 20, 7] },
            expected: [3, 9, 20, null, null, 15, 7]
        },
        {
            description: 'LeetCode example 2 - single negative node',
            input: { preorder: [-1], inorder: [-1] },
            expected: [-1]
        },
        {
            description: 'perfect tree of seven nodes (values form a BST)',
            input: { preorder: [4, 2, 1, 3, 6, 5, 7], inorder: [1, 2, 3, 4, 5, 6, 7] },
            expected: [4, 2, 6, 1, 3, 5, 7]
        },
        {
            description: 'perfect tree of seven nodes (values not a BST)',
            input: { preorder: [1, 2, 4, 5, 3, 6, 7], inorder: [4, 2, 5, 1, 6, 3, 7] },
            expected: [1, 2, 3, 4, 5, 6, 7]
        }
    ],

    edgeCases: [
        {
            description: 'single node with value zero',
            input: { preorder: [0], inorder: [0] },
            expected: [0]
        },
        {
            description: 'two nodes - root with left child',
            input: { preorder: [1, 2], inorder: [2, 1] },
            expected: [1, 2]
        },
        {
            description: 'two nodes - root with right child',
            input: { preorder: [1, 2], inorder: [1, 2] },
            expected: [1, null, 2]
        },
        {
            description: 'boundary values from the constraints',
            input: { preorder: [3000, -3000], inorder: [-3000, 3000] },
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
            input: { preorder: [1, 2, 3], inorder: [1, 2, 3] },
            expected: [1, null, 2, null, 3]
        },
        {
            description: 'root is last in inorder - only left children',
            input: { preorder: [3, 2, 1], inorder: [1, 2, 3] },
            expected: [3, 2, null, 1]
        },
        {
            description: 'zigzag shape - left then right then left',
            input: { preorder: [1, 2, 3, 4], inorder: [2, 4, 3, 1] },
            expected: [1, 2, null, null, 3, 4]
        },
        {
            description: 'all negative values',
            input: { preorder: [-1, -2, -4, -3], inorder: [-2, -4, -1, -3] },
            expected: [-1, -2, -3, null, -4]
        },
        {
            description: 'unbalanced tree with gaps on both sides',
            input: { preorder: [5, 3, 1, 2, 4, 8, 9], inorder: [1, 2, 3, 4, 5, 8, 9] },
            expected: [5, 3, 8, 1, 4, null, 9, null, 2]
        }
    ]
};

module.exports = testData;
