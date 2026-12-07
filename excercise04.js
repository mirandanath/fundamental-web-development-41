/*
Write a function to calculate each element in the same position from two arrays of integer. Assume both arrays are of 
the same length.
a.Example : [1, 2, 3] + [3, 2, 1] → [4, 4, 4]
*/

const arr1 = [1, 2, 3];
const arr2 = [3, 2, 1];

const newArr = arr1.map((item, index) => {
  return item + arr2[index];
});

console.log(newArr);
