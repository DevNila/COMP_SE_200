import {expect} from "chai"
import eq from "../src/eq.js"


describe("eq unit tests", () => {
    it("3 should equual 3", () => {
        expect(eq(3,3)).to.equal(true)
    });
    it("'abc' should equal 'abc'", () => {
        expect(eq('abc','abc')).to.equal(true)
    });
    it("[5,6] shouldn't equal [5,6] as a different object", () => {  
        //according to the documentation of eq, if we have two different objects that contain the same values they still should't be equal from 'eq'
        expect(eq([5,6],[5,6])).to.equal(false)
    })
    it("same nested list [2,3,[4,5]]", () => {
        //the same goes for nested objects: if it's not one but two objects, eq(obj1,obj2) should evaluate to false according to the functions' documentation
        expect(eq([2,3,[4,5]], [2,3,[4,5]])).to.equal(false)
    });
    it("an object should equal itself", () => {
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
        expect(eq(0.0,0)).to.equal(true)
    });
    it("3 (as int) shouldn't equal '3' (as string)", () => {
        expect(eq(3,'3')).to.equal(false)
    });
      it("NaN should equal NaN", () => {
        expect(eq(NaN,NaN)).to.equal(true)
    })


})