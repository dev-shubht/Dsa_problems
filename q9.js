// find the average of the elements

function averageArray(arr) {
  let sum = 0;
  for (let num of arr) sum += num;
  return sum / arr.length;
}
console.log(averageArray([1, 2, 3, 4, 5]));
