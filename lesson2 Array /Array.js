// Array: Ek array ek hi variable mein multiple values ko ordered (index-based) format mein store karta hai.
// Array mein index 0 se shuru hota hai.
const myArr = [0, 1, 2, 3, 4, 5];

// String array: Saare elements strings hain.
const myHeros = ["Ironman", "captainAmerica"];

// Array constructor: new Array() ki help se array banaya jaata hai.
const myArr2 = new Array(1, 2, 3, 4);

// Array method: Array ke saath built-in operations execute karne ke functions.

// push(): Array ke end mein naya element add karta hai.
// myArr.push(6);

// pop(): Array ke end se last element remove aur return karta hai.
// myArr.pop();

// unshift(): Array ke starting mein naya element add karta hai.
// myArr.unshift(9);

// shift(): Array ke starting se first element remove aur return karta hai.
// myArr.shift();

// includes(): Check karta hai ki element array mein present hai ya nahi. Result boolean hota hai.
// console.log(myArr.includes(9));

// indexOf(): Element ki first position return karta hai. Element nahi mila toh -1 return karta hai.
// console.log(myArr.indexOf(19));
// console.log(myArr.indexOf(3));

// join(): Array ke elements ko string mein combine karta hai; comma default separator hai.
// const newArr = myArr.join();
// console.log(typeof newArr);

// slice(start, end): Array ko modify kiye bina start se end se pehle tak ke elements ki copy return karta hai.
console.log("A", myArr);

const myn1 = myArr.slice(1, 3);

console.log(myn1);
console.log("B", myArr);

// splice(start, deleteCount): Array ke specified position se elements remove karta hai aur original array ko modify karta hai.
const myn2 = myArr.splice(1, 3);

console.log(myn2);
console.log("C", myArr);