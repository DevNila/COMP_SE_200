import {expect} from "chai"
import difference from "../src/difference.js"

//todo: write mock funktion for "isArrayLikeObject"

describe("differenceTests", () => {
    it("difference [1,2] and [1,3] is [2]", () => {
        expect(difference([1,2],[1,3])).to.deep.equal([2])
    });

    it("difference in nested arrays", ()=> {
        expect(difference([1,[2,3], [3]], [[3,4],1])).to.deep.equal([[2,3],[3]])
    });

    it("first list is fully covered", () => {
        expect(difference(['a', 'b', 'c'], ['d', 'b', 'a', 'c'])).to.deep.equal([])
    });

    it("lists have same elements", () => {
        expect(difference([3.4, -1, 'c'], ['c', 3.4, -1])).to.deep.equal([])
    });

    it("lists with duplicates", () =>{
        expect(difference([1,2,1,3], [1,2,4])).to.deep.equal([3])
    });

    it("only one argument", () => {
        expect(difference(['a','b', 2])).to.deep.equal(['a','b', 2])
    });
    it("no arguments", () => {
        expect(difference()).to.deep.equal([])
    });
})

describe("differenceTestsBadInputs", () => {
    it("int input", () => {
        expect(() => difference(2,3)).to.throw(TypeError)
    });
    it("inttest", ()=>{
        expect(difference(2,3)).to.equal(3)
    });
    it("string input", () => {
        expect(() => difference("Hi","By")).to.throw(TypeError)
    });
})