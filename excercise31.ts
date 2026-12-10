/*
● Create a function to find a factorial number using recursion
● Example
○ Input :  5
○ Output: 5! = 5 x 4 x 3 x 2 x 1 = 120
*/

function factorialNumberCalc(Input: number) {
  let Output: number = 1;
  let Text: string = "1";
  for (let i = 2; i <= Input; i++) {
    Output = Output * i;
    Text = i + " x " + Text;
  }
  console.log(`${Input}! = ${Text} = ${Output}`);
}

factorialNumberCalc(5);
