function SumProd(num1, num2) {
    let sum = 0;
    while(num1 > 0 || num2 > 0){
        let p1 = num1 % 10;
        let p2 = num2 % 10;
        sum += p1 * p2;

        num1 = Math.floor(num1 / 10);
        num2 = Math.floor(num2 / 10);

    }
    return sum;
}

console.log(SumProd(12, 15));
