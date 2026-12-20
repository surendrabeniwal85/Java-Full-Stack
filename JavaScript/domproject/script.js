//Students Data
let students = [
    {
        id:1,
        name:"Surendra",
        email:"sb@gmail.com",
        marks:85
    },
    {
        id:2,
        name:"Ayush",
        email:"ayush@gmail.com",
        marks:45
    },
    {
        id:3,
        name:"Pulkit",
        email:"pulkit@gmail.com",
        marks:92
    }
]

//Update DOM
const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const marksInput = document.getElementById("marks");
const studentInput = document.getElementById("studentId");
const table = document.getElementById("studentTable");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const searchInput = document.getElementById("search");

const totalStudents = document.getElementById("totalStudents");
const averageMarks = document.getElementById("averageMarks");
const passedStudents = document.getElementById("passeDStudents");
const filterBtn = document.getElementById("filterBtn");
const showAllBtn = document.getElementById("showAllBtn");


//Render Student records
function displayStudents(data = students)
{
    table.replaceChildren();

    data.forEach(function(student)
    {
        let row = document.createElement("tr");
        let status = student.marks >= 40
            ? "Pass" : "Fail";

        let values = [
            student.id,
            student.name,
            student.email,
            student.marks,
            status
        ];

        values.forEach(function(value, index)
        {
            let cell = document.createElement("td");
            cell.textContent = value;

            if(index === 4)
            {
                cell.className = status === "Pass"
                    ? "pass" : "fail";
            }

            row.appendChild(cell);
        });

        //Edit and Delete buttons
        let actionCell = document.createElement("td");

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "editBtn";
        editBtn.type = "button";

        editBtn.addEventListener("click", function()
        {
            editStudent(student.id);
        });

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "deleteBtn";
        deleteBtn.type = "button";

        deleteBtn.addEventListener("click", function()
        {
            deleteStudent(student.id);
        });

        actionCell.appendChild(editBtn);
        actionCell.appendChild(deleteBtn);
        row.appendChild(actionCell);

        table.appendChild(row);
    });
}

//Update Stats
function updateStats()
{
    let total = students.length;

    let passed = students.filter(function(student)
    {
        return student.marks >= 40;
    }).length;

    let sum = students.reduce(function(total, student)
    {
        return total + student.marks;
    }, 0);

    let average = total > 0 ? sum / total : 0;

    totalStudents.textContent = total;
    averageMarks.textContent = average.toFixed(2);
    passedStudents.textContent = passed;
}

//Add and Update Student
form.addEventListener("submit", function(event)
{
    event.preventDefault();

    let name = nameInput.value.trim();
    let email = emailInput.value.trim();
    let marks = Number(marksInput.value);

    if(name === "" || email === "" || marksInput.value === "")
    {
        message.textContent = "Please fill all fields.";
        return;
    }

    if(marks < 0 || marks > 100)
    {
        message.textContent = "Marks must be between 0 and 100.";
        return;
    }

    let id = studentInput.value;

    //Check duplicate email
    let duplicate = students.some(function(student)
    {
        return student.email.toLowerCase() === email.toLowerCase()
            && student.id !== Number(id);
    });

    if(duplicate)
    {
        message.textContent = "This email already exists.";
        return;
    }

    if(id !== "")
    {
        let student = students.find(function(student)
        {
            return student.id === Number(id);
        });

        student.name = name;
        student.email = email;
        student.marks = marks;

        message.textContent = "Student updated successfully.";
    }
    else
    {
        let newStudent = {
            id: students.length > 0
                ? Math.max(...students.map(function(student)
                    {
                        return student.id;
                    })) + 1
                : 1,
            name: name,
            email: email,
            marks: marks
        };

        students.push(newStudent);
        message.textContent = "Student added successfully.";
    }

    form.reset();
    studentInput.value = "";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;

    displayStudents();
    updateStats();
});

//Edit Student
function editStudent(id)
{
    let student = students.find(function(student)
    {
        return student.id === id;
    });

    if(student)
    {
        studentInput.value = student.id;
        nameInput.value = student.name;
        emailInput.value = student.email;
        marksInput.value = student.marks;

        submitBtn.textContent = "Update Student";
        cancelBtn.hidden = false;
        message.textContent = "Edit student details below.";
        nameInput.focus();
    }
}

//Delete Student
function deleteStudent(id)
{
    let confirmDelete = confirm("Do you want to delete this student?");

    if(confirmDelete)
    {
        students = students.filter(function(student)
        {
            return student.id !== id;
        });

        displayStudents();
        updateStats();
        message.textContent = "Student deleted successfully.";
    }
}

//Cancel Edit
cancelBtn.addEventListener("click", function()
{
    form.reset();
    studentInput.value = "";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
    message.textContent = "Edit cancelled.";
});

//Search Student
searchInput.addEventListener("input", function()
{
    let searchValue = searchInput.value.toLowerCase();

    let result = students.filter(function(student)
    {
        return student.name.toLowerCase().includes(searchValue);
    });

    displayStudents(result);
});

//Show Passed Students
filterBtn.addEventListener("click", function()
{
    let result = students.filter(function(student)
    {
        return student.marks >= 40;
    });

    displayStudents(result);
});

//Show All Students
showAllBtn.addEventListener("click", function()
{
    searchInput.value = "";
    displayStudents();
});

//Initial Display
displayStudents();
updateStats();
