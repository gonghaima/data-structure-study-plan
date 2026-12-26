const buildTree = require('./solution');
const testData = require('./testData');

// Helper function to serialize a tree to level-order (trailing nulls trimmed)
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

/**
 * Helper function to run test cases from data
 */
function runTestCases(testCases) {
    testCases.forEach((testCase) => {
        const { description, input, expected } = testCase;

        test(`should ${description}`, () => {
            const root = buildTree([...input.inorder], [...input.postorder]);
            expect(toLevelOrder(root)).toEqual(expected);
        });
    });
}

describe('Construct Binary Tree from Inorder and Postorder Traversal - LeetCode #106', () => {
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
