// find the second largest element

function secondLargest(arr) {
    let first = -Infinity, second = -Infinity
    for ( let num of arr) {
        if(num > first) {
            second = first
            first = num
        }else if (num > second && num < first) {
            second = num
        }
    }
    return second;
}

console.log(secondLargest([10,20,30,40,50,60,70]))