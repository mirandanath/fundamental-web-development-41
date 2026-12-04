// ARRAY
// Declaration

const alphabets = ["a", "b", "c", "d", "e"];
const randomStr = new Array("x", "y", "z");

// Read Data
const fruits = ["Apel", "Anggur", "Jeruk", "Nanas"];
console.log(fruits[1]); // Output: Anggur
console.log(fruits[3]); // Output: Nanas
console.log(fruits[100]); // Output: undefined

// Update Data
const foods = ["Gado-Gado", "Mie Ayam", "Ayam Geprek"];
foods[2] = "Bakmi"; // Ayam Geprek akan berubah menjadi Bakmi
foods[5] = "Mie Goreng"; // Akan masuk Mie Goreng di index ke-5, sementara index ke-3 dan ke-4 akan kosong (2 empty items)
console.log(foods);

// Delete Data
const province = ["Banten", "Jakarta", "Jawa Barat"];
delete province[0]; // Banten akan terhapus menjadi undefined (1 empty item)
console.log(province);
