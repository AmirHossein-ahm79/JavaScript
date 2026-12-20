"use strict";

// Array Methods

// slice (Start, End)
// const numbers = [10, 20, 30, 40, 50];

// console.log(numbers.slice(1));
// console.log(numbers.slice(1, 3));
// console.log(numbers.slice(-2));
// console.log(numbers.slice(0, -2));
// console.log(numbers.slice());
// console.log([...numbers]);

// splice (Start, deleteCount, item1, item2,...)
// console.log(numbers.splice(2));
// console.log(numbers.splice(-1));
// console.log(numbers.splice(2, 2));
// Add New Elements
// numbers.splice(1, 0, 11, 12, 13)
// Replace Some Elements
// console.log(numbers.splice(-2, 1, 41));
// console.log(numbers.splice(1, 2, 21, 31));
// console.log(numbers);

/* 
  splice() changes the original array by adding, removing,
  or replacing elements.
  Use toSpliced() to do the same without modifying the original array.
*/

// with: (index, newValue)
// const numbers = [10, 20, 30, 40, 50];
// const newNumbers = numbers.with(2, 100);
// console.log(newNumbers);
// console.log(numbers);

/* 
  Unlike the traditional way of updating an array element using its index,
  with() returns a new array without modifying the original array.
*/

// join (Separator)
// const skills = ["HTML", "CSS", "JavaScript", "Python"];
// console.log(skills.join(' | '));

// reverse
// const letters = ["a", "b", "c", "d", "e"];
// const reversed = letters.reverse();
// console.log(letters);
// console.log(reversed);

/*
  reverse() changes the original array.
  If you want to reverse an array without modifying it,
  use the non-destructive alternative: toReversed().
*/

// concat: Array1.concat(Array2, Arrat3, ...)
// const classA = ["Ali", "Sara", "Reza"];
// const classB = ["John", "Mike", "David"];
// const allStudents = classA.concat(classB);
// Or
// const allStudents = [...classA, ...classB];
// console.log(allStudents);

// at: (index)
// const fruits = ["Apple", "Banana", "Orange", "Mango"];
// console.log(fruits.at(0));
// console.log(fruits.at(-1));

// Other Ways
// console.log(fruits[0]);
// console.log(fruits[fruits.length - 1]);

// forEach: (callback(element, index, array ))
// const fruits = ["Apple", "Banana", "Orange", "Mango"];
// fruits.forEach(function (fruit, index) {
//   console.log(index, fruit);
// });

// With (for of) loop
// for (const [index, fruit] of fruits.entries()) {
//   console.log(index, fruit);
// }

/*
- forEach() runs a function for each array element.
- forEach() does not change the original array by itself.
- You cannot use break or continue inside forEach().
- forEach() Also works on sets and maps
*/

// map: (callback(current, index, array))
// const numbers = [2, 4, 6, 8];
// const doubledNumbers = numbers.map(function (number, index, arr) {
//   // console.log(index);
//   // console.log(arr);
//   return number * 2;
// });

// console.log(doubledNumbers);

// filter: (callback(current, index, array))
// const products = [
//   { name: "Laptop", price: 1200 },
//   { name: "Mouse", price: 20 },
//   { name: "Keyboard", price: 80 },
//   { name: "Monitor", price: 300 },
//   { name: "Headphone", price: 50 },
// ];
// const result = products.filter(function (product) {
//   return product.price > 100;
// });

// console.log(result);

// reduce: (callback(accumulator, current, index, array), initialAccumulator)
// const numbers = [10, 20, 30, 40];
// const total = numbers.reduce(function (acc, number) {
//   return acc + number;
// }, 0);

// console.log(total);

// other examples

// Double each array element we could do this using (map) method
// const numbers = [1, 2, 3, 4];
// const result = numbers.reduce((acc, number) => {
//   acc.push(number * 2);
//   return acc;
// }, []);

// console.log(result);

// Grouping Items
// const products = [
//   { name: "Laptop", category: "Electronics" },
//   { name: "Mouse", category: "Electronics" },
//   { name: "Shirt", category: "Clothing" },
//   { name: "Shoes", category: "Clothing" },
//   { name: "Phone", category: "Electronics" },
// ];

// const result = products.reduce((acc, product) => {
//   if (!acc[product.category]) {
//     acc[product.category] = [];
//   }

//   acc[product.category].push(product.name);

//   return acc;
// }, {});

// console.log(result);

// Find Maximum Number
// const numbers = [12, 45, 7, 89, 23, 56];
// const result = numbers.reduce((max, number) => {
//   if (number > max) {
//     return number;
//   }

//   return max;
// }, numbers[0]);

// console.log(result);

// Chaining methods

// Example without chaining
// const numbers = [1, 2, 3, 4, 5, 6];
// const filteredNumbers = numbers.filter((num) => num > 2);
// const doubledNumbers = filteredNumbers.map((num) => num * 2);
// const sumOfNumbers = doubledNumbers.reduce((acc, number) => acc + number, 0);
// console.log(sumOfNumbers);

// With chaining
// const result = numbers
//   .filter((num) => num > 2)
//   .map((num) => num * 2)
//   .reduce((acc, number) => acc + number, 0);

// console.log(result);

/*
  Method Chaining allows us to call multiple methods
  one after another on the same result.

  Each method returns a value that we can use
  to call the next method.

  Note: Not all methods support chaining.
  The method must return a value that supports
  calling another method.
*/

// find: (callback)
// It only returns the first match
// const numbers = [3, 7, 12, 15, 20];
// const result = numbers.find(function (number) {
//   return number > 10;
// });

// console.log(result);
/*
  There is an other method called (findLast) that is similar to 
  (find) but it begins finding from end of array
*/

// findIndex: (callback)
// Its similar to indexOf() method but here we can define the way of finding
// const users = [
//   { id: 1, name: "Ali" },
//   { id: 2, name: "Sara" },
//   { id: 3, name: "Reza" },
//   { id: 4, name: "Mina" },
// ];

// const userIndex = users.findIndex(function (user) {
//   return user.name === "Sara";
// });

// console.log(userIndex);
// console.log(users[userIndex]);

/*
  There is an other method called (findLastIndex) that is similar to 
  (findIndex) but it begins finding from end of array
*/

// some: (callback)
// const numbers = [3, 7, 12, 5, 8];
// const result = numbers.some(function (number) {
//   return number > 10;
// });

// console.log(result);

// every: (callback)
// const numbers = [12, 15, 20, 25];
// const result = numbers.every(function (number) {
//   return number > 10;
// });

// console.log(result);

// flat: (depth)
// const numbers = [1, 2, [3, 4], 5, [6, 7]];
// const result = numbers.flat();

// console.log(result);

// More Depth
// const numbers = [1, 2, [3, 4, [5, 6]]];
// // Default depth is 1
// console.log(numbers.flat(2));

// flatMap: (callback)

// Extract skills
// Without flatMap()
// const users = [
//   { name: "Ali", skills: ["HTML", "CSS"] },
//   { name: "Sara", skills: ["JavaScript", "React"] },
//   { name: "Reza", skills: ["Python", "Django"] },
// ];

// const result1 = users.map((user) => user.skills);
// console.log(result1);
// console.log(result1.flat());

// With flatMap()
// const result2 = users.flatMap((user) => user.skills);
// console.log(result2);

// sort: (callback)
// const names = ["Ali", "Reza", "Sara", "Amir"];
// names.sort();

// console.log(names);

// It can't sort numbers because the compare is based on strings
// const numbers = [35, 5, 21, 8, 11];
// numbers.sort();

// console.log(numbers);

// Solution: using compare function as callback
// a - b (Ascending)
// b - a (Descending)
// numbers.sort(function (a, b) {
//   return a - b;
// });

// console.log(numbers);

/*
 sort() changes the original array.
 Use toSorted() to sort an array without modifying it.
*/

// Object.groupBy(Array, callback)
// const students = [
//   { name: "Ali", department: "Computer" },
//   { name: "Sara", department: "Art" },
//   { name: "Reza", department: "Computer" },
//   { name: "Amir", department: "Art" },
//   { name: "Maryam", department: "Computer" },
// ];

// const groupedStudents = Object.groupBy(students, function (student) {
//   return student.department;
// });

// console.log(groupedStudents);

// Another Example
// const products = [
//   { name: "Laptop", price: 1200 },
//   { name: "Mouse", price: 25 },
//   { name: "Keyboard", price: 80 },
//   { name: "Monitor", price: 350 },
//   { name: "Headphone", price: 150 },
// ];
// const groupedProducts = Object.groupBy(products, (product) => {
//   return product.price > 200 ? "Expensive" : "Cheap";
// });

// console.log(groupedProducts);

// ==============================
// More ways of creating arrays

// const numbers = new Array(1, 2, 3, 4, 5, 6);
// console.log(numbers);

// const emptyArray = new Array(6);
// console.log(emptyArray);
// emptyArray.fill(1);
// emptyArray.fill(1, 2);
// emptyArray.fill(1, 2, 4);
// emptyArray.fill(3, 2, 4);
// console.log(emptyArray);

// Array.from(arrayLike, mapFunction, thisArg)
// const result = Array.from({ length: 6 }, () => 1);
// console.log(result);

// const numbers2 = Array.from({ length: 6 }, (current, index) => index + 1);
// console.log(numbers2);

// Mapping function
// const numbers3 = [1, 2, 3, 4, 5];
// const result = Array.from(numbers, (number) => number * 2);

// console.log(result);

// Make array from iterables
// const allElements = document.querySelectorAll("*");
// It returns NodeList
// console.log(allElements);

// Convert to Array
// const allElements2 = Array.from(document.querySelectorAll("*"));
// console.log(allElements2);
