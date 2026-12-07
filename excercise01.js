/*
Write a function to get the lowest, highest and average value in the array (with and without sort function).
a. Example : arr = [12, 5, 23, 18, 4, 45, 32] → {lowest : 4, highest: 45, average: 19.8xxx
*/
const arrNumber = [12, 5, 23, 18, 4, 45, 32];
let min = arrNumber[0];
let max = arrNumber[0];
let sum = 0;
let average = 0;

//mencari nilai minimum
for (let i = 0; i < arrNumber.length; i++) {
  if (arrNumber[i] < min) {
    min = arrNumber[i];
  } else {
    min = min;
  }
}
console.log("Lowest : " + min);

//mencari nilai maksimum
for (let i = 0; i < arrNumber.length; i++) {
  if (arrNumber[i] > max) {
    max = arrNumber[i];
  } else {
    max = max;
  }
}
console.log("Highest : " + max);

//mencari nilai average
for (let i = 0; i < arrNumber.length; i++) {
  sum = sum + arrNumber[i];
}
console.log("Average : " + sum / arrNumber.length);
