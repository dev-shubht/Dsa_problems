// Given an array, reverse it without using reverse().

function reverseArray(arr){
    let left = 0, right = arr.length - 1;
    while(left < right){
        [arr[left], arr[right]] = [arr[right],arr[left]]
    }
}