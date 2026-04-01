let currentQuestion = 0;

let answers = new Array(questions.length);

// Show student name

let name =
localStorage.getItem("studentName");

document.getElementById("welcomeText")
.innerText = "Welcome " + name;

// Load question

function loadQuestion() {

let q = questions[currentQuestion];

document.getElementById("questionText")
.innerText =
"Q" + (currentQuestion + 1)
+ ": "
+ q.question;

let answersBox =
document.getElementById("answersBox");

answersBox.innerHTML = "";

q.answers.forEach((ans, index) => {

let checked =
answers[currentQuestion] === index
? "checked"
: "";

answersBox.innerHTML +=

`
<label>

<input type="radio"
name="answer"
value="${index}"
${checked}
onclick="saveAnswer(${index})"
>

${ans}

</label><br>

`;

});

// Progress

let progress =
((currentQuestion + 1)
/ questions.length)
* 100;

document.getElementById("progressBar")
.style.width =
progress + "%";

}

// Save answer

function saveAnswer(index) {

answers[currentQuestion] = index;

}

// Next

function nextQuestion() {

if (currentQuestion < questions.length - 1) {

currentQuestion++;

loadQuestion();

}

}

// Previous

function prevQuestion() {

if (currentQuestion > 0) {

currentQuestion--;

loadQuestion();

}

}

// Submit

function submitExam() {

localStorage.setItem(
"studentAnswers",
JSON.stringify(answers)
);

window.location.href =
"result.html";

}

loadQuestion();