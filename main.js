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

module.exports = {
    capitalize,
    reverseString,
    calculator
};