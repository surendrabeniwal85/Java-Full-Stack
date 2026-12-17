// Primitive Type
let fname = "Aliza";   //String
let lname = "Imran";   //String
let age = 20;          //Number
let isActive = true;   //Boolean
let result;            //Undefined
let data = null;       //Null
let big = 1924784n;    //BigInt
let id = Symbol("id"); //Symbol

// Non Primitive Type
let student = {
    name: "Liza",
    age: 20,
    college: "JECRC"
};
console.log(student);
//console.log(student.name);
console.log(student["name"]);
student["age"] = student["age"] + 1;
console.log(student["age"]);

let marks = [29, 40, 89, 100, 79];
console.log(marks);
console.log(marks[0]);

//Type Check
console.log(typeof "Aliza");
console.log(typeof 20);
console.log(typeof true);
console.log(typeof result);
console.log(typeof undefined);
console.log(typeof null);
console.log(typeof 1924784n);
console.log(typeof id);
console.log(typeof {});
console.log(typeof []);
console.log(typeof marks);

// Case 1
const student1 = {
    fname: "Aliza",
    lname: "Imran",
    age: 23
};

//It cannot prevent object reassigning
student1.fname = "DS";
student1.lname = "Namw";

console.log(student1.fname + " " + student1.lname);

// const student2 = {
//     fname: "Aliza",
//     lname: "Imran",
//     age: 23
// };
// Can't modify using an object -
// student2 = {
//     fname: "lao"
// } 

// console.log(student2.fname + " " + student2.lname);