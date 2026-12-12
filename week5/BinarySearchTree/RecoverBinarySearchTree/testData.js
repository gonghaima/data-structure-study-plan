/**
 * Test data for Recover Binary Search Tree
 * Organized by test categories for better maintainability
 *
 * `input.tree` is the broken BST in LeetCode level-order form (null = missing
 * child): exactly two node values have been swapped.
 * `expected` is the repaired BST in the same level-order form. The shape never
 * changes, only the two swapped values trade places back.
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

// Return a copy of a level-order array with the values `a` and `b` swapped
function swapValues(levelOrder, a, b) {
    return levelOrder.map((v) => (v === a ? b : v === b ? a : v));
}

const range = (start, end) => Array.from({ length: end - start + 1 }, (_, i) => start + i);

const balanced1000 = balancedLevelOrder(range(1, 1000));
const rightChain = rightSkewed(1000);
const leftChain = leftSkewed(1000);

const testData = {
    basicFunctionality: [
        {
            description: 'LeetCode example 1 - root swapped with a deeper node',
            input: { tree: [1, 3, null, null, 2] },
            expected: [3, 1, null, null, 2]
        },
        {
            description: 'LeetCode example 2 - root swapped with a node in its right subtree',
            input: { tree: [3, 1, 4, null, null, 2] },
            expected: [2, 1, 4, null, null, 3]
        },
        {
            description: 'adjacent in-order values swapped (one violation)',
            input: { tree: [4, 3, 6, 1, 2, 5, 7] },
            expected: [4, 2, 6, 1, 3, 5, 7]
        },
        {
            description: 'non-adjacent in-order values swapped (two violations)',
            input: { tree: [4, 2, 6, 7, 3, 5, 1] },
            expected: [4, 2, 6, 1, 3, 5, 7]
        }
    ],

    edgeCases: [
        {
            description: 'two nodes - left child larger than root',
            input: { tree: [1, 2] },
            expected: [2, 1]
        },
        {
            description: 'two nodes - right child smaller than root',
            input: { tree: [2, null, 1] },
            expected: [1, null, 2]
        },
        {
            description: 'siblings swapped under the root',
            input: { tree: [2, 3, 1] },
            expected: [2, 1, 3]
        },
        {
            description: 'root swapped with the largest leaf',
            input: { tree: [7, 2, 6, 1, 3, 5, 4] },
            expected: [4, 2, 6, 1, 3, 5, 7]
        },
        {
            description: '32-bit integer boundary values',
            input: { tree: [2147483647, null, -2147483648] },
            expected: [-2147483648, null, 2147483647]
        }
    ],

    performanceTests: [
        {
            description: 'handle a balanced BST of 1,000 nodes with min and max swapped',
            input: { tree: swapValues(balanced1000, 1, 1000) },
            expected: balanced1000
        },
        {
            description: 'handle a balanced BST of 1,000 nodes with adjacent values swapped',
            input: { tree: swapValues(balanced1000, 500, 501) },
            expected: balanced1000
        },
        {
            description: 'handle a right-skewed chain of 1,000 nodes with the ends swapped',
            input: { tree: swapValues(rightChain, 1, 1000) },
            expected: rightChain
        },
        {
            description: 'handle a left-skewed chain of 1,000 nodes with middle values swapped',
            input: { tree: swapValues(leftChain, 250, 750) },
            expected: leftChain
        }
    ],

    specialCases: [
        {
            description: 'all negative values',
            input: { tree: [-3, -5, -4, -6, -1, -2] },
            expected: [-3, -5, -1, -6, -4, -2]
        },
        {
            description: 'parent and child swapped - adjacent in in-order',
            input: { tree: [5, 3, 8, 2, 4, 6, 9, null, null, null, null, 7] },
            expected: [5, 3, 8, 2, 4, 7, 9, null, null, null, null, 6]
        },
        {
            description: 'zigzag shape with first and last values swapped',
            input: { tree: [5, null, 1, 3, null, 2, 4] },
            expected: [1, null, 5, 3, null, 2, 4]
        },
        {
            description: 'swapped values far apart across the root',
            input: { tree: [0, 3, 2, -3, -1, 1, -2] },
            expected: [0, -2, 2, -3, -1, 1, 3]
        },
        {
            description: 'right-skewed chain with neighbouring nodes swapped',
            input: { tree: [1, null, 3, null, 2, null, 4] },
            expected: [1, null, 2, null, 3, null, 4]
        }
    ]
};

module.exports = testData;
