// FOR IN LOOP

const user = {
  username: "immanuel",
  email: "imm@gmail.com",
};

for (let key in user) {
  console.log(key); //Mengeluarkan label key yang ada pada sebuah object
  console.log(user[key]); //user[username] --> user[email] (mengeluarkan label key dan isi key pada sebuah object)
}
