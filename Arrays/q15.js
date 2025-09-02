// rotate array by k steps [1,2,3,4,5], k=2 → [4,5,1,2,3]

function rotateArray(arr, k) {
    k = k % arr.length;
    return arr.slice(-k).concat(arr.slice(0, -k));
}

console.log(rotateArray([1,2,3,4,5,6],2))