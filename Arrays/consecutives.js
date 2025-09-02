// Maximum consecutive one’s (or zeros) in a binary array
// Given a binary array arr[] consisting of only 0s and 1s, find the length of the longest contiguous sequence of either 1s or 0s in the array.
function maxConsecBits(arr) {
    let maxCount = 0, count = 1;
    
    
    for (let i = 1; i < arr.length; i++) {
    
       
        if (arr[i] === arr[i - 1]) {
            count++;
        }
       
        else {
            maxCount = Math.max(maxCount, count);
            count = 1;
        }
    }

    return Math.max(maxCount, count);
}


let arr = [0, 1, 0, 1, 1, 1, 1];
console.log(maxConsecBits(arr));