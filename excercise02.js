/*
Write a function that takes an array of words and returns a string by concatenating the words in the array, separated 
by commas and - the last word - by an 'and'.
a.Example : arr =  ["apple", "banana", "cherry", "date"] → “apple,banana,cherry, and date”
*/

const arr = ["apple", "banana", "cherry", "date"];
let concatWord = arr[0];

for (let i = 1; i < arr.length; i++) {
  if (i == arr.length - 1) {
    concatWord = concatWord + ", and " + arr[i];
  } else {
    concatWord = concatWord + "," + arr[i];
  }
}

console.log(concatWord);
