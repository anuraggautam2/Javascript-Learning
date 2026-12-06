 let accountEmail = "hcsc@domain.com"
 let accountPassword = "123456"
 let accountPhone = 1234567890
let accountCity = "Delhi"
let accountState;

console.log([ accountEmail, accountPassword, accountPhone, accountCity, accountState])    



/* 
use always let for variable declaration because it is block scope and can be reassigned but cannot be redeclared in the same scope.
use const for variable declaration because it is block scope and cannot be reassigned and cannot be redeclared in the same scope.
dont use var for variable declaration because it is global scope and can be reassigned and can be redeclared in the same scope which is not good for security purpose.
*/