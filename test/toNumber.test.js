import { expect } from "chai"
import * as td from "testdouble"

let isSymbolStub, isObjectStub, SUT

describe("toNumber unit tests", () => {

    beforeEach(async function() {
        isSymbolStub = await td.replaceEsm("../src/isSymbol.js")
        isObjectStub = await td.replaceEsm("../src/isObject.js")

        td.when(isSymbolStub.default(td.matchers.anything())).thenReturn(false)
        td.when(isObjectStub.default(td.matchers.anything())).thenReturn(false)

        SUT = await import("../src/toNumber.js")
    })

    afterEach(function() {
        td.reset()
    })

    describe("toNumberTestsStringInputs", () => {
        it("should convert '5' to 5", () => {
            expect(SUT.default('5')).to.equal(5)
        })

        it("should convert '0.0'", () => {
            expect(SUT.default('0.0')).to.equal(0)
        })

        it("should convert '3.45' to double 3.45", () => {
            expect(SUT.default('3.45')).to.equal(3.45)
        })

        it("should convert negatives", () => {
            expect(SUT.default('-2.4')).to.equal(-2.4)
        })

        it("should ignore whitespaces etc", () => {
            expect(SUT.default(' 4\t\n ')).to.equal(4)
        })

        it("'Infinity' should be Infinity", () => {
            expect(SUT.default('Infinity')).to.equal(Infinity)
        })

        it("d should be NaN", () => {
            expect(isNaN(SUT.default('d'))).to.equal(true)
        })

        it("empty string should be 0", () => {
            expect(SUT.default('')).to.equal(0)
        })

        it("1e4 should be 10000", () => {
            expect(SUT.default('1e4')).to.equal(10000)
        })

        it("0b1010 (binary) should be 10", () => {
            expect(SUT.default('0b1010')).to.equal(10)
        })

        it("hex string conversion", () => {
            expect(SUT.default(0xA1)).to.equal(161)
        })

        it("octal string conversion", () => {
            expect(SUT.default('0o47')).to.equal(39)
        })

        it("Improper hex string (signed) should be NaN", () => {
            expect(isNaN(SUT.default('+0x1A'))).to.equal(true)
        })
    })

    describe("toNumberTestsNonStringInputs", () => {
        it("should leave nubmers as they are", () => {
            expect(SUT.default(-19.99)).to.equal(-19.99)
        })

        it("Infinity should be Infinity", () => {
            expect(SUT.default(Infinity)).to.equal(Infinity)
        })

        it("should convert bool true to 1", () => {
            expect(SUT.default(true)).to.equal(1)
        })

        it("should convert false to 0", () => {
            expect(SUT.default(false)).to.equal(0)
        })

        it("NaN should be NaN", () => {
            expect(isNaN(SUT.default(NaN))).to.equal(true)
        })

        it("shoould convert single-element List", () => {
            expect(SUT.default([3])).to.equal(3)
        })

        it("multi-element List should be NaN", () => {
            expect(isNaN(SUT.default([3,4,5]))).to.equal(true)
        })

        it("empty Object is NaN", () => {
            const obj = {}
            td.when(isObjectStub.default(obj)).thenReturn(true)
            expect(isNaN(SUT.default(obj))).to.equal(true)
        })

        it("Object is NaN", () => {
            const o = { 'a': 42 }
            td.when(isObjectStub.default(o)).thenReturn(true)
            expect(isNaN(SUT.default(o))).to.equal(true)
        })

        it("Symbols are NaN", () => {
            const sym = Symbol()
            td.when(isSymbolStub.default(sym)).thenReturn(true)
            expect(isNaN(SUT.default(sym))).to.equal(true)
        })
    })
})
