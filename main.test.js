const {
    capitalize,
    reverseString
} = require('./main.js');

test("capitalization of amine is equal to Amine", () => {
  expect(capitalize("amine")).toBe("Amine");
});

test("string reversal of Good norming is equal to gnimron dooG", () => {
  expect(reverseString("Good morning")).toBe("gninrom dooG");
});