const add = require('./add');

describe('Tests for addition function at TechQuality Assurance', () => {

    test('should add two positive numbers correctly', () => {
        expect(add(5, 3)).toBe(8);
    });

    test('should add two negative numbers correctly', () => {
        expect(add(-2, -4)).toBe(-6);
    });

    test('should handle adding a positive and a negative number', () => {
        expect(add(10, -3)).toBe(7);
    });

    test('should return the same number when adding zero', () => {
        expect(add(7, 0)).toBe(7);
    });

});