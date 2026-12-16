//Console Commands
console.log("Hello, HCL Coders");
console.log("Surendra");

//Student Details

// let studentName = "Raj";
// let age = 26;

// console.log(studentName);
// console.log(age);

//Single line comment
/*
Multi-line comment
*/

//Operations on Variables

var a = 10;
var b = 20;
var c = a + b;
console.log(c);
// document.write(c);
document.getElementById("result").innerHTML = c;

//Use of Null
x = null;
console.log(x);
y = undefined;
console.log(y);

//Alert
// alert("Welcome to JECRC")

//Combinational Use
if(true)
{
    var p = 10;
    let q = 20;
    const r = 30;
}
console.log(p);
// console.log(q);  //ReferenceError
// console.log(r);  //ReferenceError

//Use of Boolean
isFollowed = true;
console.log(isFollowed);

//Redeclaration example
var age = 22;
var age = 75;
var age  = 28;

console.log(age);

//Use of let
// let salary = 10000;
// let salary = 20000; 

let salary = 10000;
salary = 20000;
salary = 50000;
console.log(salary);

//Use of Const
const PI = 3.14;
console.log(PI);

//Undefined Expression
let u;
console.log(u);

// const val;
// console.log(val);

//Block code
{
    let a = 10;
    a = 20;
    console.log(a);
}
{
    let a = 25;
    console.log(a);
}