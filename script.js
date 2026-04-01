// Dark Mode

const toggle = document.getElementById("modeToggle");

toggle.onclick = () => {

document.body.classList.toggle("dark");

if (document.body.classList.contains("dark")) {

toggle.innerText = "☀️ Light Mode";

} else {

toggle.innerText = "🌙 Dark Mode";

}

};

// Handle Form

document
.getElementById("studentForm")
.addEventListener("submit", function(e) {

e.preventDefault();

let name =
document.getElementById("name").value;

let id =
document.getElementById("id").value;

let section =
document.querySelector(
'input[name="section"]:checked'
).value;

// Save data

localStorage.setItem("studentName", name);
localStorage.setItem("studentId", id);
localStorage.setItem("studentSection", section);

// Welcome message

alert(
"Welcome " + name +
"\nSection: " + section +
"\nGood luck in Embedded System Exam 🚀"
);

// Go to exam page

window.location.href = "exam.html";

});
function showWrongQuestions() {

let wrongList =
document.getElementById("wrongList");

let wrongData =
JSON.parse(
localStorage.getItem("wrongAnswers")
);

wrongData.forEach((item, index) => {

wrongList.innerHTML += `

<div class="wrong-item">

<p><b>Q${index+1}:</b>
${item.question}</p>

<p style="color:red">
Your Answer:
${item.userAnswer}
</p>

<p style="color:green">
Correct Answer:
${item.correctAnswer}
</p>

</div>

`;

});

}

showWrongQuestions();

