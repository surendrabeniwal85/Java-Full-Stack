//getElementByid
let element = document.getElementById("heading");
console.log(element);
console.log(element.textContent);

//getElemetByClassname

let element1 = document.getElementsByClassName("message");
console.log(element1.length);

element1[0].style.color = "red";
element1[1].style.color = "blue";
element1[2].style.color = "green";

//getElementbyByTagName()

let paragraph = document.getElementsByTagName("p");
console.log(paragraph.length);

paragraph[3].style.color = "red";
paragraph[4].style.color = "blue";
paragraph[5].style.color = "green";

//QuerySelector
let heading = document.querySelector("#heading");
let message = document.querySelector(".message");

console.log(heading.textContent);
console.log(message.textContent);

//QuerySelectorAll
let elements = document.querySelectorAll(".message1");

elements.forEach(function(elements)
{
    elements.style.color = "blue";
})

//innerHTML
document.getElementById("demo").innerHTML = 
    "<h3>Welocome to Java Script.</h3>"

//Buttons Implement for changing style
function changeStyle()
{
    let heading = document.getElementById("heading");
    heading.style.color = "white";
    heading.style.backgroundColor = "blue";
    heading.style.fontSize = "35px";
    heading.style.padding = "20px";
}

//Traverse Example
let student = document.getElementById("second");

console.log("Parent: ");
console.log(student.parentElement);

console.log("Next Sibling: ");
console.log(student.nextElementSibling);

console.log("Previous Sibling: ");
console.log(student.previousSibling);

console.log("First Child: ");
console.log(student.parentElement.firstElementChild);
