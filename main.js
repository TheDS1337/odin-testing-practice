function capitalize(str)
{
    if( typeof str !== "string" )
        return null;

    if( str.length < 1 )
        return '';

    return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverseString(str)
{
    if( typeof str !== "string" )
        return null;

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
    if( typeof str !== "string" )
        return null;

    if( str.length < 1 )
        return '';

    if( shiftFactor == 0 )
        return str;

    const alphabetLowerCase = {
        start: 'a'.charCodeAt(0),
        end: 'z'.charCodeAt(0)
    }

    const alphabettUpperCase = {
        start: 'A'.charCodeAt(0),
        end: 'Z'.charCodeAt(0)
    }

    const alphabetSize = 1 + alphabetLowerCase.end - alphabetLowerCase.start;

    return String.fromCharCode(...str.split("").map(char => {
        const charCode = char.charCodeAt(0);

        return charCode >= alphabettUpperCase.start && charCode <= alphabettUpperCase.end
            ? alphabettUpperCase.start + ((charCode - alphabettUpperCase.start + shiftFactor) % alphabetSize)
            : charCode >= alphabetLowerCase.start && charCode <= alphabetLowerCase.end
            ? alphabetLowerCase.start + ((charCode - alphabetLowerCase.start + shiftFactor) % alphabetSize)
            : charCode;
    }));
}

function analyzeArray(arr)
{
    if( !Array.isArray(arr) )
        return null;

    const length = arr.length;

    return {
        average: arr.reduce((acc, curr) => acc + curr, 0) / length,
        min: arr.reduce((acc, curr) => curr < acc ? curr : acc),
        max: arr.reduce((acc, curr) => curr > acc ? curr : acc),
        length
    };
}

module.exports = {
    capitalize,
    reverseString,
    calculator,
    caesarCipher,
    analyzeArray
};