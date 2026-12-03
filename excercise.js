// Write a code to find area of rectangle.
// ○ Example : length = 5, width = 3
// ○ Output : 15

let rectangle_length1 = 5;
let rectangle_width1 = 3;
let rectangle_area = rectangle_length1 * rectangle_width1;
console.log(rectangle_area);

// Write a code to find perimeter of rectangle.
// ○ Example : length = 5, width = 3
// ○ Output : 16

let rectangle_length2 = 5;
let rectangle_width2 = 3;
let rectangle_perimeter = 2 * (rectangle_length2 + rectangle_width2);
console.log(rectangle_perimeter);

//Write a code to find diameter, circumference and area of a circle.
//○ Example : radius = 5
//○ Output : diameter = 10, circumference = 31.4159,
//area = 78.539

let radius = 5;
let diameter = 2 * radius;
let circumference = ((2 * 22) / 7) * radius;
let circle_area = (22 / 7) * radius * radius;
console.log(diameter);
console.log(circumference);
console.log(circle_area);

//Write a code to find angles of triangle if two angles are given.
//○ Example : a = 80, b = 65
//○ Output : 35

let triangle_a = 80;
let triangle_b = 65;
let triangle_c = 180 - triangle_a - triangle_b;
console.log(triangle_c);

//Write a code to convert days to years, months and days (Notes: 1 year : 365 days, 1 month : 30 days).
//○ Example : 400 days → 1 year, 1 month, 5 days
//○ Example: 366 days → 1 year, 0 month, 1 day

let total_day = 366;
let year = Math.floor(total_day / 365);
let month = Math.floor((total_day - year * 365) / 30);
let day = Math.floor(total_day - year * 365 - month * 30);
console.log(year + " year, " + month + " month, " + day + " day");

//Write a code to get difference between dates in days.
//○ Example : date1 = 2022-01-20, date2 = 2022-01-22
//○ Output : 2

let day1 = "2022-01-20";
let day2 = "2022-01-22";
let day1_date = new Date(day1);
let day2_date = new Date(day2);
let date_difference = day2_date - day1_date; // dalam milidetik
let date_difference_in_day = date_difference / (24 * 60 * 60 * 1000);
console.log(date_difference_in_day);
