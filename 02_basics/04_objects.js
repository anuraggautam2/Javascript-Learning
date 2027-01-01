//const tinderuser = new Object()
const tinderUser = {}
//console.log(tinderUser)
 
tinderUser.id = "123abc"
tinderUser.name = "Sahil"
tinderUser.IsloggedIn = true

// console.log(tinderUser)

const regularUser = {
    email: "Anurag@google.com",
fullname:{
    userfullname:{
        Firstname: "Anurag",
        LastName: "Gautam"

    }
}
}
//console.log(regularUser.fullname.userfullname.Firstname)
const obj1 = {1: "a",2:"b"}
const obj2 = {3: "d",4:"c"}
//const obj3 = {obj1,obj2}
const obj3 = Object.assign({},obj1,obj2);
const obj4 = {...obj1,...obj2}
console.log(obj3);
console.log(obj4)