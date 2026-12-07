/*
Write a function to find the difference in 2 given array
a.Example : arr1 = [1, 2, 3, 4, 5], arr2 =  [3, 4, 5, 6, 7] → [1, 2, 6, 7] 
*/

const arr1 = [1, 2, 3, 4, 5];
const arr2 = [3, 4, 5, 6, 7];
let uniqueArr = [];

for (let i = 0; i < arr1.length; i++) {
  if (arr2.includes(arr1[i]) === false && uniqueArr.includes(arr1[i]) === false)
    uniqueArr.push(arr1[i]);
}

for (let i = 0; i < arr2.length; i++) {
  if (arr1.includes(arr2[i]) === false && uniqueArr.includes(arr2[i]) === false)
    uniqueArr.push(arr2[i]);
}

console.log(uniqueArr);
