// spread operator: it is used to expand or spread the elements of array or object
// symbol: ...
// spread usecase : 1.merging multiple array or object into one
let arr1 = [23,45,56,78]
let arr2 = [23,44,32,54]
console.log("only array:" , arr1)
console.log("spreded array:", ...arr1)
let mergedArray = [ ...arr1,22,23, ...arr2]
console.log("merged array:", mergedArray)

// spread in object (key:value pair)
let person={
    name: "Sita",
    contact: "9767413949",
    gender: "male",
    age: 20,
    income: 45000,
}
console.log("normal object:", person)

let student= {
    college: "Shikshyalaya",
    marks: 60,
    subject : "nepali",
    ...person  
}
console.log(student)