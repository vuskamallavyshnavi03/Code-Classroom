/* ==========================================================
   CODE CLASSROOM
   HTML QUIZ
========================================================== */

/* ==========================================================
   QUESTIONS
========================================================== */

const quizData = [

{
question:"What does HTML stand for?",
options:[
"Hyper Text Markup Language",
"Hyper Transfer Markup Language",
"Home Tool Markup Language",
"Hyperlink Text Management Language"
],
answer:0
},

{
question:"Which HTML tag creates the largest heading?",
options:[
"<h6>",
"<heading>",
"<h1>",
"<head>"
],
answer:2
},

{
question:"Which tag is used to insert a line break?",
options:[
"<break>",
"<lb>",
"<br>",
"<newline>"
],
answer:2
},

{
question:"Which tag is used to create a hyperlink?",
options:[
"<link>",
"<href>",
"<a>",
"<url>"
],
answer:2
},

{
question:"Which attribute specifies the destination of a link?",
options:[
"src",
"href",
"link",
"path"
],
answer:1
},

{
question:"Which tag is used to insert an image?",
options:[
"<picture>",
"<img>",
"<image>",
"<src>"
],
answer:1
},

{
question:"Which attribute specifies image location?",
options:[
"href",
"src",
"path",
"url"
],
answer:1
},

{
question:"Which HTML element creates an unordered list?",
options:[
"<ol>",
"<ul>",
"<list>",
"<li>"
],
answer:1
},

{
question:"Which tag represents a table row?",
options:[
"<td>",
"<table>",
"<th>",
"<tr>"
],
answer:3
},

{
question:"Which input type hides entered characters?",
options:[
"text",
"password",
"hidden",
"email"
],
answer:1
},

{
question:"Which HTML tag contains metadata?",
options:[
"<body>",
"<meta>",
"<head>",
"<title>"
],
answer:2
},

{
question:"Which tag is used for inserting videos?",
options:[
"<movie>",
"<media>",
"<video>",
"<mp4>"
],
answer:2
},

{
question:"Which tag creates a form?",
options:[
"<input>",
"<form>",
"<fieldset>",
"<label>"
],
answer:1
},

{
question:"Which HTML version introduced semantic tags?",
options:[
"HTML2",
"HTML3",
"HTML4",
"HTML5"
],
answer:3
},

{
question:"Which semantic tag represents navigation links?",
options:[
"<section>",
"<header>",
"<nav>",
"<footer>"
],
answer:2
}

];

/* ==========================================================
VARIABLES
========================================================== */

let currentQuestion = 0;
let score = 0;
let answers = new Array(quizData.length).fill(null);
let timerInterval;
let timeLeft = 20 * 60;

/* ==========================================================
ELEMENTS
========================================================== */

const hero = document.querySelector(".hero");
const quizSection = document.getElementById("quizSection");
const resultSection = document.getElementById("resultSection");

const startQuiz = document.getElementById("startQuiz");

const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");

const optionsContainer = document.getElementById("options");

const progressFill = document.getElementById("progressFill");

const timer = document.getElementById("timer");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");

const scoreText = document.getElementById("scoreText");
const scoreMessage = document.getElementById("scoreMessage");

/* ==========================================================
START QUIZ
========================================================== */

startQuiz.addEventListener("click", () => {

hero.classList.add("hidden");

quizSection.classList.remove("hidden");

currentQuestion = 0;

answers.fill(null);

timeLeft = 20 * 60;

loadQuestion();

startTimer();

});
/* ==========================================================
LOAD QUESTION
========================================================== */

function loadQuestion() {

const q = quizData[currentQuestion];

questionNumber.textContent =
`Question ${currentQuestion + 1} of ${quizData.length}`;

questionText.textContent =
q.question;

optionsContainer.innerHTML = "";

q.options.forEach((text, index) => {

const option = document.createElement("div");

option.className = "option";

if (answers[currentQuestion] === index) {

option.classList.add("selected");

}

option.innerHTML = `

<div class="option-letter">
${String.fromCharCode(65 + index)}
</div>

<div class="option-text"></div>

`;

option.querySelector(".option-text").textContent = text;

option.addEventListener("click", () => {

answers[currentQuestion] = index;

loadQuestion();

});

optionsContainer.appendChild(option);

});

updateProgress();

updateButtons();

}

/* ==========================================================
PROGRESS BAR
========================================================== */

function updateProgress() {

const percent =
((currentQuestion + 1) / quizData.length) * 100;

progressFill.style.width =
percent + "%";

}

/* ==========================================================
BUTTONS
========================================================== */

function updateButtons() {

prevBtn.disabled =
currentQuestion === 0;

if (currentQuestion === quizData.length - 1) {

nextBtn.style.display = "none";

submitBtn.style.display = "inline-flex";

}

else {

nextBtn.style.display = "inline-flex";

submitBtn.style.display = "none";

}

}

/* ==========================================================
PREVIOUS BUTTON
========================================================== */

prevBtn.addEventListener("click", () => {

if (currentQuestion > 0) {

currentQuestion--;

loadQuestion();

}

});

/* ==========================================================
NEXT BUTTON
========================================================== */

nextBtn.addEventListener("click", () => {

if (answers[currentQuestion] === null) {

alert("Please select an answer before continuing.");

return;

}

if (currentQuestion < quizData.length - 1) {

currentQuestion++;

loadQuestion();

}

});
/* ==========================================================
TIMER
========================================================== */

function startTimer() {

clearInterval(timerInterval);

timerInterval = setInterval(() => {

const minutes = Math.floor(timeLeft / 60);

const seconds = timeLeft % 60;

timer.textContent =
`${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;

timeLeft--;

if(timeLeft < 0){

clearInterval(timerInterval);

submitQuiz();

}

},1000);

}

/* ==========================================================
SUBMIT QUIZ
========================================================== */

submitBtn.addEventListener("click", () => {

if(answers[currentQuestion] === null){

alert("Please select an answer before submitting.");

return;

}

submitQuiz();

});

function submitQuiz(){

clearInterval(timerInterval);

score = 0;

quizData.forEach((question,index)=>{

if(answers[index] === question.answer){

score++;

}

});

showResult();

}

/* ==========================================================
SHOW RESULT
========================================================== */

function showResult(){

quizSection.classList.add("hidden");

resultSection.classList.remove("hidden");

scoreText.textContent =
`${score} / ${quizData.length}`;

const percentage =
Math.round((score / quizData.length) * 100);

if(percentage === 100){

scoreMessage.innerHTML =
"🏆 Perfect Score! You are an HTML Master!";

}

else if(percentage >= 80){

scoreMessage.innerHTML =
"🎉 Excellent! Outstanding Performance.";

}

else if(percentage >= 60){

scoreMessage.innerHTML =
"👍 Good Job! Keep Practicing.";

}

else if(percentage >= 40){

scoreMessage.innerHTML =
"🙂 Nice Attempt! Practice More.";

}

else{

scoreMessage.innerHTML =
"💪 Don't Give Up! Try Again.";

}

}

/* ==========================================================
KEYBOARD SUPPORT
========================================================== */

document.addEventListener("keydown",(e)=>{

if(quizSection.classList.contains("hidden")) return;

if(e.key==="ArrowRight"){

if(currentQuestion<quizData.length-1){

if(answers[currentQuestion]!==null){

currentQuestion++;

loadQuestion();

}

}

}

if(e.key==="ArrowLeft"){

if(currentQuestion>0){

currentQuestion--;

loadQuestion();

}

}

});

/* ==========================================================
END OF FILE
========================================================== */

