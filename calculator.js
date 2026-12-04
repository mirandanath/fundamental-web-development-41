function mathResult() {
  const number1 = 1;
  const number2 = 2;
  const numberOperator = "+";
  return [number1, number2, numberOperator];
}

let [number1, number2, numberOperator] = mathResult();

let result;
if (numberOperator === "+") {
  console.log((result = number1 + number2));
} else if (numberOperator === "-") {
  console.log((result = number1 - number2));
} else if (numberOperator === "*") {
  console.log((result = number1 * number2));
} else if (numberOperator === "/") {
  console.log((result = number1 / number2));
} else {
  console.log((result = "Undefined"));
}
