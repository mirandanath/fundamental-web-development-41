// LOGICAL OPERATOR
/*
    AND (&&)
    - Apabila salah 1 kondisi bernilai false, hasil akhir akan false
    - Apabila ingin output akhir bernilai true, semua kondisi harus bernilai true

    OR (||)
    - Apabila salah 1 kondisi bernilai true, hasil akhir akan true
    - Apabila ingin output akhir bernilai false, semua kondisi harus bernilai false

    NOT (!)
    - Negasi/kebalikan
*/

// AND
console.log(10 === 10 && 1 === "1"); //true AND false -> false
console.log(String(123) == "123" && 10 === "10" && Number("1") === "1"); //true AND false AND false -> false
console.log(1 === 1 && 2 === 2 && "abc" === "abc"); //true AND true ANDtrue -> true

// OR
console.log("abc" == "ABC" || 1 === 1); //false OR true -> true
console.log(parseInt("123abc") === Number("123abc") || 100 !== "100"); // false OR true -> true

//parseInt vs Number
const randomStr1 = "123abc1";
console.log(parseInt(randomStr1)); // '123' -> membaca angka di depan s/d huruf
console.log(Number(randomStr1)); //NaN, hanya bisa membaca angka

const randomStr2 = "z123abc1";
console.log(parseInt(randomStr2)); // NaN, -> di awali dengan huruf
console.log(Number(randomStr2)); //NaN, hanya bisa membaca angka

// NOT
console.log(!(1 === 1 && 2 == "2")); // !(true AND true) -> false
