import {expect} from "chai"
import eq from "../src/eq.js"


describe("eqTests", () => {
    it("3 eq 3", () => {
        expect(eq(3,3)).to.equal(true)
    });
    it("'abc' eq 'abc'", () => {
        expect(eq('abc','abc')).to.equal(true)
    });
    it("[5,6] should equal [5,6]", () => {
        expect(eq([5,6],[5,6])).to.equal(true)
    })
    it("same nested list [2,3,[4,5]]", () => {
        expect(eq([2,3,[4,5]], [2,3,[4,5]])).to.equal(true)
    });
    it("some extra test", () => {
        const testlist = [2,3,[4,5]];
        expect(eq(testlist,testlist)).to.equal(true)
    })
    it("one argument only", () => {
        expect(eq(234)).to.equal(false)
    })
    it("''ab' should't equal 'abc'", () => {
        expect(eq('ab','abc')).to.equal(false)
    })
    it("0.0 should equal 0", () => {
        expect(eq(0.0,0)).to.equal(true)  //should this be true or false?
    });
    it("3 shoulnd't equal '3'", () => {
        expect(eq(3,'3')).to.equal(false)
    });

})