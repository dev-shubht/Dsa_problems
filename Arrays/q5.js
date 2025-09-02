// count occurrences of an element

function countOccurrences(arr, x) {
  let count = 0;
  for (let num of arr) {
    if (num === x) count++;
  }
  return count;
}
console.log(countOccurrences([1, 2, 3, 4, 5, 2, 2, 3, 3], 3));
console.log(countOccurrences([1, 2, 3, 2, 4, 2], 2));
