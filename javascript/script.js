console.log("External js");

// DATATYPES : 1) PRIMITIVE 2) NON-PRMITIVE

/*
 PRIMITIVE -> 7 TYPES

 1) number
 2) string
 3) boolean
 4) undefined
 5) null
 6) bigInt
 7) symbol


 NON-PRIMITIVE -> 3 TYPES

 1) Arrays
 2) Object
 3) Functions
 */

// var a1 = 10;
// console.log(a1);
// console.log(typeof a1);

// var a2 = "Hello";
// console.log(a2);
// console.log(typeof a2);

// var a3 = true;
// console.log(a3);
// console.log(typeof a3);

// var a4
// console.log(a4);
// console.log(typeof a4);

// var a5 = null
// console.log(a5);
// console.log(typeof a5);

// // -2^53 - 1  to 2^53 - 1
// var a6 = 9999999999999999999999999999999n
// console.log(a6);
// console.log(typeof a6);

// var a7 = Symbol("hello")
// var a8 = Symbol("hello")
// console.log(a7);
// console.log(a8);

// console.log(a7 === a8);
// console.log(typeof a7);

// // NON-PRIMITIVES
// var arr1 = [10,20,30]
// console.log(arr1);
// console.log(typeof arr1);

// var obj1 = {fname : "John Doe"}
// console.log(obj1);
// console.log(typeof obj1);

// function greet(){
//     console.log("I am function")
// }
// greet()
// console.log(typeof greet);

// 3 WAYS TO CREATE VARIABLES

// 1) var
var a;
console.log(a); // ud
a = 10;
console.log(a); // 10

var b = 20;
console.log(b);

var b = 30;
console.log(b);

// 2) let

let c = 100;
console.log(c);

// let c // cannot redeclare

c = 200;
console.log(c);

// 3) const
const d = 600;
console.log(d);
