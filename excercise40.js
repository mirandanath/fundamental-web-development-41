/*
Exercise
● Create a function to convert roman numeral to integer.
● Example 1:
○ Input: s = "III”
○ Output: 3
○ Explanation: III = 3.
● Example 2:
○ Input: s = "LVIII"
○ Output: 58
○ Explanation: L = 50, V= 5, III = 3.
● Example 3:
○ Input: s = "MCMXCIV"
○ Output: 1994
○ Explanation: M = 1000, CM = 900, XC = 90 and IV = 4.
*/

const nilai = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

function romansNum(n) {
  let array1 = [];
  let sum = 0;
  //mengubah text input menjadi matrix
  for (let i = 0; i < n.length; i++) {
    array1.push(n.slice(i, i + 1));
  }
  // menambahkan semua character dalam masing-masing index
  for (let i = 0; i < array1.length; i++) {
    sum += nilai[array1[i]];
  }

  //pengecualian untuk IV, IX, XL, XC, CD, CM

  if (n.includes("IV")) {
    sum = sum - 2;
  }

  if (n.includes("IX")) {
    sum = sum - 2;
  }

  if (n.includes("XL")) {
    sum = sum - 20;
  }

  if (n.includes("XC")) {
    sum = sum - 20;
  }

  if (n.includes("CD")) {
    sum = sum - 200;
  }

  if (n.includes("CM")) {
    sum = sum - 200;
  }

  return { sum };
}

console.log(romansNum("MCMXCIV"));
