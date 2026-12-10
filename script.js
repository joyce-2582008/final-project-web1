"use strict";

const form = document.getElementById("gradeForm");
const studentNameInput = document.getElementById("studentName");
const nimInput = document.getElementById("nim");
const task1Input = document.getElementById("task1");
const task2Input = document.getElementById("task2");
const task3Input = document.getElementById("task3");
const report = document.getElementById("report");
const feedback = document.getElementById("feedback");
const historyList = document.getElementById("history");

function calculateAverage(score1, score2, score3) {
    return (score1 + score2 + score3) / 3;
}

function determineGrade(roundedScore) {
    if (roundedScore >= 96) return { letter: "A",  point: 4.00 };
    if (roundedScore >= 90) return { letter: "A-", point: 3.67 };
    if (roundedScore >= 86) return { letter: "B+", point: 3.33 };
    if (roundedScore >= 80) return { letter: "B",  point: 3.00 };
    if (roundedScore >= 76) return { letter: "B-", point: 2.67 };
    if (roundedScore >= 70) return { letter: "C+", point: 2.33 };
    if (roundedScore >= 65) return { letter: "C",  point: 2.00 };
    if (roundedScore >= 60) return { letter: "C-", point: 1.67 };
    if (roundedScore >= 55) return { letter: "D+", point: 1.33 };
    if (roundedScore >= 50) return { letter: "D",  point: 1.00 };
    return { letter: "F", point: 0.00 };
}

function isValidScore(rawValue) {
    if (rawValue.trim() === "") {
        return false;
    }
    const score = Number(rawValue);
    return Number.isFinite(score) && score >= 0 && score <= 100;
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const studentName = studentNameInput.value.trim();
    const nim = nimInput.value.trim();
    const raw1 = task1Input.value;
    const raw2 = task2Input.value;
    const raw3 = task3Input.value;

    if (
        studentName === "" ||
        nim === "" ||
        !isValidScore(raw1) ||
        !isValidScore(raw2) ||
        !isValidScore(raw3)
    ) {
        feedback.textContent = "Please enter valid information. All fields are required and scores must be 0-100.";
        feedback.classList.remove("success");
        feedback.classList.add("error");
        report.classList.add("hidden");
        return;
    }

    const average = calculateAverage(Number(raw1), Number(raw2), Number(raw3));
    const roundedAverage = Math.round(average);
    const grade = determineGrade(roundedAverage);

    document.getElementById("resultName").textContent = "Name: " + studentName;
    document.getElementById("resultNim").textContent = "NIM: " + nim;
    document.getElementById("resultAverage").textContent = "Average: " + average.toFixed(2);
    document.getElementById("resultGrade").textContent = "Letter Grade: " + grade.letter;
    document.getElementById("resultPoint").textContent = "Grade Point: " + grade.point.toFixed(2);

    report.classList.remove("hidden");
    feedback.textContent = "Calculation completed";
    feedback.classList.remove("error");
    feedback.classList.add("success");

    const item = document.createElement("li");
    item.textContent =
        studentName + " (" + nim + ") - Average " + average.toFixed(2) +
        " → " + grade.letter + " (" + grade.point.toFixed(2) + ")";
    historyList.prepend(item);
});

form.addEventListener("reset", function () {
    feedback.textContent = "";
    feedback.classList.remove("success", "error");
    report.classList.add("hidden");
});