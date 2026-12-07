/*
Write a function to find duplicate values in an array
a.Example : arr = [1, 2, 2, 2, 3, 3, 4, 5, 5] → [2, 3, 5]   
*/

const arr = [1, 2, 2, 2, 3, 3, 4, 5, 5];
function checkDuplicate(array) {
  let duplicateArr = [];
  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array.length; j++) {
      if (i === j) continue;
      if (array[i] === array[j] && duplicateArr.includes(array[i]) === false)
        duplicateArr.push(array[i]);
    }
  }
  return duplicateArr;
}

console.log(checkDuplicate(arr));
