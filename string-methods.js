// METHOD : Code siap pakai, berfungsi untuk memanipulasi data
// STRING METHODS

// Slice
//.slice(startIndex, endIndex)
const description = "Lorem ipsum dolor amet";
console.log(description.slice(0, 5)); // slice index ke-0 sampai ke-4 ---> 'Lorem'
console.log(description.slice(3, 6)); // slice index ke-3 sampai ke-5 ---> 'em '
console.log(description.slice(8, 4)); // Outputnya kosong karena startIndex tidak boleh lebih besar dari endIndex
console.log(description.slice(0, 1000)); // Outputnya 'Lorem ipsum dolor amet' karena endIndex lebih besar dari panjang string

// Substring
// .substring(startIndex, endIndex)
const title = "Belajar Pemrograman";
console.log(title.substring(0, 5)); // substring index ke-0 sampai ke-4 ---> 'Belaj'
console.log(title.substring(5, 0)); // direverse oleh sistem menjadi substring (0,5) ---> 'Belaj'
console.log(title.substring(1000, 0)); // direverse oleh sistem menjadi substring (0,1000) ---> 'Belajar Pemrograman'

// Replace
// .replace(searchValue, newValue)
const desc = "Belajar Pemrograman Javascript dan Javascript";
console.log(desc.replace("Javascript", "Typescript")); // Outputnya 'Belajar Pemrograman Typescript dan Javascript', hanya mengganti kata pertama yang ditemukan

//ToUpperCase & ToLowerCase
// .toUpperCase -> Mengkonversi menjadi huruf besar
// .toLowerCase() -> Mengkonversi menjadi huruf kecil
const alphabets = "abcDEF";
console.log(alphabets.toUpperCase()); // Outputnya 'ABCDEF'
console.log(alphabets.toLowerCase()); // Outputnya 'abcdef'

// IndexOf & LastIndexOf
// .indexOf -> Mencari index suatu data (dari kiri ke kanan)
// .lastIndexOf -> Mencari index suatu data (dari kanan ke kiri)

const characters = "Purwadhika Digital School";
console.log(characters.indexOf("a"));
console.log(characters.lastIndexOf("a"));

// Search
// .search(findText) -> Mencari suatu karakter, outputnya berupa boolean
const Description = "Belajar Web Development";
console.log(Description.search("Web")); // Outputnya 8, karena 'Web' ditemukan di index ke-8
console.log(Description.search("W")); // Outputnya 8, karena 'W' ditemukan di index ke-8

//Kalau gak nemu, outputnya jadi "-1"
