// primitive data types are immutable and they are copied by value
// 7 types of primitive data types in javascript
// String, Number,boolean, null, undefined, Symbol, BigInt
const score= 100
const scoreValue= score
console.log(score)
let bigNumber = 1455145453455243646534253463n
console.log(bigNumber)



// Refrence data type(Non- Primitive)
// Array, Object ,Function
const heros = ["Thor, Ironman", "Spiderman"]
let myObj= {
    name:"Sahil",
    age: 21

}
const myFunction = function(){
    console.log("Hello, World!")
}



console.log(typeof null)
// object
console.log(typeof myFunction)





// +++++++++++++++++++++++++++++++++++++++++++++++++

// stack (Primitives) , heap (Non-Primitives)
 