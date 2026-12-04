import assert from 'node:assert/strict';
import reduce from '../src/reduce.js';

describe('Reduce unit tests', () => {
        it('summing simple array with numbers ([1,2,3] = 6', () => {
            const result = reduce([1, 2, 3], (sum, n) => sum + n);
            assert.strictEqual(result, 6);
        });
        it('product of simple array with numbers ([2,3,4] = 24)', () => {
            const result = reduce([2, 3, 4], (product, n) => product * n);
            assert.strictEqual(result, 24);
        });
        it('empty array should return the accumulator', () => {
            const result2 = reduce([], (sum, n) => sum + n, 21);
            assert.strictEqual(result2, 21);
        });

        it('reduces an object with an explicit accumulator', () => {
            const input = { a: 1, b: 2, c: 1 };
            const result = reduce(input,(result, value, key) => {(result[value] || (result[value] = [])).push(key);return result;},{});
            assert.deepStrictEqual(result, { 1: ['a', 'c'], 2: ['b'] });
        });
    })