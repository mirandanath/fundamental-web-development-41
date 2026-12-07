/*
Write a function that will combine 2 given array into one array    
a.Example : arr1 = [1, 2, 3], arr2 =  [4, 5, 6] → [1, 2, 3, 4, 5, 6] 
*/

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

function combineGivenArray(array1, array2) {
  return array1.concat(array2);
}

console.log(combineGivenArray(arr1, arr2));
