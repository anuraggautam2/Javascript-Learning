// // Dates

// let myDate = new Date()
// console.log(myDate.toString())  //sun dec 27 2026 time gmt india
// console.log(myDate.toLocaleDateString()) // date 27/12/2026
// console.log(myDate.toISOString()) // date 2026-12-27
// console.log(typeof myDate) //object
// console.log(myDate.toJSON()) // its gives output in date with space and 
// console.log(myDate.toTimeString()) // gives only time
// console.log(myDate.toLocaleString()) // gives date time and am pm
// console.log(myDate.getTimezoneOffset())

 let myCreatedDate = new Date("2023-02-14")
console.log(myCreatedDate.toLocaleString())

let myTimeStamp = Date.now()
// console.log(myTimeStamp)
// console.log(myCreatedDate.getTime())
// console.log(Math.floor(Date.now()/1000));
'${newDate.getDay}' 