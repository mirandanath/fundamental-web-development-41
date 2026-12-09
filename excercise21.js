/*
● Create a function to convert Excel sheet column title to its corresponding column number.
● Example : 
A -> 1
B -> 2
C -> 3
...
Z -> 26
AA -> 27
AB -> 28 
…
● Example : 
○ Input : AB
○ Output : 28
*/

function textToNumber(input) {
  const char = input.toUpperCase();
  let asciiCode = 0;
  for (let i = 0; i < char.length; i++) {
    asciiCode += (char.charCodeAt(i) - 64) * 26 ** (char.length - 1 - i);
  }
  return asciiCode;
}

console.log(textToNumber("BA"));
