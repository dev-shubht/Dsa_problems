// index of last occurence

function lastOccurence(arr, x) {
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] === x) return i;
  }
  return -1;
}
console.log(lastOccurence([1,2,3,4,5,6,6,7,4]))
