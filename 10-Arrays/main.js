"use strict";

// Array Methods

// SLICE (Start, End)
// const numbers = [10, 20, 30, 40, 50];

// console.log(numbers.slice(1));
// console.log(numbers.slice(1, 3));
// console.log(numbers.slice(-2));
// console.log(numbers.slice(0, -2));
// console.log(numbers.slice());
// console.log([...numbers]);

// SPLICE (Start, deleteCount, item1, item2,...)
// console.log(numbers.splice(2));
// console.log(numbers.splice(-1));
// console.log(numbers.splice(2, 2));
// Add New Elements
// numbers.splice(1, 0, 11, 12, 13)
// Replace Some Elements
// console.log(numbers.splice(-2, 1, 41));
// console.log(numbers.splice(1, 2, 21, 31));
// console.log(numbers);

// JOIN (Separator)
// const skills = ["HTML", "CSS", "JavaScript", "Python"];
// console.log(skills.join(' | '));

// REVERSE
// const letters = ["a", "b", "c", "d", "e"];
// const reversed = letters.reverse();
// console.log(letters);
// console.log(reversed);

// CONCAT: Array1.concat(Array2, Arrat3, ...)
// const classA = ["Ali", "Sara", "Reza"];
// const classB = ["John", "Mike", "David"];
// const allStudents = classA.concat(classB);
// Or
// const allStudents = [...classA, ...classB];
// console.log(allStudents);

// AT: (index)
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
