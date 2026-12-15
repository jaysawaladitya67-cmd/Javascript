// //Dates

// let myDate = new Date()
// // console.log(myDate)
// // console.log(myDate.toLocaleString())
// // console.log(myDate.toString())
// // console.log(myDate.getTime())
// // console.log(myDate.getFullYear())
// // console.log(myDate.getDay())
// // console.log(myDate.getMonth())

// let myCreatedDate = new Date(2023, 0, 5, 11, 30, 25)
// // console.log(myCreatedDate.toLocaleString())

// let myTimeStemp = new Date(0)
// // console.log(myTimeStemp.toLocaleString())

// let myTimeStemp2 = new Date(-100000000000)
// console.log(myTimeStemp2.toLocaleString())

// console.log(typeof myDate)

// let myCreatedDate = new Date("2026-12-15")
let myCreatedDate = new Date("01-12-2026")

// console.log(myCreatedDate.toLocaleString())

let myTimeStemp= Date.now()

// console.log(myTimeStemp);
// console.log(myCreatedDate.getTime());
// console.log(Date.now());

let newDate =new Date()
// console.log(newDate);
// console.log(newDate.getMonth());
// console.log(newDate.getDay());


newDate.toLocaleString('default',{
    weekday: "long"
})
console.log(newDate.toLocaleString('default',{
    weekday: "long"
}));