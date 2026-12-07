/*
Write a function from a given array of numbers and return the second smallest number
a.Example : numbers = [5, 3, 1, 7, 2, 6] → 2
*/

const numbers = [5, 3, 1, 7, 2, 6];

let min = numbers[0];

//mencari nilai minimum
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] < min) {
    min = numbers[i];
  } else {
    min = min;
  }
}

//mencari selisih terkecil dengan nilai minimum
let selisih = numbers[0] - min;
let secondMin = numbers[0];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] - min < selisih && numbers[i] - min !== 0) {
    secondMin = numbers[i];
    selisih = numbers[i] - min;
  } else {
    secondMin = secondMin;
    selisih - selisih;
  }
}

console.log(secondMin);
