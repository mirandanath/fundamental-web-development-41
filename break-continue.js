// BREAK    : Menghentikan looping
// CONTINUE : Melewati 1 kali looping

// BREAK
for (let i = 5; i < 10; i++) {
  console.log(i);
  if (i === 7) break;
} //Output: 5 6 7

for (let i = 5; i < 10; i++) {
  if (i === 7) break;
  console.log(i);
} //Output: 5 6

//CONTINUE
for (let i = 5; i <= 10; i++) {
  if (i === 7) continue;
  console.log(i);
} //Output 5 6 8 9 10

