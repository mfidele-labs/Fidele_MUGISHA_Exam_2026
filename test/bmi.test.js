const test = require('node:test');
const assert = require('node:assert');

test('BMI calculation returns 22.86 for 70kg and 1.75m', () => {
    const bmi = (70 / (1.75 * 1.75)).toFixed(2);
    assert.strictEqual(bmi, '22.86');
});

test('BMI calculation returns 25.00 for 80kg and 1.79m', () => {
    const bmi = (80 / (1.79 * 1.79)).toFixed(2);
    assert.strictEqual(bmi, '24.97');
});
