const mcu_heros = ["THor ", "Iron man ","Spider man"]
const dc_heros = ["Batman", "SuperMan", "Flash"]
//mcu_heros.push(dc_heros)
// console.log(mcu_heros)
// console.log(mcu_heros[3])
// const all_hero = mcu_heros.concat(dc_heros)
//console.log(mcu_heros);
//console.log(all_hero)

const all_hero1 = [...mcu_heros, ...dc_heros]
//console.log(all_hero1)
const newarr = [ 1,2,[3,4,5,6,7,],8,[8,9]];
const real_newarr = newarr.flat(Infinity);
console.log(real_newarr);

console.log(Array.isArray("Sahil"))
console.log(Array.from("Sahil"))
console.log(Array.from({name:"sahil"}))

let score1 = 100
let socre2= 200
let score3 = 300
let score4 = 400
console.log(Array.of(score1,score3,socre2,score4))