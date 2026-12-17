//JavaScript Operators
let x = 5;
let y = 6;
let z = x*y;
document.getElementById("multiply").innerHTML = z;

//String Concatenation
let text = "Hello, Surendra";
text += " how are you?";
document.getElementById("text").innerHTML = text;

//String 2
{
    let x = 5 + 5;
    let y = "5" + 5;
    let z = "Hello" + 5;
    document.getElementById("st1").innerHTML = x;
    document.getElementById("st2").innerHTML = y;
    document.getElementById("st3").innerHTML = z;
}

//Comparison Operator
let text1 = "A";
let text2 = "B";

let result = text1 < text2;
document.getElementById("result").innerHTML = result;

//Voter Age : Comparison Statement
function myFunction()
{
    let votable;
    let input = document.getElementById("age").value;
    let age = Number(input);
    if(input.trim() === "" || isNaN(age))
    {
        votable = "Input is not a number";
        document.getElementById("result1").innerHTML = votable;
        return;
    }
    else{
        votable = (age<18)?"Too Young":"Old Enough";
    }
    document.getElementById("result1").innerHTML = votable + " to Vote";
}

//Conditional Statement
//Check Marks Grade
function marksGrade()
{
    let grade = "";
    let input = document.getElementById("marks").value;
    let marks = Number(input);
    if(input.trim() === "" || isNaN(marks) || marks < 0 || marks > 100)
    {
        grade = "Invalid Marks Entered";
    }
    else if(marks>=90)
    {
        grade = "Grade A";
    }
    else if(marks>=70)
    {
        grade = "Grade B";
    }
    else if(marks>=60)
    {
        grade = "Grade C";
    }
    else if(marks>=40)
    {
        grade = "Grade D";
    }
    else 
    {
        grade = "Failed";
    }
    document.getElementById("result2").innerHTML = grade;
}

//Array init.
const cars = [
    "AUDI",
    "BMW",
    "Mercedis"
];
document.getElementById("demo").innerHTML = cars[0] + "<br>" + cars[1];

//Explicitly
{
    const cars = [];
    cars[0] = "Audi";
    cars[1] = "Porshe";
    cars[2] = "Mustang";
    document.getElementById("demo1").innerHTML = cars[0] + "<br>" + cars[1] + "<br>" + cars[2];
}

//For loop
const gadi = ["Audi", "BMW", "Mercedes", "Porshe", "Mustang"];
let len = gadi.length;

let i = 2; 
let naam = "";
for(i=0;i<len; i++)
{
    naam += gadi[i] + "<br>";
}
document.getElementById("demo2").innerHTML = naam;

//While Loop
const gadi1 = ["Audi", "BMW", "Mercedes", "Porshe", "Mustang"];
gadi1.length = 2;
document.getElementById("demo3").innerHTML = gadi1;

//usecase 2
const fruits = ["Orange", "Banana", "Apple", "Mango", "Kiwi"];
fruits.sort();
document.getElementById("sort1").innerHTML = fruits;
fruits.reverse();
document.getElementById("sort2").innerHTML = fruits;

//Break Statement
//Week Day
let day;
switch(new Date().getDay())
{
    case 0:
        day = "Sunday";
        break;
    case 1:
        day = "Monday";
        break;
    case 2:
            day = "Tuesday";
            break;
    case 3:
            day = "Wednesday";
            break;
    case 4:
            day = "Thursday";
            break;
    case 5:
            day = "Friday";
            break;
    case 6:
            day = "Saturday";
            break;
}
document.getElementById("weekday").innerHTML = "Today is " + day;

//Continue Example 
let myWord = "";
for(let i=1; i<10; i++)
{
    if(i==3)
    {
        continue;
    }
    myWord += "The number is: " + i + "<br>";
}
document.getElementById("myWord").innerHTML = myWord;

//To String Method
let p = 123;
let text3 = p.toString(2);
document.getElementById("ts").innerHTML = text3;

//Largest Possible No in Js
let q = Number.MAX_VALUE;
document.getElementById("ts1").innerHTML = q;

//Bitwise Operator
// and || or || NOT
let x1 = 5 & 7;
document.getElementById("ts2").innerHTML = x1;