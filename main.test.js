const {capitalize} = require('./main.js');

test("capitalization of amine is equal to Amine", () => {
  expect(capitalize("amine")).toBe("Amine");
});