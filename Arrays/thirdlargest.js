// Given an array of n integers, the task is to find the third largest element. All the elements in the array are distinct integers. 
function thirdLargest(arr){
    let n = arr.length;

    let first = -Infinity;
    for (let i=0; i<n; i++){
        if(arr[i] > first) first = arr[i];
    }

    let second = -Infinity
    for(let i = 0; i<n; i++) {
        if (arr[i]> second && arr[i] < first) {
            second = arr[i];
        }
    }

    let third = -Infinity;
    for (let i = 0; i < n; i++){
        if(arr[i] > third && arr[i] < second) {
            third = arr[i]
        }
    }

    return third;
}

let arr = [1,14,2,16,10,20];
console.log(thirdLargest(arr));