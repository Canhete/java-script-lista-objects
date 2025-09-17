/* Part I

    Create an object car with properties: brand, model, year. Access and print the brand.
    Print the brand in uppercase using a string function.
    Add a property colors (an array of at least 3 colors).
    Print the last color.
    Update the year by adding +1 to it.
    Check if the color red exists in the colors property.
    Remove the colors property.
    Print the first 3 digits of the brand
    Create an object student with a name property and nested property grades (math, english). Print the math grade.
    Use Object.keys(student) to print all the keys.
    Use Object.values(student) to print all the values.
*/

const car = {
  brand: "Eco",
  model: "Sport",
  year: 2013,
};

console.log(car.brand);
console.log(car.brand.toUpperCase());

car.colors = ["white, black, grey, dark grey"];

console.log(car["colors"].split(", ").pop());

car.year++;

console.log(car.year);

console.log(car.colors.includes("red"));

delete car.colors;

console.log(car.brand.slice(0, 3));

const student = {
  name: "Rafael",
  grades: {
    math: 10,
    english: 9,
    portuguese: 8,
    literature: 7,
    science: 6,
  },
};

console.log(student.grades.math);

console.log(Object.keys(student));
console.log(Object.values(student));
