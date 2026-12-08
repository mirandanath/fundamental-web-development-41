// CLASS : Template untuk membuat object

class User {
  username = "";
  email = "";
  address = "";

  constructor(username, email) {
    this.username = username;
    this.email = email;
  }

  addAddress(newAddress) {
    this.address = newAddress;
  }
  greeting() {
    console.log("Hello User!");
  }
}

const user1 = new User("defryan", "defryan@gmail.com");
const user2 = new User("immanuel", "imm@gmail.com");
console.log(user1); // disini address belum ada karena belum di definisikan
console.log(user2);
user1.addAddress("Bogor"); //mendefinisikan address
console.log(user1);
