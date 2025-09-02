//find the second smallest element

function secondSmallest(arr) {
    let first = Infinity, second = Infinity
    for (let num of arr) {
        if(num < first) {
            second = first;
            first = num
        } else if (num < second && num > first){
            second = num;
        }
    }
    return second;
}
console.log(secondSmallest([10,20,30,45,66,89,50]))