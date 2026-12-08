import assert from 'node:assert/strict';
import defaultto from '../src/defaultTo.js';

describe('DefaultTo unit tests', () => {
    it('Returns default value when value is NaN, null or undefined', () => {
        let x;
        assert.strictEqual(defaultto(null, 21), 21);
        assert.strictEqual(defaultto(NaN, 21), 21);
        assert.strictEqual(defaultto(x, 21), 21);
    });
    describe('testing with different values (integer, float and negative number', () => {
        it('Testing with integer 2 should return 2', () => {
            assert.strictEqual(defaultto(2, 21), 2);
        });
        it('Testing with float value 2.1 should return 2.1', () => {
            assert.strictEqual(defaultto(2.1, 21), 2.1);
        });
        it('Testing with negative value -31 should return -31', () => {
            assert.strictEqual(defaultto(-31, 21), -31);
        });
    })
    
})