import {expect} from "chai"
import * as td from "testdouble"
import difference from "../src/difference.js"

//The function 'difference' calls 'isArrayLikeObject' so we need to stub that call for the Unit tests

let isArrayStub, SUT 

describe("differenceTests", () => {
    beforeEach(async function() {
        isArrayStub = await td.replaceEsm("../src/isArrayLikeObject.js") //this is the function call we want to stub
        SUT = await import("../src/difference.js")  //this is the system under test
    })

    afterEach(async function() {
        td.reset()
    })

    describe("well-formed input", () => {
        it("difference [1,2] and [1,3] is [2]", () => {
            td.when(isArrayStub.default([1,2])).thenReturn(true)
            td.when(isArrayStub.default([1,3])).thenReturn(true)

            expect(SUT.default([1,2],[1,3])).to.deep.equal([2])
        });

        it("difference in nested arrays", ()=> {
            td.when(isArrayStub.default([1,[2,3], [3]])).thenReturn(true)
            td.when(isArrayStub.default([[3,4],1])).thenReturn(true)
            expect(SUT.default([1,[2,3], [3]], [[3,4],1])).to.deep.equal([[2,3],[3]])
        });

        it("first list is fully covered", () => {
            td.when(isArrayStub.default(['a','b','c'])).thenReturn(true)
            td.when(isArrayStub.default(['d', 'b', 'a', 'c'])).thenReturn(true)
            expect(SUT.default(['a', 'b', 'c'], ['d', 'b', 'a', 'c'])).to.deep.equal([])
        });

        it("lists have same elements", () => {
            td.when(isArrayStub.default([3.4, -1, 'c'])).thenReturn(true)
            td.when(isArrayStub.default(['c', 3.4, -1])).thenReturn(true)
            expect(SUT.default([3.4, -1, 'c'], ['c', 3.4, -1])).to.deep.equal([])
        });

        it("lists with duplicates", () =>{
            td.when(isArrayStub.default([1,2,1,3])).thenReturn(true)
            td.when(isArrayStub.default([1,2,4])).thenReturn(true)
            expect(SUT.default([1,2,1,3], [1,2,4])).to.deep.equal([3])
        });

        it("Empty lists", () => {
            td.when(isArrayStub.default([])).thenReturn(true)
            expect(SUT.default([],[])).to.deep.equal([])
        })
    })

    describe("fewer arguments", () => {
        it("only one argument", () => {
            td.when(isArrayStub.default(['a','b',2])).thenReturn(true)
            expect(SUT.default(['a','b', 2])).to.deep.equal(['a','b', 2])
        });
        it("no arguments", () => {
            expect(SUT.default()).to.deep.equal([])
        });
    }) 

    describe("differenceTestsBadInputs", () => {
        it("int input, not arrays", () => {
            td.when(isArrayStub.default(2)).thenReturn(false)
            td.when(isArrayStub.default(3)).thenReturn(false)
            expect(() => SUT.default(2,3)).to.throw(TypeError) //The expected behavior here depends on design choices for the system.   It might or might not be desired here to have an error thrown  
        });
        it("only first input array", () => {
            td.when(isArrayStub.default(['Hi','world'])).thenReturn(true)
            td.when(isArrayStub.default('Hi')).thenReturn(false)
            expect(SUT.default(['Hi', 'world'], 'Hi')).to.deep.equal(['Hi', 'world'])
            //Here again we might possibly want to get an error thrown instead, i.e. expect(() => SUT.default(['Hi','world'], 'Hi')).to.throw(TypeError) 
        });
        it("only second input array", () => {
            td.when(isArrayStub.default(['Hi','world'])).thenReturn(true)
            td.when(isArrayStub.default('Hi')).thenReturn(false)
            expect(() => SUT.default('Hi', ['Hi','world'])).to.throw(TypeError)
        });

    })
})