//Primitive Type
let fname = "Surendra";  //String
let lname = "Beniwal";   //String
let age = 22;            //Number
let isActive = true;     //Boolean
let result;              //Undefined
let data = null;         //Null
let big = 123456789n;    //BigInt
let id = Symbol("id");   //Symbol


//Non Primitive
let student = {
    name: "Ajay",
    age: 23,
    college: "JECRC"
}
console.log(student);
// console.log(student.name);
console.log(student["name"]);
student["age"] = student["age"] + 1;
console.log(student["age"]);

let marks = [80, 90, 95, 97, 100];
console.log(marks);
console.log(marks[0]);

//Type Check
console.log(typeof "Surendra");
console.log(typeof 22);
console.log(typeof true);
console.log(typeof {});
console.log(typeof []);
console.log(typeof undefined);
console.log(typeof null);
console.log(typeof 123456789n);
console.log(typeof Symbol("id"));

//Case 1

const student1 = {
    fname: "Rahul",
    lname: "Guha",
    age: 26
};

student1.fname = "Ayush";
student1.lname = "Singh";

console.log(student1.fname + " " + student1.lname);

// const student2 = {
//     fname: "Rahul",
//     lname: "Guha",
//     age: 26
// };

// student2 = {
//     fname: "Ayush",
//     lname: "Singh"
//     age: 26
// };
