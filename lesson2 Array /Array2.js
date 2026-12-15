const marvel_heros= ["Thor","IronMan","SpiderMan"]
const dc_heros = ["SuperMan","flash","batman"]

// marvel_heros.push(dc_heros)

// console.log(marvel_heros);
// console.log(marvel_heros[3][1]);

// marvel_heros.concat(dc_heros)
// console.log(marvel_heros);

// const allHeros = marvel_heros.concat(dc_heros)
// console.log(allHeros)

const all_new_heros =[...marvel_heros, ...dc_heros]
// console.log(all_new_heros);


const another_arry =[1,2,3,[4,5,6],7,[6,7,[4,5]]]
const real_number= another_arry.flat(Infinity)
console.log(real_number);


console.log(Array.isArray("Aditya"))
console.log(Array.from("Aditya"))
console.log(Array.from({name: "Aditya"})) // intersting for interview


let score1 = 100
let score2 = 200
let score3 = 500

console.log(Array.of(score1,score2,score3));