const studentForm = document.getElementById("studentForm");
const studentTableBody = document.getElementById("studentTableBody");
const searchInput = document.getElementById("searchInput");
const formMessage = document.getElementById("formMessage");
const markInputs = [1, 2, 3, 4, 5].map(number => document.getElementById(`mark${number}`));

const storageKey = "jecrcStudentRecords";
let students = JSON.parse(localStorage.getItem(storageKey) || "[]");

function calculateResult(marks) {
    const total = marks.reduce((sum, mark) => sum + mark, 0);
    const percentage = total / marks.length;
    const passed = marks.every(mark => mark >= 40);
    let grade = "F";

    if (passed && percentage >= 90) grade = "A+";
    else if (passed && percentage >= 80) grade = "A";
    else if (passed && percentage >= 70) grade = "B";
    else if (passed && percentage >= 60) grade = "C";
    else if (passed) grade = "D";

    return { total, percentage, grade, passed };
}

function saveStudents() {
    localStorage.setItem(storageKey, JSON.stringify(students));
}

function showMessage(message, isError = false) {
    formMessage.textContent = message;
    formMessage.classList.toggle("error", isError);
}

function updateSummary() {
    document.getElementById("totalStudents").textContent = students.length;

    if (students.length === 0) {
        document.getElementById("averagePercentage").textContent = "—";
        document.getElementById("passedStudents").textContent = "0";
        return;
    }

    const results = students.map(student => calculateResult(student.marks));
    const average = results.reduce((sum, result) => sum + result.percentage, 0) / results.length;
    const passedCount = results.filter(result => result.passed).length;

    document.getElementById("averagePercentage").textContent = `${average.toFixed(1)}%`;
    document.getElementById("passedStudents").textContent = passedCount;
}

function renderStudents() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const filteredStudents = students.filter(student => {
        const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
        return fullName.includes(searchTerm) || student.rollNumber.toLowerCase().includes(searchTerm);
    });

    if (filteredStudents.length === 0) {
        studentTableBody.innerHTML = `<tr><td colspan="8" class="empty-message">${students.length === 0 ? "No student records yet. Add a student using the form above." : "No matching students found."}</td></tr>`;
    } else {
        studentTableBody.innerHTML = filteredStudents.map(student => {
            const result = calculateResult(student.marks);
            return `
                <tr>
                    <td><div class="student-name">${student.firstName} ${student.lastName}</div><small>Age ${student.age}</small></td>
                    <td>${student.rollNumber}</td>
                    <td class="department-cell">${student.department}<br><small>Semester ${student.semester}</small></td>
                    <td>${result.total} / 500</td>
                    <td>${result.percentage.toFixed(1)}%</td>
                    <td><span class="grade-badge">${result.grade}</span></td>
                    <td><span class="status-badge ${result.passed ? "status-passed" : "status-failed"}">${result.passed ? "Passed" : "Failed"}</span></td>
                    <td><button class="delete-button" type="button" data-id="${student.id}">Delete</button></td>
                </tr>`;
        }).join("");
    }

    document.getElementById("tableSummary").textContent = `${students.length} student${students.length === 1 ? "" : "s"} saved`;
    updateSummary();
}

function updateResultPreview() {
    const values = markInputs.map(input => input.value.trim());
    const preview = document.getElementById("resultPreview");

    if (values.some(value => value === "")) {
        preview.textContent = "Enter all five marks to see a result preview.";
        return;
    }

    const marks = values.map(Number);
    if (marks.some(mark => mark < 0 || mark > 100 || !Number.isFinite(mark))) {
        preview.textContent = "Marks must be between 0 and 100.";
        return;
    }

    const result = calculateResult(marks);
    preview.textContent = `Total: ${result.total}/500 | Percentage: ${result.percentage.toFixed(1)}% | Grade: ${result.grade} | ${result.passed ? "Passed" : "Failed"}`;
}

studentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const rollNumber = document.getElementById("rollNumber").value.trim();
    const age = Number(document.getElementById("age").value);
    const department = document.getElementById("department").value;
    const semester = Number(document.getElementById("semester").value);
    const marks = markInputs.map(input => Number(input.value));

    if (age < 15 || age > 100 || !Number.isInteger(age)) {
        showMessage("Please enter an age between 15 and 100.", true);
        return;
    }

    if (markInputs.some(input => input.value.trim() === "") || marks.some(mark => mark < 0 || mark > 100)) {
        showMessage("Please enter marks from 0 to 100 for every subject.", true);
        return;
    }

    const rollExists = students.some(student => student.rollNumber.toLowerCase() === rollNumber.toLowerCase());
    if (rollExists) {
        showMessage("This roll number is already in the records.", true);
        return;
    }

    const student = {
        id: Date.now().toString(),
        firstName,
        lastName,
        rollNumber,
        age,
        department,
        semester,
        marks
    };

    students.push(student);
    saveStudents();
    renderStudents();
    studentForm.reset();
    updateResultPreview();
    showMessage(`${firstName} ${lastName} has been added.`);
});

studentTableBody.addEventListener("click", function (event) {
    const button = event.target.closest("[data-id]");
    if (!button) return;

    const student = students.find(item => item.id === button.dataset.id);
    if (!student) return;

    if (confirm(`Delete ${student.firstName} ${student.lastName}'s record?`)) {
        students = students.filter(item => item.id !== student.id);
        saveStudents();
        renderStudents();
        showMessage("Student record deleted.");
    }
});

searchInput.addEventListener("input", renderStudents);
markInputs.forEach(input => input.addEventListener("input", updateResultPreview));
studentForm.addEventListener("reset", function () {
    setTimeout(function () {
        showMessage("");
        updateResultPreview();
    }, 0);
});

renderStudents();
updateResultPreview();
