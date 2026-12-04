//Write a code to check whether the number is odd or even
//○ Example: 25 → odd number, 2 → even number

const Number = 2;
let numberStatus;

if (Number % 2 === 0) {
  console.log("odd number");
} else {
  console.log("even number");
}

// Write a code to find the sum of the numbers 1 to N
// ○ Example: 5 → 1 + 2 + 3 + 4 + 5 = 15
// ○ Example: 3 → 1 + 2 + 3 = 6

const Number1 = 3;
let sumNumber = 0;

for (let i = 1; i > 0; i++) {
  sumNumber = sumNumber + i;
  if (i === Number1) break;
}

console.log(sumNumber);

// Write a code to find factorial of a number
//○ Example: 4! → 4 x 3 x 2 x 1 = 24
//○ Example: 6! → 6 x 5 x 4 x 3 x 2 x 1 = 720

const Number2 = 6;
let facNumber = 1;

for (let i = 1; i > 0; i++) {
  facNumber = facNumber * i;
  if (i === Number2) break;
}

console.log(facNumber);

//Write a code to print the first N fibonacci numbers
//○ Example: 15 → 610

const Number3 = 15;
let F1Number = 0;
let F2Number = 1;
let fibNumber;

let i = 1;
while (i < Number3) {
  fibNumber = F1Number + F2Number;
  F1Number = F2Number;
  F2Number = fibNumber;
  i++;
}

console.log(fibNumber);

//Write a code to check whether the number is prime number or not
//○ Example: 7 → 7 is a prime number
//○ Example: 6 → 6 is not a prime number

const Number4 = 2;
nearestPrime = Math.floor(Math.sqrt(Number4));
//console.log(nearestPrime);
let a = 0;

for (let i = 0; i <= nearestPrime; i++) {
  if (i === 0) continue;
  if (i === 1) continue;
  a = Number4 % i;
  if (Number4 % i === 0) break;
}
//console.log(a);
if (a === 0) {
  console.log(Number4 + " is not a prime number");
} else {
  console.log(Number4 + " is a prime number");
}
