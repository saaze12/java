// template lterals or string interpolation example
// it defines a string with embedded expressions
// syntax: `${expression}`


let fullname = "John Doe";
let age = 45;

// traditional way of string concatenation
let myString1 =  "My name is "  + fullname + " and my age is "  + age
console.log(myString1)
// using template literals
let myString2 = `My name is ${fullname} and my age is ${age}`
console.log(myString2)



// traditional method
const name = 'John'
const old = 30
const fullMessage = 'My name is ' + name + ' and I am ' + old + ' years old '
console.log(fullMessage)


// using temmlate literals
const myMessage = ` My name is ${name.toUpperCase()} and I am ${old} yeras old`
console.log(myMessage)
