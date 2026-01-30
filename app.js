function multiply(n1,n2){
    return n1 * n2;
}

function double(Number){
    return multiply(Number,2)
}

function printDouble(number){
    const result = double(number);
    console.log(result);
}

printDouble(5);
