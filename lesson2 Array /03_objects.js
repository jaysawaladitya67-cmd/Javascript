// sigleton
// Object.create

// object literals

const mysym = Symbol("key1")

const JsUser = {
    name:"Aditya",
    "full name":"Aditya Jaysawal",
    // mysym: "mykey1",
     [mysym]: "mykey1",
    age: "22",
    location: "Bhopal",
    email: "adityajaysawal27@gmail.com",
    isLoggedIn: false,
    lastLoginDays:["Monday","Saturday"]
}

// console.log(JsUser.email)
// console.log(JsUser["email"])
// console.log(JsUser["full name"])
// // console.log(JsUser.mysym)
// console.log(JsUser[mysym])

JsUser.email ="adityajaysawal27@gmail.com"
// Object.freeze(JsUser)
JsUser.email = "adityajaysawal96@gmail.com"
// console.log(JsUser)


JsUser.greeting =function(){
    console.log("Hello Aditya");
}

JsUser.greetingTwo =function(){
    console.log('Hello Guys $(this.name)');
}
console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());
JsUser.greeting();