import assert from 'node:assert/strict';
import clamp from '../src/clamp.js';

describe('Clamp unit tests', () => {
    it('Testing with higher lower bound value than upper bound, should return lower bound', () => {
        assert.strictEqual(clamp(2,3,-1), 3);
    });
    it('Testing with same lower and upper bound', () => {
        assert.strictEqual(clamp(-2,3,3), 3);
    });
    it('Testing with non-integer as the value to clamp', () => {
        assert.strictEqual(clamp(-2.2,1,3), 1);
    });
    it('Testing with non-integer as the upper bound', () => {
        assert.strictEqual(clamp(3,1,1.5), 1.5);
    });
    it('Testing with non-integer as the lower bound', () => {
        assert.strictEqual(clamp(-3, 0.5,3), 0.5);
    });
    it('Testing with non-integer value inside the boundaries', () => {
        assert.strictEqual(clamp(1.5, 0,3), 1.5);
    });
    it('Testing with integer value inside the boundaries', () => {
        assert.strictEqual(clamp(-10, -5, 5), -5);
    });
    it('Testing with integer value outside the boundaries', () => {
        assert.strictEqual(clamp(10, -5, 5), 5);
    });
    it('Testing with NaN value as upper bound', () => {
        assert.strictEqual(clamp(10, -5, NaN), -5);
    });
    it('Testing with NaN value as lower bound', () => {
        assert.strictEqual(clamp(10, NaN, 5), 5);
    });
})