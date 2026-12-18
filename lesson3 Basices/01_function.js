function sayMyName() {
    // console.log("A");
    // console.log("D");
    // console.log("I");
    // console.log("T");
    // console.log("Y");
    // console.log("A");
}

// sayMyName();

// function addTwoNumber(number1,number2){
//     console.log(number1 + number2);
// }

function addTwoNumber(number1,number2){
    // let result = number1 + number2
    
    // // console.log("Aditya");
    // return result


    return number1 + number2
}

// addTwoNumber(3, 4) // O/P = 7
// addTwoNumber(3, "4") // O/P = 34

// addTwoNumber(3,null); // O/P = 3

const result = addTwoNumber (3,5)

// console.log("Result",result);


function loginUser(username =  "Suk"){
    if(username === undefined){
        // console.log("please enter a username");
        return

    }
    return `${username} just logged in`

}
// console.log(loginUser("Aditya"));
// console.log(loginUser());


function calculatename(val1,val2,...num1){
return num1
}

// console.log(calculatename(200,400,500,2000));

const user ={
    username: "Aditya",
    price: "9999"
}

function handleobject(anyobject){
    console.log(`username is ${anyobject.username} and price is ${anyobject.price}`);
    
}
// handleobject(user);

const myNewArray = [200,400,600]

function handeleobj(getarry){
      return getarry[1]
}

// console.log(handeleobj(myNewArray));
console.log(handeleobj([200,400,600]));