function sayHello()
{
    return "Hello World";
}
let greeting = sayHello();
document.getElementById("Hello").innerHTML = greeting;

//Function with Parameter
function add(a,b)
{
    return a + b;
}
let sum1 = add(4,5);
let sum2 = add(30,50);
document.getElementById("add").innerHTML = sum1 + "<br>" + sum2;
console.log(typeof(add));

//Function call many times
function sayHello()
{
    return "Hello World";
}
let a = sayHello();
let b = sayHello();
let c = sayHello();
document.getElementById("manycall").innerHTML = a +  "<br>" + b + "<br>" + c;

//Function Expression
const multiply = function(a,b)
{
    return a * b;
}
let z = multiply(34,45);
document.getElementById("fesxp").innerHTML = z;

//
const multiply1 = (a,b) => a*b;
let result = multiply1(4,5);
document.getElementById("arrow").innerHTML = "The Production Value is: " + result;

//Timeout fn
setTimeout(function()
{
    mydisplayer("Hello");
}, 3000);
function mydisplayer(text)
{
    let demo = document.getElementById("timeout");
    demo.innerHTML += text + "<br>";
}