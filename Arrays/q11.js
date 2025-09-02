//index of first occurence

function firstOccurence(arr, x) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === x) return i;
  }
  return -1;
}

console.log(firstOccurence([1,2,3,4,4,4,5],4))
