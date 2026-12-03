function squarre(n){
    return n*n;
}

function greet(name, greeting='שלום'){
    console.log(`${greeting} ${name}`)
}

const calculate = (a, b, operation) => operation(a, b);

calculate(6, 3, (x, y) => x * y);
calculate(6, 3, (x, y) => x + y);
calculate(6, 3, (x, y) => x - y);