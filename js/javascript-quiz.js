/* ==========================================================
   CODE CLASSROOM
   JAVASCRIPT QUIZ
========================================================== */


/* ==========================================================
   QUESTIONS
========================================================== */

const quizData = [

{
question:"What does JavaScript primarily add to a website?",
options:[
"Database management",
"Interactivity and dynamic behavior",
"Operating system features",
"Server hardware control"
],
answer:1
},

{
question:"Which company developed JavaScript?",
options:[
"Microsoft",
"Netscape",
"Google",
"Oracle"
],
answer:1
},

{
question:"Which keyword is used to declare a variable in modern JavaScript?",
options:[
"var",
"let",
"variable",
"Both let and const"
],
answer:3
},

{
question:"Which symbol is used for single-line comments in JavaScript?",
options:[
"//",
"/*",
"#",
"<!--"
],
answer:0
},

{
question:"Which function is used to print output in the browser console?",
options:[
"print()",
"console.log()",
"display()",
"write()"
],
answer:1
},

{
question:"Which data type represents true or false values?",
options:[
"String",
"Boolean",
"Number",
"Object"
],
answer:1
},

{
question:"Which operator checks both value and data type?",
options:[
"==",
"===",
"=",
"!="
],
answer:1
},

{
question:"Which method adds an element to the end of an array?",
options:[
"push()",
"pop()",
"shift()",
"add()"
],
answer:0
},

{
question:"Which method removes the last element from an array?",
options:[
"remove()",
"delete()",
"pop()",
"shift()"
],
answer:2
},

{
question:"Which keyword is used to create a function in JavaScript?",
options:[
"function",
"def",
"func",
"method"
],
answer:0
},

{
question:"Which object represents the browser window?",
options:[
"document",
"window",
"browser",
"screen"
],
answer:1
},

{
question:"Which method is used to select an element by its id?",
options:[
"getElementById()",
"querySelectorAll()",
"getClass()",
"selectId()"
],
answer:0
},

{
question:"Which event occurs when a user clicks an element?",
options:[
"onchange",
"onclick",
"onload",
"onhover"
],
answer:1
},

{
question:"Which JavaScript feature allows code to run after a delay?",
options:[
"setTimeout()",
"setDelay()",
"wait()",
"delayCode()"
],
answer:0
},

{
question:"Which keyword refers to the current object?",
options:[
"self",
"current",
"this",
"object"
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

const quizSection =
document.getElementById("quizSection");

const resultSection =
document.getElementById("resultSection");

const startQuiz =
document.getElementById("startQuiz");

const questionNumber =
document.getElementById("questionNumber");

const questionText =
document.getElementById("questionText");

const optionsContainer =
document.getElementById("options");

const progressFill =
document.getElementById("progressFill");

const timer =
document.getElementById("timer");

const prevBtn =
document.getElementById("prevBtn");

const nextBtn =
document.getElementById("nextBtn");

const submitBtn =
document.getElementById("submitBtn");

const scoreText =
document.getElementById("scoreText");

const scoreMessage =
document.getElementById("scoreMessage");


/* ==========================================================
START QUIZ
========================================================== */

startQuiz.addEventListener("click",()=>{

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

function loadQuestion(){

const q = quizData[currentQuestion];


questionNumber.textContent =
`Question ${currentQuestion+1} of ${quizData.length}`;


questionText.textContent =
q.question;


optionsContainer.innerHTML="";


q.options.forEach((text,index)=>{


const option =
document.createElement("div");


option.className="option";


if(answers[currentQuestion]===index){

option.classList.add("selected");

}


option.innerHTML=`

<div class="option-letter">
${String.fromCharCode(65+index)}
</div>

<div class="option-text"></div>

`;


option.querySelector(".option-text").textContent=text;


option.addEventListener("click",()=>{


answers[currentQuestion]=index;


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

function updateProgress(){

const percent =
((currentQuestion+1)/quizData.length)*100;


progressFill.style.width =
percent+"%";

}


/* ==========================================================
BUTTONS
========================================================== */

function updateButtons(){

prevBtn.disabled =
currentQuestion===0;


if(currentQuestion===quizData.length-1){

nextBtn.style.display="none";

submitBtn.style.display="inline-flex";

}

else{

nextBtn.style.display="inline-flex";

submitBtn.style.display="none";

}

}


/* ==========================================================
PREVIOUS
========================================================== */

prevBtn.addEventListener("click",()=>{

if(currentQuestion>0){

currentQuestion--;

loadQuestion();

}

});


/* ==========================================================
NEXT
========================================================== */

nextBtn.addEventListener("click",()=>{


if(answers[currentQuestion]===null){

alert("Please select an answer before continuing.");

return;

}


if(currentQuestion<quizData.length-1){

currentQuestion++;

loadQuestion();

}

});


/* ==========================================================
TIMER
========================================================== */

function startTimer(){

clearInterval(timerInterval);


timerInterval=setInterval(()=>{


const minutes =
Math.floor(timeLeft/60);


const seconds =
timeLeft%60;


timer.textContent =
`${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;


timeLeft--;


if(timeLeft<0){

clearInterval(timerInterval);

submitQuiz();

}


},1000);

}


/* ==========================================================
SUBMIT QUIZ
========================================================== */

submitBtn.addEventListener("click",()=>{


if(answers[currentQuestion]===null){

alert("Please select an answer before submitting.");

return;

}


submitQuiz();

});


function submitQuiz(){

clearInterval(timerInterval);


score=0;


quizData.forEach((question,index)=>{


if(answers[index]===question.answer){

score++;

}

});


showResult();

}


/* ==========================================================
RESULT
========================================================== */

function showResult(){

quizSection.classList.add("hidden");

resultSection.classList.remove("hidden");


scoreText.textContent =
`${score} / ${quizData.length}`;


const percentage =
Math.round((score/quizData.length)*100);



if(percentage===100){

scoreMessage.innerHTML =
"🏆 Perfect Score! You are a JavaScript Master!";

}

else if(percentage>=80){

scoreMessage.innerHTML =
"🎉 Excellent! Great JavaScript Knowledge.";

}

else if(percentage>=60){

scoreMessage.innerHTML =
"👍 Good Job! Keep Practicing JavaScript.";

}

else if(percentage>=40){

scoreMessage.innerHTML =
"🙂 Nice Attempt! Improve Your JavaScript Skills.";

}

else{

scoreMessage.innerHTML =
"💪 Keep Learning JavaScript!";

}

}


/* ==========================================================
KEYBOARD SUPPORT
========================================================== */

document.addEventListener("keydown",(e)=>{


if(quizSection.classList.contains("hidden"))
return;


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