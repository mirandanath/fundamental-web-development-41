/*
● Create a function that can accept input as an array of objects and switch all values into property and property 
into value
● Example : 
○ Input : [{ name: ‘David’, age: 20 }]
○ Output : [{ David: ‘name’, 20: ‘age’}]
*/

function switchValue(name: string, age: number) {
  type userData = {
    name: string;
    age: number;
  };

  const Input: userData = {
    name: name,
    age: age,
  };

  for (let key in Input) {
    console.log(Input[key] + " : " + "'" + key + "'");
  }
}

switchValue("Thania", 30);
