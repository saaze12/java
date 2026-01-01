// Task 1 – Variables and Template Literals
// Create two variables, firstName and lastName, and combine them into a greeting message using template literals. Log the message.

const firstName = "Saji";
const lastName = "Chakradhar";
const greetingmessage = `Hello ${firstName} ${lastName}`;
console.log(greetingmessage);

// Task 2 – let and const Scope
// Create a let variable inside a block {} and try to access it outside. Then do the same with a const variable. Observe the errors.

// {
//     let a = 6;
//     const b = 10;
// };
// // console.log(a);
// console.log(b);

// Task 3 – Arrow Function Simple
// Write an arrow function greet that takes a name and returns "Hello, !". Test it with your name.

const greet = (name) => `Hello! ${name}`;
console.log(greet("Saji"));

// Task 4 – Arrow Function with Multiple Parameters
// Write an arrow function multiply that takes two numbers and returns their product. Log the result for 5 and 6.

const multiply = (a, b) => {
    return a * b;
};
console.log(multiply(5, 6));

// Task 5 – Object Destructuring
// Create an object person with keys name, age, and country. Destructure the object to extract name and country into variables and log them.

const person = {
    name: "Ram",
    age: 40,
    country: "China",
};
const { name, country } = person;
console.log(name, country);

// Task 6 – Array Destructuring
// Create an array [10, 20, 30, 40]. Destructure the first two elements into variables and log them.

const numbers = [10, 20, 30, 40];
const [first, second] = numbers;
console.log(first, second);

// Task 7 – Default Parameters
// Write a function sayHello with a parameter name that defaults to "Guest" if not provided. Log the output when called with and without an argument.

function sayHello(name = "Guest") {
    console.log(`Hello,${name}`);
}
sayHello("Ram");
sayHello();

// Task 8 – Rest Operator (Sum of Numbers)
// Write a function sumAll using the rest operator (...numbers) that calculates the sum of any number of inputs. Test with 1, 2, 3, 4.

const sumAll = (...numbers) => {
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }
    console.log(sum);
};
sumAll(1, 2, 3, 4);

// Task 9 – Spread Operator with Arrays
// Create two arrays [1, 2, 3] and [4, 5]. Merge them into a new array using the spread operator and log the result.

let array1 = [1, 2, 3];
let array2 = [4, 5];
let merged1 = [...array1, ...array2];
console.log(merged1);

// Task 10 – Merge and Destructure Objects
// Create two objects: {a: 1, b: 2} and {c: 3, d: 4}. Merge them using the spread operator. Then destructure the merged object to extract a and d and log them.

const object1 = { a: 1, b: 2 };
const object2 = { c: 3, d: 4 };
const merged = { ...object1, ...object2 };
console.log(merged);
let{a,d}=merged ;
console.log(a,d);