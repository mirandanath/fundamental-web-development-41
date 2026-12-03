// PRIMITIVE DATA TYPES
// - String
// - Number
// - Boolean
// - Undefined & Null

// STRING : Tipe data yang nilainya diapit dengan '...' / "..." / `...`
let campusName = "Purwadhika BSD";
console.log(typeof campusName);

let randomString = "12345";
console.log(typeof randomString);

// NUMBER : Tipe data yang nilainya berupa angka
let score = 100;
let discount = 10.5;
console.log(typeof score);
console.log(typeof discount);

// BOOLEAN : Tipe data yang berisikan 2 nilai, yaitu true / false
const isGraduated = true;
const isPassed = false;

// UNDEFINED & NULL
let startNumber; // undefined, bisa diberi " = undefined" atau tidak
let endNumber = null;
console.log(typeof startNumber);

startNumber = 1000; // biasanya undefined dan null digunakan untuk memberikan nilai awal pada sebuah variable


//STRING LITERALS
let fullName = 'Aboy';
let address = "BSD";
let age = 30;

//Halo, nama saya adalah fullName. Rumah saya ada di address, dan umur saya yaitu age.
console.log("Halo, nama saya adalah " + fullName + ". Rumah saya ada di " + address + ", dan umur saya yaitu " + age + ".");
console.log(`Halo, nama saya adalah ${fullName}. Rumah saya ada di ${address}, dan umur saya yaitu ${age}.`);  
