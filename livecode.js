function maxNumberofWords(item) {
  // Menghitung jumlah space
  array = item;
  let arraySumSpace = [];
  let sumSpace = 0;

  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array[i].length; j++) {
      if (array[i].substring(j, j + 1) === " ") {
        sumSpace += 1;
      }
    }
    //Memasukkan jumlah space ke dalam array dan mereset angka sumSpace
    arraySumSpace.push(sumSpace);
    sumSpace = 0;
  }

  //Membandingkan jumlah space

  let maxNumber = 0;
  let result = 0;
  for (let i = 0; i < arraySumSpace.length; i++) {
    if (arraySumSpace[i] >= maxNumber) {
      maxNumber = arraySumSpace[i];
      result = arraySumSpace[i] + 1;
    }
  }
  return result;
}

console.log(
  maxNumberofWords([
    "alice and bob love leetcode",
    "i think so too",
    "this is great thanks very much",
  ]),
);

console.log(
  maxNumberofWords(["please wait", "continue to fight", "continue to win"]),
);

console.log(maxNumberofWords(["nathania"]));
