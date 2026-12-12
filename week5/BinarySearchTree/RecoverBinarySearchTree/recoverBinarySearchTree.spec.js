const recoverTree = require('./solution');
const testData = require('./testData');

// Helper function to build tree from level-order array representation
function buildTree(arr) {
    if (!arr || arr.length === 0) return null;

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

// Helper function to serialize a tree back to level-order (trailing nulls trimmed)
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

// Helper function to collect the tree's node objects in level order
function collectNodes(root) {
    const nodes = [];
    const queue = root ? [root] : [];
    for (let i = 0; i < queue.length; i++) {
        const node = queue[i];
        nodes.push(node);
        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
    }
    return nodes;
}

/**
 * Helper function to run test cases from data
 */
function runTestCases(testCases) {
    testCases.forEach((testCase) => {
        const { description, input, expected } = testCase;

        test(`should ${description}`, () => {
            const root = buildTree(input.tree);
            const nodesBefore = collectNodes(root);

            recoverTree(root);

            // Values are repaired and the shape is unchanged
            expect(toLevelOrder(root)).toEqual(expected);
            // The same node objects are kept: values are swapped, not nodes
            const nodesAfter = collectNodes(root);
            expect(nodesAfter).toHaveLength(nodesBefore.length);
            nodesAfter.forEach((node, i) => expect(node).toBe(nodesBefore[i]));
        });
    });
}

describe('Recover Binary Search Tree - LeetCode #99', () => {
    describe('Basic functionality', () => {
        runTestCases(testData.basicFunctionality);
    });

    describe('Edge cases', () => {
        runTestCases(testData.edgeCases);
    });

    describe('Performance tests', () => {
        runTestCases(testData.performanceTests);
    });

    describe('Special cases', () => {
        runTestCases(testData.specialCases);
    });
});
