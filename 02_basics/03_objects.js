// sigleton
//Object.JsUser



// object litrals 

const mysym = Symbol("Key1")




const JsUser= {
    name: "Sahil",
    "Fullname":"Anurag Gautam",
    [mysym]: "mykey1",
    age : 20,
    Email: "anurag@google.com",
    City: "Ghaziabad",
    isLoggedIn: false,
    lastLoginDays : ["monday","Saturday"]
}
console.log(JsUser.Email)
console.log(JsUser["Email"])
console.log(JsUser["Fullname"])
console.log( JsUser[mysym])

JsUser.Email= "anurag@samsung.com"
//Object.freeze(JsUser)
JsUser.Email= "AnurG@microsoft.com"
console.log(JsUser) nn 
JsUser.greeting= function() {
    console.log("Hello jsuser")

}
JsUser.greeting2 = function(){
    console.log(`hello js user ${this.name}`);
}
console.log(JsUser.greeting())
console.log(JsUser.greeting2())
console.log(`hello my name is ${this.isLoggedIn}, and my age is ${this.age},my working Email is ${this.Email}, I live in ${this.City} , and i worked on ${this.lastLoginDays} and`)
  