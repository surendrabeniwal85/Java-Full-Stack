//Create a set
const letters = new Set(["a", "b", "c"]);
document.getElementById("demo1").innerHTML = "The set has " + letters.size + "values."

//Explicit Method
const letter1 = new Set();

letter1.add("a");
letter1.add("b");
letter1.add("c");

document.getElementById("demo2").innerHTML = "The set has " + letter1.size + "values."

//Show as list
const letter2 = new Set(["a", "b", "c"]);

let text = "";
for(const x of letter2)
{
    text+= x+ "<br>";
}
document.getElementById("demo3").innerHTML = text;

//Weakset
let mySet = new WeakSet();

let myObj = {fname:"Surendra",lname:"Beniwal"};
mySet.add(myObj);
let reply = mySet.has(myObj);
document.getElementById("demo4").innerHTML = "Do i have objects?: "+ reply;

//Creating Map by Set method
const fruits = new Map();

fruits.set("Apple", 500);
fruits.set("Banana", 300);
fruits.set("Oranges", 200);

let num = fruits.get("Apple");
document.getElementById("demo5").innerHTML = "There are " + num + " apples.";

//Map method using array
const fruits1 = new Map(
    [
    ["Apple", 500],
    ["Banana", 300],
    ["Oranges", 200]
    ]
);

let num1 = fruits1.get("Apple");
document.getElementById("demo6").innerHTML = "There are " + num1 + " apples.";


