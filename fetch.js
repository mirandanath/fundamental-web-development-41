/*
async function getData(url) {
  const response = await fetch(url);
  //const data = await response.text(); // String
  const data = await response.json(); // JavaScript Object
  console.log(data);
}

getData("https://jsonplaceholder.typicode.com/posts");

*/

// FETCH : Berfungsi untuk request call API (promise based)

fetch("https://jsonplaceholder.typicode.com/posts")

  .then((res) => {
    if (!res.ok) throw new Error("Fetch failed!");
    return res.json(); //convert JSON -> object JS karena res yang dihasilkan bentuknya masih string
  })
  .then((res) => {
    console.log(res); // Kenapa harus buat .then lagi? Karena kalau di console.log di .then sebelumnya, masih on process jadi hasilnya blm keluar (.JSON adalah promise juga jadi ada loading time)
  })
  .catch((err) => {
    console.log(err);
  });
