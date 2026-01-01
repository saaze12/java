// normal function
function addition(){
    let reslut = 4+5
    console.log(reslut)
}



// arrow function or anonymous function example
let myFunction = () =>{
    console.log("my function called")
}
// function call
myFunction()


// arrow function with default parameter
let add = (a=0,b=0)=> {
    let res = a+b
    console.log(res)
}
add(2,5);
add(56);
add();


// OR


let addNumbers = (a,b) =>{
    console.log(a,b)
    return a+b
}
let result = addNumbers(23,55)
console.log(result)

// single line arrow function
// setting default value to a and b parameter
// default parameter : used when no vlaue is passed
let addNumbers2 = (a=0,b=0) => a + b
let result2 = addNumbers2(45,56)
console.log(result2)
let result3 = addNumbers2(34)
console.log(result3)