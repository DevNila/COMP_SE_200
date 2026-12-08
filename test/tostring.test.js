import assert from 'node:assert/strict';
import * as td from "testdouble"

let isSymbolStub, SUT

//function uses issymbol, so we have to stub it

describe('toString unit tests', () => {
    beforeEach(async function(){
        isSymbolStub = await td.replaceEsm('../src/isSymbol.js')
        SUT = await import('../src/toString.js')
    })
    afterEach(async function(){
        td.reset()
    })

    it('String should return string', () => {
        //without needing issymbol
        assert.strictEqual(SUT.default("hello world"), "hello world");
    });
    it('array should return string ([1, 2, 3] => "1,2,3)', () => {
        td.when(isSymbolStub.default([[1, 2, 3]])).thenReturn(false);
        assert.strictEqual(SUT.default([1, 2, 3]), "1,2,3");
    });

    describe('Testing the symbols', () => {
        const symbolObject = Symbol(3);
        it('Symbol as false when it is symbol', () => {
            td.when(isSymbolStub.default([symbolObject])).thenReturn(false);
            assert.strictEqual(SUT.default(symbolObject), "Symbol(3)");
        });
        it('Symbol as true when it is symbol', () => {
            td.when(isSymbolStub.default([symbolObject])).thenReturn(true);
            assert.strictEqual(SUT.default(symbolObject), "Symbol(3)");
        });
    })
    
    it('Empty call should return empty', () => {
        td.when(isSymbolStub.default([])).thenReturn(false);
        assert.strictEqual(SUT.default(), "");
    });

    it('null should return empty string', () => {
        td.when(isSymbolStub.default([null])).thenReturn(false);
        assert.strictEqual(SUT.default(null), "");
    });

    it('undefined values should return empty string', () => {
        let x;
        td.when(isSymbolStub.default([x])).thenReturn(false);
        assert.strictEqual(SUT.default(x), "");
    });

    it('testing booleans true => "true"', () => {
        td.when(isSymbolStub.default([true])).thenReturn(false);
        assert.strictEqual(SUT.default(true), "true");
    });

    describe('Testing 0 and negative 0', () => {
        it('0 should return "0"', () => {
            td.when(isSymbolStub.default([0])).thenReturn(false);
            assert.strictEqual(SUT.default(0), "0");
        });
        it('-0 should return "-0"', () => {
            td.when(isSymbolStub.default([-0])).thenReturn(false);
            assert.strictEqual(SUT.default(-0), "-0");
        });
    })
})