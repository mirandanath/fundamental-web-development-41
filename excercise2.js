// Input
// const randomStr = Belajar
// const findChar = a
// Output: 3

const randomStr = "Belajar";
const findChar = "a";

let findCharIndex;

for (let i = 0; i >= 0; i++) {
  findCharIndex = i;
  if (randomStr[i] === findChar) break;
}

console.log(findCharIndex);

