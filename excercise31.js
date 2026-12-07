/*
Based on the array below write a function that will return primitive data types only. 
a.let arr = [1, [], undefined, {}, "string", {}, []];
b.The function will return [1, undefined, “string”]
*/

let arr = [1, [], undefined, {}, "string", {}, []];
let newArr = [];

function primitiveDataType(array) {
  for (let i = 0; i < array.length; i++) {
    if (
      typeof array[i] === "string" ||
      typeof array[i] === "number" ||
      typeof array[i] === "boolean" ||
      typeof array[i] === "undefined" ||
      typeof array[i] === "null"
    )
      newArr.push(array[i]);
  }
  return newArr;
}

console.log(primitiveDataType(arr));
