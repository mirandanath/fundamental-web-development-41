/*
Write a function from a given array of mixed data types and return the sum of all the number
a.Example : mixedArray = ["3", 1, "string", null, false, undefined, 2] → 3
*/

const mixedArray = ["3", 1, "string", null, false, undefined, 2];
let totalSum = 0;

function sumNumber() {
  for (let i = 0; i < mixedArray.length; i++) {
    if (typeof mixedArray[i] === "number") {
      totalSum = totalSum + mixedArray[i];
    }
  }
  return totalSum;
}

console.log(sumNumber());
