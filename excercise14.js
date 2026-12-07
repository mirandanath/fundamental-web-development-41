/*
Write a function to find duplicate values in an array
a.Example : arr = [1, 2, 2, 2, 3, 3, 4, 5, 5] → [2, 3, 5]   
*/

const arr = [1, 2, 2, 2, 3, 3, 4, 5, 5];
let duplicateArr = [];

for (let i = 0; i < arr.length; i++) {
  for (let j = 0; j < arr.length; j++) {
    if (i === j) continue;
    if (arr[i] === arr[j] && duplicateArr.includes(arr[i]) === false)
      duplicateArr.push(arr[i]);
  }
}

console.log(duplicateArr);
