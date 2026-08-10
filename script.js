function calculateResult() {

    const name =
        document.getElementById("studentName").value.trim();

    const roll =
        document.getElementById("rollNumber").value.trim();

    const maths =
        Number(document.getElementById("maths").value);

    const physics =
        Number(document.getElementById("physics").value);

    const chemistry =
        Number(document.getElementById("chemistry").value);

    const english =
        Number(document.getElementById("english").value);

    const computer =
        Number(document.getElementById("computer").value);

    const error =
        document.getElementById("error");

    if (
        name === "" ||
        roll === "" ||
        document.getElementById("maths").value === "" ||
        document.getElementById("physics").value === "" ||
        document.getElementById("chemistry").value === "" ||
        document.getElementById("english").value === "" ||
        document.getElementById("computer").value === ""
    ) {

        error.textContent =
            "Please fill in all the fields.";

        document.getElementById("result").style.display =
            "none";

        return;
    }

    const marks = [
        maths,
        physics,
        chemistry,
        english,
        computer
    ];

    if (marks.some(mark => mark < 0 || mark > 100)) {

        error.textContent =
            "Marks must be between 0 and 100.";

        return;
    }

    error.textContent = "";

    const total =
        maths +
        physics +
        chemistry +
        english +
        computer;

    const percentage =
        (total / 500) * 100;

    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 50) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    const passed =
        marks.every(mark => mark >= 35);

    const status =
        passed ? "PASS" : "FAIL";

    document.getElementById("displayName")
        .textContent = name;

    document.getElementById("displayRoll")
        .textContent = roll;

    document.getElementById("total")
        .textContent = total;

    document.getElementById("percentage")
        .textContent = percentage.toFixed(2);

    document.getElementById("grade")
        .textContent = grade;

    document.getElementById("status")
        .textContent = status;

    document.getElementById("result")
        .style.display = "block";
}


function resetForm() {

    document.querySelectorAll("input")
        .forEach(input => {
            input.value = "";
        });

    document.getElementById("result")
        .style.display = "none";

    document.getElementById("error")
        .textContent = "";
}