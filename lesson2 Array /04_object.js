const tinderUser = {}

tinderUser.id ="124abc"
tinderUser.name ="MSD"
tinderUser.isLoggedIn =false

// console.log(tinderUser);

const regularUser ={
    email:"adityajaysawal27@gmail.com",
    fullname:{
        userfullname:{
        firstname:"aditya",
        lastname: "MSD"
        }
    }
}

// console.log(regularUser.fullname.userfullname.firstname)

const object1 ={1: "A", 2: "B"}
const object2 ={3: "D", 4: "E"}
const object5 ={5: "F", 6: "G"}
// const obj3 = {object1, object2}
// const obj3 = Object.assign({},object1, object2,object5)
const obj3 ={...object1, ...object2, ...object5}
// console.log(obj3);

const users =[
    {
        id: 1,
        email: "adityajaysawal27@gmail.com"
    },
    {
        id:2,
        email: "msd@gmail.com"
    }
]

users[1].email
// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));

// console.log(tinderUser.hasOwnProperty('isLoggedIn'));

const course ={
    coursename: "js in english",
    price: "99",
    courseInstructor: "ADITYA"
}

//const.courseInstructor

const {courseInstructor: instructor} = course
console.log(instructor);

// const navbar =() =>{

// }
// navbar(company ="Aditya")

// api data is json format
// {
//     "name" : "Aditya",
//     "coursename": "js is free",
//     "price": "free"

// }

