import assert from 'node:assert/strict';
import clamp from '../src/clamp.js';

//AI generated tests according to the test plan

describe('Clamp unit tests AI', () => {
  describe('Invalid arguments and argument count (TypeError)', () => {
    it('throws TypeError when first argument is non-numeric/non-integer', () => {
      assert.throws(() => clamp('a', 3, 3), TypeError);
    });

    it('throws TypeError when second argument is non-numeric/non-integer', () => {
      assert.throws(() => clamp(1, 'a', 3), TypeError);
    });

    it('throws TypeError when third argument is non-numeric/non-integer', () => {
      assert.throws(() => clamp(1, 2, 'a'), TypeError);
    });

    it('throws TypeError when called with no arguments', () => {
      assert.throws(() => clamp(), TypeError);
    });

    it('throws TypeError when called with fewer than three arguments', () => {
      assert.throws(() => clamp(1, 3), TypeError);
    });
  });

  describe('Equivalence classes and boundary values AI', () => {
    it('handles lower bound greater than upper bound: (2, 3, -1)', () => {
      // Note: JavaScript does not have a built-in ValueError unless custom-defined;
      // update to assert.strictEqual(clamp(2, 3, -1), 3) if not throwing an error.
      assert.throws(() => clamp(2, 3, -1), Error);
    });

    it('handles equal lower and upper bounds with negative input: (-2, 3, 3) => 3', () => {
      assert.strictEqual(clamp(-2, 3, 3), 3);
    });

    it('handles non-integer bounds and negative input: (-3, -2.2, -1) => -2.2', () => {
      assert.strictEqual(clamp(-3, -2.2, -1), -2.2);
    });

    it('handles value equal to lower bound: (2, 2, 4) => 2', () => {
      assert.strictEqual(clamp(2, 2, 4), 2);
    });

    it('handles non-integer value inside bounds: (5.5, 0, 6) => 5.5', () => {
      assert.strictEqual(clamp(5.5, 0, 6), 5.5);
    });

    it('handles non-integer/float input clamped to upper bound: (1.0, -3, 1) => 1', () => {
      assert.strictEqual(clamp(1.0, -3, 1), 1);
    });

    it('handles value clamped to zero upper bound: (2, -4, 0) => 0', () => {
      assert.strictEqual(clamp(2, -4, 0), 0);
    });
  });
});