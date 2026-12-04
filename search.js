const productsName = [
  "Indomie Goreng",
  "Pepsodent",
  "Cheetos",
  "Oatside",
  "Sari Roti",
];
const productsPrice = [3100, 19000, 11000, 9800, 4500];
const productsStock = [200, 125, 300, 100, 350];

const inputNumber = 1;
console.log(
  productsName[inputNumber - 1] +
    ": Rp" +
    productsPrice[inputNumber - 1] +
    " (stok " +
    productsStock[inputNumber - 1] +
    ")",
);


  let printProduct = "";
  productsName.forEach((item, idx) => {
    printProduct += idx + 1 + ". " + item + "\n";
  });
console.log(printProduct);
