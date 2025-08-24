function capitalize(str)
{
    if( str.length < 1 )
        return;

    return str.charAt(0).toUpperCase() + str.slice(1);
}

module.exports = {capitalize};