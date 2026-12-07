/*
Write a function that will combine 2 given array into one array    
a.Example : arr1 = [1, 2, 3], arr2 =  [4, 5, 6] → [1, 2, 3, 4, 5, 6] 
*/

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const lengthofArr1 = arr1.length;

//Cara 1
const concatArr1 = arr1.concat(arr2);
console.log(concatArr1);

//Cara 2

for (let i = 0; i < arr2.length; i++) {
  arr1[lengthofArr1 + i] = arr2[i];
}

console.log(arr1);
