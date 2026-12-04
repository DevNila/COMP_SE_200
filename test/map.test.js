import assert from 'node:assert/strict';
import map from '../src/map.js';

describe('Map unit tests', () => {
    it('returns a new array after going through each element with iteratee ([3, 4] squared => [9, 16]', () => {
        const result = map([3, 4], (n) => n*n);
        assert.deepStrictEqual(result, [9, 16]);
    });
    it('returns ann empty array when given empty array or null or undefined', () => {
        const result = map([]);
        assert.deepStrictEqual(result, []);
        assert.deepStrictEqual(map(null), []);
        assert.deepStrictEqual(map(undefined), []);
    });
})