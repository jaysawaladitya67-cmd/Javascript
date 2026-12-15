// Primitive
// 7 types of data types
// 1. Number
// 2. String
// 3. Boolean
// 4. Null
// 5. Undefined
// 6. Symbol
// 7. BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null

let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

// console.log(id === anotherId) //false

const bigNumber = 3456789012345678901234567890n

// Non-Primitive
// Object
// Array
// Function

const heros = ["ironman","hulk","stive"];
let myobj={
    name:"Aditya",
    age:22,

}

const myFunction = function(){
    // console.log("hello world");
}

// console.log(typeof bigNumber);
// console.log(typeof outsideTemp)
// console.log(typeof scoreValue)
// console.log(typeof anotherId)



//stack (premitive), heap (non-premitive)

// let mysoftwarename = "vinimay"
// console.log(mysoftwarename)



let mysoftwarename = "vinimay.co.in"

let anothername= globalThis.mysoftwarename
anothername = "codewithvinimay.com"

console.log(mysoftwarename);
console.log(anothername);


let userOne = {
    email:"user@gogle.com",
    upi:"user@upi",
    password:"1234"
}

let userTwo = userOne
userTwo.email = "twoemail01@gmail.com"

console.log(userOne.email);
console.log(userTwo.email);