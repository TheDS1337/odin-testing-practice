const {
    capitalize,
    reverseString,
    calculator,
    caesarCipher,
    analyzeArray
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

describe("Caesar ciphering testing for different cases", () => {
    test("Caesar ciphering lower letter only with shift equal to 3", () => {
        expect(caesarCipher("aminez", 3)).toBe("dplqhc");
    });

    test("Caesar ciphering upper letter only with shift equal to 5", () => {
        expect(caesarCipher("AMINZ", 5)).toBe("FRNSE");
    });

    test("Caesar ciphering upper + lower for shift bigger than number of alphabet (50)", () => {
        expect(caesarCipher("LolZ", 50)).toBe("JmjX");
    });

    test("Caesar ciphering with not only alphabet, but additional characters", () => {
        expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
    });
})

test("analyzeArray returns correct information for [1, 8, 3, 4, 2, 6]", () => {
        expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
            average: 4,
            min: 1,
            max: 8,
            length: 6
        });
});