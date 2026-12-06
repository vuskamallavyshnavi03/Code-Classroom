/* ==========================================================
   CODE CLASSROOM
   C LANGUAGE QUIZ
========================================================== */


/* ==========================================================
   QUESTIONS
========================================================== */

const quizData = [

{
question:"What does C language stand for?",
options:[
"Common Programming Language",
"C does not stand for anything",
"Computer Programming Language",
"Central Programming Language"
],
answer:1
},

{
question:"Who developed the C language?",
options:[
"James Gosling",
"Dennis Ritchie",
"Bjarne Stroustrup",
"Guido van Rossum"
],
answer:1
},

{
question:"Which header file is required for printf() function?",
options:[
"stdlib.h",
"math.h",
"stdio.h",
"string.h"
],
answer:2
},

{
question:"Which symbol is used to end a statement in C?",
options:[
".",
":",
";",
","
],
answer:2
},

{
question:"Which function is the starting point of a C program?",
options:[
"start()",
"main()",
"begin()",
"run()"
],
answer:1
},

{
question:"Which data type is used to store whole numbers in C?",
options:[
"float",
"int",
"char",
"double"
],
answer:1
},

{
question:"Which operator is used to get the address of a variable?",
options:[
"*",
"&",
"#",
"@"
],
answer:1
},

{
question:"Which operator is used for multiplication in C?",
options:[
"x",
"*",
"%",
"multiply"
],
answer:1
},

{
question:"Which loop executes at least once even if the condition is false?",
options:[
"for loop",
"while loop",
"do-while loop",
"nested loop"
],
answer:2
},

{
question:"Which keyword is used to declare a constant variable in C?",
options:[
"const",
"constant",
"final",
"static"
],
answer:0
},

{
question:"Which function is used to read formatted input in C?",
options:[
"printf()",
"scanf()",
"input()",
"read()"
],
answer:1
},

{
question:"Which symbol represents a pointer in C?",
options:[
"&",
"*",
"#",
"$"
],
answer:1
},

{
question:"Which storage class keeps a variable value between function calls?",
options:[
"auto",
"register",
"static",
"extern"
],
answer:2
},

{
question:"Which data structure stores elements of the same type in C?",
options:[
"Array",
"Class",
"Object",
"Package"
],
answer:0
},

{
question:"Which statement is used to exit from a loop in C?",
options:[
"stop",
"exit",
"break",
"continue"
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


const option = document.createElement("div");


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
PREVIOUS BUTTON
========================================================== */

prevBtn.addEventListener("click",()=>{

if(currentQuestion>0){

currentQuestion--;

loadQuestion();

}

});


/* ==========================================================
NEXT BUTTON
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
"🏆 Perfect Score! You are a C Programming Master!";

}

else if(percentage>=80){

scoreMessage.innerHTML =
"🎉 Excellent! Strong C Language Knowledge.";

}

else if(percentage>=60){

scoreMessage.innerHTML =
"👍 Good Job! Keep Practicing C.";

}

else if(percentage>=40){

scoreMessage.innerHTML =
"🙂 Nice Attempt! Learn More C Concepts.";

}

else{

scoreMessage.innerHTML =
"💪 Keep Practicing C Programming!";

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