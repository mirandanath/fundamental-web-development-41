// Task. Untuk menampilkan kalimat 'Hello, JCWD!' sebanyak 100x
// console.log('Hello, JCWD!');
// console.log('Hello, JCWD!');
// console.log('Hello, JCWD!');
// console.log('Hello, JCWD!');
// ...
// console.log('Hello, JCWD!');

// FOR LOOP
/* 
    Syntax:
    for(first condition; condition; exit way){
        Block of code/task
    }
*/

//i=1; 1<=10? True
//i=2; 2<=10? True
//i=3; 3<=10? True
//i=4; 4<=10? True
//...
//i=10; 10<=10? True
//i=11; 11<=10? False
for (let i = 1; i <= 10; i++) {
  console.log("Hello, JCWD!");
} //Output: Hello, JCWD! sebanyak 10 kali

//i=0; 0<3? True
//i=1; 1<3? True
//i=2; 2<3? True
//i=3; 3<3? False
for (let i = 0; i < 3; i++) {
  console.log(i);
} //Output: 0 1 2

/*
for (let i = 0; i < 3; i--) {
  console.log(i);
}
* //Output: infinite loop


// WHILE LOOP
/*
  Syntax:
  while(condition){
    Block of code/task
  }
*/
let i = 1;
while (i < 5) {
  console.log("Hello, JCWD!");
  i++;
}

//DO WHILE
/*
  Syntax:
  do{
    Block of code/task
  }while(condition)
*/
let init = 0;
do {
  console.log(init);
  init++;
} while (init <= 5);

// PERBEDAAN WHILE LOOP DAN DO WHILE

let i1 = 0;
while (i1 < 0) {
  console.log(i1);
  i1++;
} //Tidak jalan sebab 0 < 0 -> false

let i2 = 0;
do {
  console.log(i2);
  i2++;
} while (i2 <= 0); //Masih jalan 1 kali. Sebab dia do dulu, baru di tambah 1, baru dicek dengan kriteria 1 < 0 -> false
