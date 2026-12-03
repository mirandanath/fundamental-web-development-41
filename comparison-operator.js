// COMPARISON OPERATOR
// ==
// ===
// !=
// !==
// >
// <
// >=
// <=

// == Membandingkan nilainya saja, vs === Membandingkan nilai dan tipe datanya data
console.log("abc" == "abc"); // true
console.log(123 == "123"); // true
console.log(123 === "123"); // false, karena tipe data berbeda, yang kiri number, yang kanan string
console.log("Purwadhika" == "purwadhika"); // false, karena case sensitive dianggap dua nilai yang berbeda

// != vs !==
console.log("abc" != "abc"); // false, karena nilainya sama
console.log(123 !== "123"); // true, karena tipe data berbeda, yang kiri number, yang kanan string

console.log(null == undefined); // true, karena dianggap sama-sama tidak memiliki nilai
console.log(null === undefined); // false, karena tipe data berbeda

// >, >=
console.log(100 > 100); // false
console.log(100 >= 100); // true

// <, <=
console.log(100 < 109); // true
console.log(101 <= 101); // true
