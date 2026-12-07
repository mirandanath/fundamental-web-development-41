function FindLowestHighestWithSort(numbers) {
  let numbersSorted = numbers.sort((a, b) => a - b);
  let numbersReduced = numbers.reduce(
    (prevValue, currentValue) => prevValue + currentValue,
    0,
  );
  let lowest = numbersSorted[0];
  let highest = numbersSorted[numbersSorted.length - 1];
  let average = numbersReduced / numbers.length;

  return `Lowest number is ${lowest}. Highest number is ${highest}. Average numbers is ${average}`;
}

FindLowestHighestWithSort([1, 100, 25, 50, 3]);