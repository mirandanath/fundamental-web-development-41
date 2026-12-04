const fruits = ["Anggur", "Jeruk", "Nanas"];
for (let i = 1; i < fruits.length; i++) {
  console.log(i);
  console.log(fruits[i]); //fruits[0] --> fruits [1] ---> fruits[2]
}

// for...of
const drinks = ["Es Teh", "Air Mineral", "Es Teller"];
for (let item of drinks) {
  console.log(item);
}

const numbers = [100, 50, 10];
//.forEach
numbers.forEach((item, idx) => {
  console.log(item);
  console.log(idx);
});

// .map (digunakan apabila ingin memodifikasi array)
const newNumbers = numbers.map((item, index) => {
  return item * 2;
});
console.log(newNumbers); //Akan menghasilkan array baru, dimana array baru adalah array lama dikali 2. Bisa dipakai continue/break juga kalau hanya bbrp item yang mau dimodify
//untuk .map, array baru yang dihasilkan memiliki jumlah index yang sama seperti array lama

//.filter
const alphabets = ["a", "b", "c", "d", "e"];
const filteredAlphabets = alphabets.filter((item, index) => {
  if (item === "a") return item;
});
console.log(filteredAlphabets);
