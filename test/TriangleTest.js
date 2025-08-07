const assert = require('assert');

// directory and file/function you want to test
const triangleCalculator = require('../Triangle').TriangleCalculator; 


describe('Test triangle calculator function', () => { // tell what are you going to test
    it('a = check, b = 1, c = 1', () => { // tell test case
        assert.strictEqual(triangleCalculator('check', 1, 1),
        "Value is not an integer");
    });
    
    it('a = 1, b = 1, c = 1', () => {
        assert.strictEqual(triangleCalculator(1, 1, 1),
        "Equilateral");
    });

    it('a = 1, b = 2, c = 3', () => {
        assert.strictEqual(triangleCalculator(1, 2, 3),
        "Scalene");
    });

    it('a = 500000000, b = 500000, c = 5000000', () => {
        assert.strictEqual(triangleCalculator(5000, 50000, 50000),
        "Value is out of range");
    });
       it('a = -5, b = -4, c = -2', () => {
        assert.strictEqual(triangleCalculator(5, 5, 1),
        "Isosceles");
    });
});

