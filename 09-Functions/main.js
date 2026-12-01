"use strict";

// Default Parameters
// function calculatePrice(price, discount = 0) {
//   return price - (price * discount) / 100;
// }

// console.log(calculatePrice(100));
// console.log(calculatePrice(100, 20));
// console.log(calculatePrice(200, 10));

// ===============================================

/*
// How Passing Arguments by Value and Reference Works?

// Primitive
let age = 20;

// Object
let user = {
  name: "John",
  age: 20,
};

function changeData(number, person) {
  number = 30;
  person.age = 30;
}

changeData(age, user);

console.log(age);
console.log(user.age);
*/

/*
JavaScript always passes arguments by value:
In Primitive: A copy of the actual value is passed.
In Object: A copy of the reference is passed.
*/

// ===============================================

/*
// 1. FIRST-CLASS FUNCTIONS

// In JavaScript, functions are treated as values,
// just like numbers, strings, and arrays.

// This means we can:
// 1. Store a function in a variable.
// 2. Pass a function as an argument.
// 3. Return a function from another function.

function sayHello() {
  console.log("Hello!");
}

// Store a function in a variable
const myFunction = sayHello;

// Call the function
myFunction();

// 2. HIGHER-ORDER FUNCTIONS

// A Higher-Order Function is a function that:
// 1. Receives another function as an argument.
// OR
// 2. Returns another function.

// Example 1: Receiving a function as an argument
function greet() {
  console.log("Hello!");
}

function execute(callback) {
  callback();
}

// Pass a function as an argument
execute(greet);

// The execute function is a Higher-Order Function
// because it receives another function.

// Example 2: Returning a function
function multiplier(number) {
  return function (value) {
    return value * number;
  };
}

const double = multiplier(2);

console.log(double(5));

// The multiplier function is a Higher-Order Function
// because it returns another function.

// IMPORTANT NOTE

// First-Class Functions are a feature of JavaScript.
// Higher-Order Functions are possible because of this feature.

// First-Class Function = Functions can be used as values.
// Higher-Order Function = A function that receives or returns another function.
*/

// ===============================================

/*
// call and apply methods

const user1 = {
  name: "Johnny",

  introduce(job, country) {
    console.log(`Hi, I'm ${this.name}, a ${job} from ${country}.`);
  },
};

// user1.introduce("Developer", "USA");
// user1.introduce("Designer", "Germany");

const user2 = {
  name: "Ted",
};

const introduce = user1.introduce;

// (this) keyword does not work on Regular functions
// introduce('artist', 'italy')

introduce.call(user2, "Barber", "UK");

// We can do the same thing with (apply) but with a list of arguments
const args = ["Software Engineer", "Swiss"];
introduce.apply(user2, args);

// Or Modern Way
introduce.call(user2, ...args);
*/

// ===============================================

// bind method

// const product1 = {
//   name: "Laptop",
//   price: 3000,

//   calculatePriceAndShow(discount, tax) {
//     const finalPrice = this.price - (this.price * discount) / 100 + tax;
//     console.log(`${this.name} price is $${finalPrice}`);
//   },
// };

// product1.calculatePriceAndShow(10, 1.5);

// const product2 = {
//   name: "Iphone 17",
//   price: 1500,
// };

// const calcPrice = product1.calculatePriceAndShow.bind(product2);
// calcPrice(20, 15);

// Partial Application
// const calcPrice10 = product1.calculatePriceAndShow.bind(product2, 10);
// calcPrice10(3.2);

// Usage in Event Listeners
// const title = document.querySelector("h1");

// const titleData = {
//   text: "Advanced Functions",

//   changeText() {
//     console.log(this);
//     title.textContent = this.text;
//   },
// };

// ❌ Won't Work Because Here, (this), Points to title
// title.addEventListener("click", titleData.changeText);
// ✅ Here (this) Points to titleData
// title.addEventListener("click", titleData.changeText.bind(titleData));

// Partial Application
// function add(a, b) {
//   console.log(a + b);
// }

// const addToTen = add.bind(null, 10);
// addToTen(5);
// addToTen(10);

// We Can Also Do This Way:
// function addWith(a) {
//   return function (b) {
//     console.log(a + b);
//   };
// }

// const addToTen = addWith(10);
// addToTen(5);
// addToTen(10);

// ===============================================

/*
// Immediately Invoked Function Expression (IIFE)

function greet() {
  console.log("Hello!");
}

greet();

(function () {
  // Private Varible
  var firstName = "Mike";
  console.log(`Hello ${firstName}`);
})();

// console.log(firstName);

// These Days We Can Use Blocks
{
  const isPrivate = true;
  var is_private = false;
}

// console.log(isPrivate);
// console.log(is_private);
*/

// ===============================================

// Closure

// function createCounter() {
//   let count = 0;

//   return function () {
//     count++;
//     console.log(count);
//   };
// }

// const counter = createCounter();

// counter();
// counter();
// counter();

// The inner function remembers the variables from its outer function.
// Even after the outer function finishes executing,
// the inner function can still access and use those variables.
// This is called a Closure.

// Other Scenarios

// let f;

// function makeClosure() {
//   let x = 100;

//   f = function () {
//     console.log((x *= 2));
//   };
// }

// makeClosure();
// f();
// f();
// f();

// console.dir(f);

// In Timers
// function greetUser(name) {
//   let message = "Welcome";

//   setTimeout(function () {
//     console.log(`${message}, ${name}!`);
//   }, 2000);

//   console.log("Loading...");
// }

// greetUser("Alex");
