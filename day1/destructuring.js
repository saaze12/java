// destructring : extracting data from arrays and objects
// syntax: const [a,b] = [1,2,3,4]
// syntax: const {a,b} = {a:1,b:2}

// destructuring arrays
let myArr = [1,2,3,4]
let [x,y,z,a,b] = myArr
console.log(x,y,z,a,b)

// destruction objects
let student = {
    fullName: "Hari Prasad",
    age: 23,
    address: "ktm",
    gender: "male",
}
let {age, gender, fullName}= student
console.log(age, gender, fullName)