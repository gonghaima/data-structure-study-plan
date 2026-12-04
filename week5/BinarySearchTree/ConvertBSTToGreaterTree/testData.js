/**
 * Test data for Convert BST to Greater Tree
 * Organized by test categories for better maintainability
 *
 * `input.tree` is the BST in LeetCode level-order form (null = missing child).
 * `expected` is the Greater Tree in the same level-order form. The shape never
 * changes, only the values: each key becomes itself plus every larger key.
 */

// Build a height-balanced BST from sorted values and return its level-order array
function balancedLevelOrder(values) {
    const build = (lo, hi) => {
        if (lo > hi) return null;
        const mid = Math.floor((lo + hi) / 2);
        return { val: values[mid], left: build(lo, mid - 1), right: build(mid + 1, hi) };
    };
    return toLevelOrder(build(0, values.length - 1));
}

function toLevelOrder(root) {
    if (!root) return [];
    const out = [];
    const queue = [root];
    for (let i = 0; i < queue.length; i++) {
        const node = queue[i];
        if (node) {
            out.push(node.val);
            queue.push(node.left, node.right);
        } else {
            out.push(null);
        }
    }
    while (out.length && out[out.length - 1] === null) out.pop();
    return out;
}

// Right-skewed chain [1, null, 2, null, 3, ...] (ascending insertion order)
function rightSkewed(n) {
    const out = [];
    for (let v = 1; v <= n; v++) {
        out.push(v);
        if (v < n) out.push(null);
    }
    return out;
}

// Left-skewed chain [n, n-1, null, n-2, null, ...] (descending insertion order)
function leftSkewed(n) {
    const out = [n];
    for (let v = n - 1; v >= 1; v--) out.push(v, null);
    out.pop();
    return out;
}

// Reference answer: replace each value with the sum of all values >= it
function greaterTree(levelOrder) {
    const sorted = levelOrder.filter((v) => v !== null).sort((a, b) => b - a);
    const sumFrom = new Map();
    let running = 0;
    for (const v of sorted) {
        running += v;
        sumFrom.set(v, running);
    }
    return levelOrder.map((v) => (v === null ? null : sumFrom.get(v)));
}

const range = (start, end) => Array.from({ length: end - start + 1 }, (_, i) => start + i);

const balanced10k = balancedLevelOrder(range(1, 10000));
const balancedMixed = balancedLevelOrder(range(-5000, 4999));
const rightChain = rightSkewed(1000);
const leftChain = leftSkewed(1000);

const testData = {
    basicFunctionality: [
        {
            description: 'LeetCode example 1 - nine nodes',
            input: { tree: [4, 1, 6, 0, 2, 5, 7, null, null, null, 3, null, null, null, 8] },
            expected: [30, 36, 21, 36, 35, 26, 15, null, null, null, 33, null, null, null, 8]
        },
        {
            description: 'LeetCode example 2 - root with right child only',
            input: { tree: [0, null, 1] },
            expected: [1, null, 1]
        },
        {
            description: 'perfect tree of three nodes',
            input: { tree: [2, 1, 3] },
            expected: [5, 6, 3]
        },
        {
            description: 'perfect tree of seven nodes',
            input: { tree: [4, 2, 6, 1, 3, 5, 7] },
            expected: [22, 27, 13, 28, 25, 18, 7]
        }
    ],

    edgeCases: [
        {
            description: 'empty tree - returns null',
            input: { tree: [] },
            expected: []
        },
        {
            description: 'single node - value unchanged',
            input: { tree: [5] },
            expected: [5]
        },
        {
            description: 'root with left child only',
            input: { tree: [3, 1] },
            expected: [3, 4]
        },
        {
            description: 'single zero node',
            input: { tree: [0] },
            expected: [0]
        },
        {
            description: 'boundary values from the constraints',
            input: { tree: [0, -10000, 10000] },
            expected: [10000, 0, 10000]
        }
    ],

    performanceTests: [
        {
            description: 'handle a balanced BST of 10,000 nodes',
            input: { tree: balanced10k },
            expected: greaterTree(balanced10k)
        },
        {
            description: 'handle a balanced BST of 10,000 mixed-sign nodes',
            input: { tree: balancedMixed },
            expected: greaterTree(balancedMixed)
        },
        {
            description: 'handle a right-skewed chain of 1,000 nodes',
            input: { tree: rightChain },
            expected: greaterTree(rightChain)
        },
        {
            description: 'handle a left-skewed chain of 1,000 nodes',
            input: { tree: leftChain },
            expected: greaterTree(leftChain)
        }
    ],

    specialCases: [
        {
            description: 'all negative values - sums decrease',
            input: { tree: [-3, -5, -1, -6, -4, -2] },
            expected: [-6, -15, -1, -21, -10, -3]
        },
        {
            description: 'right-skewed chain - running suffix sums',
            input: { tree: [1, null, 2, null, 3, null, 4] },
            expected: [10, null, 9, null, 7, null, 4]
        },
        {
            description: 'left-skewed chain - largest at root',
            input: { tree: [4, 3, null, 2, null, 1] },
            expected: [4, 7, null, 9, null, 10]
        },
        {
            description: 'zigzag shape - right then left',
            input: { tree: [1, null, 5, 3, null, 2, 4] },
            expected: [15, null, 5, 12, null, 14, 9]
        },
        {
            description: 'mix of negatives, zero and positives',
            input: { tree: [0, -2, 2, -3, -1, 1, 3] },
            expected: [6, 3, 5, 0, 5, 6, 3]
        }
    ]
};

module.exports = testData;
