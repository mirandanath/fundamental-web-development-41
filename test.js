/*
Write a function to insert multiple given integer (not an array) to an array and have a maximum size input. The 
array can only have a maximum size from a given input. (if the maximum size of the given input is 5 than the array 
can only contain 5 elements). 
a. maxSize = 5, given integers is 5, 10, 24, 3, 6, 7, 8                                                                                                                                        
The function will return [5, 10, 24, 3, 6]
*/


const integers = "24,7";

let newIntegers = integers;

newIntegers = newIntegers.substring(
      newIntegers.indexOf(",") + 1,
      newIntegers.length,
    )
      console.log(newIntegers);