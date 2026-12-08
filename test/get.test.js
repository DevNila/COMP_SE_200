import {expect} from "chai"
import get from "../src/get.js"

describe("get unit tests", () => {
    describe("successfulPaths", () => {
        it("ListPosition", () => {
            const l = [2,3,4,5];
            expect(get(l,2)).to.equal(4)
        });

        it("Dictonnary", () => {
            const d = {'a': 1, 'b' : 2, 'c': 3};
            expect(get(d,'a')).to.equal(1)
        });

        it("Composite path", () => {
            const obj = {'a': 1, 'b': [2,3, {'u': true, 'v': false}, 4]}
            expect(get(obj, 'b[2].v')).to.equal(false)
        })
    })
    describe("incorrect Path specifications", () => {
        it("out of Range List", () => {
            //if the function call doesn't specifiy a default Value then the default should be 'undefined'
            const l = [1,2,3,4];
            expect(get(l,5)).to.equal(undefined)
        });

        it("out of range with default", () => {
            const l = [1,2];
            expect(get(l,4,0)).to.equal(0)
        });

        it("not in dict with default", () => {
            const d = {'a': 1, 'b': 2, 'c': ['f', 4, 5]}
            expect(get(d, 'f', 'someValue')).to.equal('someValue')
        });

        it("not in composite path", () => {
            const d = {'a': 1, 'b': 2, 'c': ['f', 4, 5]}
            expect(get(d, 'c[3]', 'someValue')).to.equal('someValue')
        })

        it("malformed path string", () => {
            const d = {'a': 1, 'b': 2, 'c': ['f', 4, 5]}
            expect(get(d, 'c [2', 'someValue')).to.equal('someValue') //Here it could possibly also be desired to have an error thrown instead
        })
    }) 
    describe("other malformed function calls", () => {
        it("no object given", ()=>{
            expect(get(null,0)).to.equal(undefined) //Here it could possibly also be desired to have an error thrown instead
        })
        it("no path given", () => {
            expect(get({'a':1, 'b':2}, null)).to.equal(undefined)
        })

    }) 
})