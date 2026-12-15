const name ="aditya"
const repoCount=10

// console.log(name+" has "+repoCount+" repo")

// console.log('Hell0 my name is $(name) and my repo count is ${repoCount}');

// const gameName = new String("aditya jaysawal")
const gameName = new String("aditya-jaysawal")
// console.log(gameName[0]);
// console.log(gameName.__proto__);



// console.log(gameName.length);
// console.log(gameName.toUpperCase());
// console.log(gameName.charAt(4));
// console.log(gameName.indexOf("jaysawal"));


const newString = gameName.substring(0,4)
console.log(newString); 

// const anotherString= gameName.slice(0,8)
// console.log(anotherString);


const anotherString= gameName.slice(-8,10)
console.log(anotherString);


const newStringOne ="    aditya    "
console.log(newStringOne);
console.log(newStringOne.trim());


const url = "https://aditya-jaysawal.com/aditya%20jaysawal"

console.log(url.replace('%20','-'));

console.log(url.includes("ironman"));

console.log(gameName.split("-"));