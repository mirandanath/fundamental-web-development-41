/*
Write a function that adds an element to the end of an array. However, the element should only be added if it is not 
already in the array.
a.Example : arr = [1, 2, 3, 4], newElement = 4   →   [1, 2, 3, 4]      
b.Example : arr = [1, 2, 3, 4], newElement = 7   →   [1, 2, 3, 4, 7]
*/

const arr = [1, 2, 3, 4];
const newItem = 7;
let duplicateStatus = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] === newItem) {
    duplicateStatus = 1;
  } else {
    duplicateStatus = duplicateStatus;
  }
}

if (duplicateStatus === 0) {
  arr.push(newItem);
}

console.log(arr);

// Cara cepat

function AddItemArray(arrNumbers, newItem) {
  if (arrNumbers.includes(newItem) === false) arrNumbers.push(newItem);
  return arrNumbers;
}

console.log(AddItemArray([1, 2, 3, 4], 7));
