// Student records
let students = [];

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const message = document.getElementById("message");
const search = document.querySelector("#search");
const branchFilter = document.getElementById("branchFilter");
const resultFilter = document.getElementById("resultFilter");
const saveButton = document.getElementById("saveButton");

const subjectIds = [
    "subject1",
    "subject2",
    "subject3",
    "subject4",
    "subject5"
];

// Get input value
const getValue = (id) => document.getElementById(id).value.trim();

// Calculate total marks
function calculateTotal(marks) {
    let total = 0;

    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
    }

    return total;
}

// Calculate percentage
function calculatePercentage(marks) {
    return calculateTotal(marks) / 5;
}

// Calculate grade
function getGrade(percentage) {
    if (percentage >= 90) {
        return "A+";
    } else if (percentage >= 80) {
        return "A";
    } else if (percentage >= 70) {
        return "B";
    } else if (percentage >= 60) {
        return "C";
    } else if (percentage >= 40) {
        return "D";
    } else {
        return "F";
    }
}

// Check pass or fail
function getResult(marks) {
    const percentage = calculatePercentage(marks);

    // Student must score at least 33 in every subject
    // and 40% overall to pass.
    if (percentage >= 40 && marks.every(mark => mark >= 33)) {
        return "Pass";
    }

    return "Fail";
}

// Show error message
function showError(id, text) {
    document.getElementById(id).textContent = text;
}

// Clear all errors
function clearErrors() {
    document.querySelectorAll(".error").forEach(function(error) {
        error.textContent = "";
    });
}

// Get marks from all five subjects
function getMarks() {
    return subjectIds.map(id => Number(getValue(id)));
}

// Validate form
function validateForm() {
    clearErrors();

    let valid = true;

    const name = getValue("studentName");
    const enrollment = getValue("enrollment");
    const email = getValue("email");
    const branch = getValue("branch");
    const semester = getValue("semester");

    const editIndex = getValue("editIndex");

    if (name === "") {
        showError("nameError", "Please enter student name.");
        valid = false;
    }

    if (enrollment === "") {
        showError("enrollmentError", "Please enter enrollment number.");
        valid = false;
    } else {
        const duplicate = students.some(function(student, index) {
            return student.enrollment.toLowerCase() === enrollment.toLowerCase()
                && index !== Number(editIndex);
        });

        if (duplicate) {
            showError("enrollmentError", "Enrollment number already exists.");
            valid = false;
        }
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        showError("emailError", "Please enter email address.");
        valid = false;
    } else if (!emailPattern.test(email)) {
        showError("emailError", "Please enter a valid email.");
        valid = false;
    }

    if (branch === "") {
        showError("branchError", "Please select a branch.");
        valid = false;
    }

    if (semester === "") {
        showError("semesterError", "Please select a semester.");
        valid = false;
    }

    // All five subject marks are required
    let marks = [];

    for (let id of subjectIds) {
        const value = getValue(id);
        const mark = Number(value);

        if (value === "" || mark < 0 || mark > 100 || !Number.isFinite(mark)) {
            showError("marksError", "Enter marks from 0 to 100 in all subjects.");
            valid = false;
            break;
        }

        marks.push(mark);
    }

    return valid;
}

// Update performance preview while typing
function updatePreview() {
    const values = subjectIds.map(id => getValue(id));

    const allEntered = values.every(value => value !== "");

    const marks = values.map(value => Number(value));

    const validMarks = allEntered && marks.every(function(mark) {
        return Number.isFinite(mark) && mark >= 0 && mark <= 100;
    });

    if (!validMarks) {
        document.getElementById("previewTotal").textContent = "0 / 500";
        document.getElementById("previewPercentage").textContent = "0%";
        document.getElementById("previewGrade").textContent = "-";
        document.getElementById("previewResult").textContent = "-";
        return;
    }

    const total = calculateTotal(marks);
    const percentage = calculatePercentage(marks);
    const grade = getGrade(percentage);
    const result = getResult(marks);

    document.getElementById("previewTotal").textContent = total + " / 500";
    document.getElementById("previewPercentage").textContent =
        percentage.toFixed(2) + "%";
    document.getElementById("previewGrade").textContent = grade;
    document.getElementById("previewResult").textContent = result;
}

// Clear form
function clearForm() {
    form.reset();

    document.getElementById("editIndex").value = "";
    document.getElementById("formTitle").textContent = "Register Student";
    saveButton.textContent = "Add Student";

    clearErrors();
    updatePreview();
}

// Prevent HTML entered by a user from being treated as markup
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        const chars = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return chars[char];
    });
}

// Display records
function renderStudents() {
    const searchText = search.value.toLowerCase();
    const selectedBranch = branchFilter.value;
    const selectedResult = resultFilter.value;

    // Search and filter records
    const filteredStudents = students.filter(function(student) {
        const matchesSearch =
            student.name.toLowerCase().includes(searchText) ||
            student.enrollment.toLowerCase().includes(searchText);

        const matchesBranch =
            selectedBranch === "" || student.branch === selectedBranch;

        const matchesResult =
            selectedResult === "" || getResult(student.marks) === selectedResult;

        return matchesSearch && matchesBranch && matchesResult;
    });

    // Create table rows
    table.innerHTML = filteredStudents.map(function(student) {
        const index = students.indexOf(student);
        const total = calculateTotal(student.marks);
        const percentage = calculatePercentage(student.marks);
        const grade = getGrade(percentage);
        const result = getResult(student.marks);

        const highMarks = percentage > 90 ? "high-marks" : "";
        const resultClass = result === "Pass" ? "pass" : "fail";

        return `
            <tr class="${highMarks}" data-index="${index}">
                <td>${escapeHTML(student.name)}</td>
                <td>${escapeHTML(student.enrollment)}</td>
                <td>${escapeHTML(student.email)}</td>
                <td>${escapeHTML(student.branch)}</td>
                <td>${student.semester}</td>
                <td>${student.marks.join(", ")}</td>
                <td>${total} / 500</td>
                <td>${percentage.toFixed(2)}%</td>
                <td>${grade}</td>
                <td class="${resultClass}">${result}</td>
                <td>
                    <button type="button" class="action-button edit-button">
                        Edit
                    </button>
                    <button type="button" class="action-button delete-button">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    }).join("");

    // Update dashboard statistics
    document.getElementById("studentCount").textContent = students.length;

    let totalPercentage = 0;
    let passed = 0;
    let failed = 0;

    // While loop for calculating student statistics
    let i = 0;

    while (i < students.length) {
        totalPercentage += calculatePercentage(students[i].marks);

        if (getResult(students[i].marks) === "Pass") {
            passed++;
        } else {
            failed++;
        }

        i++;
    }

    const average = students.length
        ? (totalPercentage / students.length).toFixed(2)
        : "0";

    document.getElementById("averagePercentage").textContent = average + "%";
    document.getElementById("passedCount").textContent = passed;
    document.getElementById("failedCount").textContent = failed;

    // Show a message when no records match
    if (filteredStudents.length === 0) {
        message.textContent = students.length === 0
            ? "No student records yet. Add your first student."
            : "No records found. Try changing your search or filters.";
    } else {
        message.textContent = filteredStudents.length + " student record(s) found.";
    }

    // Highlight students with more than 90% overall
    const highlightedRows = document.getElementsByClassName("high-marks");

    for (let row of highlightedRows) {
        row.style.fontWeight = "bold";
    }
}

// Add or update student
form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!validateForm()) {
        message.textContent = "Please correct the errors before saving.";
        return;
    }

    const student = {
        name: getValue("studentName"),
        enrollment: getValue("enrollment"),
        email: getValue("email"),
        branch: getValue("branch"),
        semester: Number(getValue("semester")),
        marks: getMarks()
    };

    const editIndex = getValue("editIndex");

    if (editIndex === "") {
        students.push(student);
        message.textContent = "Student registered successfully.";
    } else {
        students[Number(editIndex)] = student;
        message.textContent = "Student details updated successfully.";
    }

    clearForm();
    renderStudents();
});

// Edit and delete using event delegation
table.addEventListener("click", function(event) {
    const button = event.target;
    const row = button.closest("tr");

    if (!row) {
        return;
    }

    const index = Number(row.dataset.index);
    const student = students[index];

    if (!student) {
        return;
    }

    if (button.classList.contains("edit-button")) {
        document.getElementById("studentName").value = student.name;
        document.getElementById("enrollment").value = student.enrollment;
        document.getElementById("email").value = student.email;
        document.getElementById("branch").value = student.branch;
        document.getElementById("semester").value = student.semester;

        // Fill all five subject marks
        for (let i = 0; i < subjectIds.length; i++) {
            document.getElementById(subjectIds[i]).value = student.marks[i];
        }

        document.getElementById("editIndex").value = index;
        document.getElementById("formTitle").textContent = "Update Student";
        saveButton.textContent = "Update Student";

        // DOM traversal using parentElement and children
        row.parentElement.children[index].style.outline = "2px solid #2457a7";

        updatePreview();
        clearErrors();

        message.textContent = "Edit the details and click Update Student.";

        form.scrollIntoView({ behavior: "smooth" });
    }

    if (button.classList.contains("delete-button")) {
        if (confirm("Are you sure you want to delete " + student.name + "?")) {
            students.splice(index, 1);

            clearForm();
            renderStudents();

            message.textContent = "Student record deleted successfully.";
        }
    }
});

// Search while typing
search.addEventListener("input", renderStudents);

// Filter by branch and result
branchFilter.addEventListener("change", renderStudents);
resultFilter.addEventListener("change", renderStudents);

// Update preview when any subject mark changes
subjectIds.forEach(function(id) {
    document.getElementById(id).addEventListener("input", updatePreview);
});

// Clear a name error while typing
document.getElementById("studentName").addEventListener("input", function() {
    if (this.value.trim() !== "") {
        showError("nameError", "");
    }
});

// Cancel editing
document.getElementById("cancelButton").addEventListener("click", function() {
    clearForm();
    renderStudents();

    message.textContent = "Form cleared.";
});

// Reset search and filters
document.getElementById("resetFilters").addEventListener("click", function() {
    search.value = "";
    branchFilter.value = "";
    resultFilter.value = "";

    renderStudents();
});

// Small click event demonstrating event.target
document.querySelector(".container").addEventListener("click", function(event) {
    if (event.target.id === "studentCount") {
        event.target.style.color = "#2457a7";
    }
});

// Initial display
updatePreview();
renderStudents();