// OBJECT

//1. Cara mendefinisikan object
// Cara 1
const user = {
  username: "defryan",
  email: "defryan@gmail.com",
  password: "abc12345",
};

//Apabila ingin membuat object untuk user lain:
const user1 = {
  //...
  //...
  //...
};

// Cara 2
const profile = new Object();
profile.fullName = "M Defryan";
profile.address = "Bogor";
profile.hobby = "Ngoding";

//2. Cara mengeluarkan seluruh isi object
console.log(user);
console.log(profile);

//3. Cara memasukkan function ke dalam object dan mengeluarkannya
const student = {
  greeting() {
    console.log("Hello Student");
  },
};
student.greeting();

//4. Cara mengeluarkan masing-masing isi parameter dalam object
const userProfile = {
  firstName: "Muhammad",
  lastName: "Defryan",
  password: "abc12345",
  "full-address": "...",
};
console.log(userProfile.firstName);
console.log(userProfile.lastName);
console.log(userProfile["password"]);
console.log(userProfile["full-address"]); // Bracket digunakan apabila nama variable dalam object menggunakan symbol

//MUTABLE vs IMMUTABLE
//IMMUTABLE

let fullName = "M Defryan";
fullName[0] = "S"; // Tidak merubah fullName
fullName = "S Defryan"; //Harus di re-create
console.log(fullName);

//MUTABLE
const fruits = ["Anggur"];
fruits.push("Nanas");
console.log(fruits);

const vegetables = ["Brokoli", "Sawi"];
const newVegetables = vegetables;
newVegetables.push("Kangkung");
console.log(vegetables); //['Borokoli', 'Sawi', 'Kangkung'] --> ikut keubah
console.log(newVegetables); //['Borokoli', 'Sawi', 'Kangkung']

//Spread Operator: untuk menghindari reference data/type

{
  const vegetables = ["Brokoli", "Sawi"];
  const newVegetables = [...vegetables]; //...disebut dengan spread operator
  newVegetables.push("Wortel");
  console.log(vegetables); //['Borokoli', 'Sawi'] --> tidak ikut berubah
  console.log(newVegetables); //['Borokoli', 'Sawi', 'Wortel']
}

{
  const user = {
    username: "defryan",
  };
  const newUser = { ...user }; //spread operator pada object
  newUser.password = "abc12345";
  console.log(user); //{ username: 'defryan' }
  console.log(newUser); //{ username: 'defryan', password: 'abc12345' }
}

//Destructuring Assignment
const foods = ["Ayam Goreng", "Nasi Uduk", "Nasi Padang"];
const [food1, food2, food3] = foods; //penamaan masing-masing elemen bebas
console.log(food1);
console.log(food2);
console.log(food3);

{
  const studentPwd = {
    fullName: "Immanuel",
    address: "Bintaro",
    age: 25,
  };
  const { age, address, fullName } = studentPwd; //Penamaan harus sama seperti yang didefinisikan di dalam object, namun urutan bebas
  console.log(fullName);
  console.log(address);
  console.log(age);
}
