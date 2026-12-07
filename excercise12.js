/*
Write a function to insert multiple given integer (not an array) to an array and have a maximum size input. The 
array can only have a maximum size from a given input. (if the maximum size of the given input is 5 than the array 
can only contain 5 elements). 
a. maxSize = 5, given integers is 5, 10, 24, 3, 6, 7, 8                                                                                                                                        
The function will return [5, 10, 24, 3, 6]
*/

const maxSize = 5;
const integers = "5,10,24,7,4";

let newArray = [0];
let newIntegers = integers + ",";

function newArrayResult() {
  for (let i = 0; i < maxSize; i++) {
    newArray[i] = Number(newIntegers.substring(0, newIntegers.indexOf(",")));
    newIntegers = newIntegers.substring(
      newIntegers.indexOf(",") + 1,
      newIntegers.length,
    );
  }
  return newArray;
}

console.log(newArrayResult());
