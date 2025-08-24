function capitalize(str)
{
    if( str.length < 1 )
        return '';

    return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverseString(str)
{
    if( str.length < 1 )
        return '';

    return str.split("").reverse().join("");
}

const calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    divide: (a, b) => a / b,
    multiply: (a, b) => a * b,
}

function caesarCipher(str, shiftFactor)
{
    if( shiftFactor == 0 )
        return str;

    const alphabetStartLowerCase = 'a'.charCodeAt(0);
    const alphabetStartUpperCase = 'A'.charCodeAt(0);
    const alphabetSize = 1 + 'z'.charCodeAt(0) - alphabetStartLowerCase;

    return String.fromCharCode(...str.split("").map(char => {
        const charCode = char.charCodeAt(0);

        return charCode < alphabetStartLowerCase
            ? alphabetStartUpperCase + ((charCode - alphabetStartUpperCase + shiftFactor) % alphabetSize)
            : alphabetStartLowerCase + ((charCode - alphabetStartLowerCase + shiftFactor) % alphabetSize);
    }));
}

module.exports = {
    capitalize,
    reverseString,
    calculator,
    caesarCipher
};