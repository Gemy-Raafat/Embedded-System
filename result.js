// Get student data

let name =
localStorage.getItem("studentName");

let id =
localStorage.getItem("studentId");

let section =
localStorage.getItem("studentSection");

document.getElementById("resultName")
.innerText = name;

document.getElementById("resultId")
.innerText = id;

document.getElementById("resultSection")
.innerText = section;

// Get answers

let studentAnswers =
JSON.parse(
localStorage.getItem("studentAnswers")
);

// Calculate result

let correct = 0;

questions.forEach((q, index) => {

if (studentAnswers[index] === q.correct) {

correct++;

}

});

let wrong =
questions.length - correct;

let percentage =
Math.round(
(correct / questions.length) * 100
);

// Show result

document.getElementById("scoreText")
.innerText =
"Score: "
+ correct
+ " / "
+ questions.length;

document.getElementById("detailsText")
.innerText =
"Correct: "
+ correct
+ " | Wrong: "
+ wrong
+ " | Percentage: "
+ percentage
+ "%";

// Progress animation

document.getElementById("resultProgress")
.style.width =
percentage + "%";

// Restart

function restartExam() {

localStorage.clear();

window.location.href =
"index.html";

}
