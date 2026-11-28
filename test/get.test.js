import {expect} from "chai"
import get from "../src/get.js"

describe("getTests", () => {
    it("ListPosition", () => {
        const l = [2,3,4,5];
        expect(get(l,2)).to.equal(4)
    });

    it("Dictonnary", () => {
        const d = {'a': 1, 'b' : 2, 'c': 3};
        expect(get(d,'a')).to.equal(1)
    });

    it("out of Range List", () => {
        const l = [1,2,3,4];
        expect(get(l,5)).to.equal(undefined)
    });

    it("out of range with default", () => {
        const l = [1,2];
        expect(get(l,4,0)).to.equal(0)
    });

    it("not in dict", () => {
        const d = {'a': 1, 'b': 2, 'c': ['f', 4, 5]}
        expect(get(d, 'f', 'someValue')).to.equal('someValue')
    });


    
})