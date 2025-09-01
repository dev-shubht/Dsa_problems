// write a function that :
// 1. takes an array of numbers
// 2. returns the sum of all numbers
// 3. write the time-complexity in Big-O Form

function sumArray(numbers) {
    let sum = 0;
    for (let i=0; i<numbers.length; i++){
        sum += numbers[i];
    }
    return sum;
}

console.log(sumArray([1,2,3,4,5]));