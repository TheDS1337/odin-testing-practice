const {
    capitalize,
    reverseString,
    calculator
} = require('./main.js');

test("capitalization of amine is equal to Amine", () => {
  expect(capitalize("amine")).toBe("Amine");
});

test("string reversal of Good norming is equal to gnimron dooG", () => {
  expect(reverseString("Good morning")).toBe("gninrom dooG");
});

describe("has a calculator object with all its functionalities", () => {
    test("calculator can add 1 and 2", () => {
        expect(calculator.add(1, 2)).toBe(3);
    });

    test("calculator can substract", () => {
        expect(calculator.subtract(1, 2)).toBe(-1);
    });

    test("calculator can divide", () => {
        expect(calculator.divide(1, 2)).toBe(0.5);
    });

    test("calculator can multiply", () => {
        expect(calculator.multiply(1, 2)).toBe(2);
    });
});