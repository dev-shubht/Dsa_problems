// A O(n) javascript program to find maximum product
// pair in an array.

// Function to find a maximum product of a triplet
// in array of integers of size n
function maxProduct(arr) {
    let n = arr.length;

    
    let maxA = Number.MIN_SAFE_INTEGER,
    maxB = Number.MIN_SAFE_INTEGER,
    maxC = Number.MIN_SAFE_INTEGER;

   
    let minA = Number.MAX_SAFE_INTEGER,
    minB = Number.MAX_SAFE_INTEGER;

    for (let i = 0; i < n; i++) {
        
       
        if (arr[i] > maxA) {
            maxC = maxB;
            maxB = maxA;
            maxA = arr[i];
        } else if (arr[i] > maxB) {
            maxC = maxB;
            maxB = arr[i];
        } else if (arr[i] > maxC) {
            maxC = arr[i];
        }

        if (arr[i] < minA) {
            minB = minA;
            minA = arr[i];
        } else if (arr[i] < minB) {
            minB = arr[i];
        }
    }

    return Math.max(minA * minB * maxA, maxA * maxB * maxC);
}
 
let arr = [-10, -3, 5, 6, -20];
console.log(maxProduct(arr));