import assert from 'node:assert/strict';
import clamp from '../src/clamp.js';

// These are the tests for add according to the test plan

describe('Clamp unit tests', () => {
    describe('Testing for errors using less than 3 arguments or non integers', () =>{
        it('number as non integer', () => {
            assert.strictEqual(clamp("a",3,3), NaN);
        });
        it('lower bound as non integer', () => {
            assert.strictEqual(clamp(1,"a" ,3), 0);
        });
        it('upper bound as non integer', () => {
            assert.strictEqual(clamp(1,2, "a"), 1);
        });
        it('no parametres', () => {
            assert.strictEqual(clamp(), 0);
        });
        it('2 parametres', () => {
            assert.strictEqual(clamp(1,3), 1);
        });
    });
    describe('Equivalence tests', () =>{
        it('Testing with same lower and upper bound', () => {
            assert.strictEqual(clamp(-2,3,3), 3);
        });
        it('Testing with non-integer as the value to clamp', () => {
            assert.strictEqual(clamp(5.5,0,6), 5.5);
        });
        it('Testing with non-integer as the lower bound', () => {
            assert.strictEqual(clamp(-3, -2.2,-1), -2.2);
        });
        it('Testing with non-integer value inside the boundaries', () => {
            assert.strictEqual(clamp(5.5, 0,6), 5.5);
        });
        it('Testing with integer value outside the boundaries', () => {
            assert.strictEqual(clamp(2, -4, 0), 0);
        });
        it('Testing with float value inside the boundaries', () => {
            assert.strictEqual(clamp(1.0, -3, 1), 1);
        });
        it('Testing with lower bound > higher bound', () => {
            assert.strictEqual(clamp(2, 3, -1), 3);
        });
    });
})