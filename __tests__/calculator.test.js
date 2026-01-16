import { divide } from '../src/calculator.js';

describe('divide', () => {
    it('adds two positive numbers', () => {
        expect(divide(10, 2)).toBe(5);
    });

    it('throws TypeError if first argument is not a number', () => {
        expect(() => divide("10", 2)).toThrow(TypeError);
    });

    it('throws TypeError if second argument is not a number', () => {
        expect(() => divide(10, "2")).toThrow(TypeError);
    });

    it('throws TypeError if argument is NaN', () => {
        expect(() => divide(NaN, 2)).toThrow(TypeError);
    });
    
    it('throws RangeError when dividing by zero', () => {
        expect(() => divide(10, 0)).toThrow(RangeError);
    });
});