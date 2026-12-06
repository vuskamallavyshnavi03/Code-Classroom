/* ==========================================================
   CODE CLASSROOM
   CSS QUIZ
========================================================== */


/* ==========================================================
   QUESTIONS
========================================================== */

const quizData = [

{
question:"What does CSS stand for?",
options:[
"Cascading Style Sheets",
"Computer Style Sheets",
"Creative Style Syntax",
"Colorful Style Sheets"
],
answer:0
},

{
question:"Which HTML tag is used to link an external CSS file?",
options:[
"<style>",
"<css>",
"<link>",
"<script>"
],
answer:2
},

{
question:"Which CSS property is used to change text color?",
options:[
"font-color",
"text-color",
"color",
"background-color"
],
answer:2
},

{
question:"Which symbol is used to select an element by id in CSS?",
options:[
".",
"#",
"*",
"@"
],
answer:1
},

{
question:"Which symbol is used to select a class in CSS?",
options:[
"#",
".",
"*",
"&"
],
answer:1
},

{
question:"Which CSS property controls the size of text?",
options:[
"text-size",
"font-size",
"font-style",
"text-style"
],
answer:1
},

{
question:"Which CSS property is used to change the background color?",
options:[
"color",
"background",
"background-color",
"bg-color"
],
answer:2
},

{
question:"Which property is used to add space inside an element?",
options:[
"margin",
"padding",
"spacing",
"border"
],
answer:1
},

{
question:"Which property is used to add space outside an element?",
options:[
"padding",
"margin",
"outline",
"spacing"
],
answer:1
},

{
question:"Which CSS layout system is used for one-dimensional layouts?",
options:[
"Grid",
"Flexbox",
"Float",
"Position"
],
answer:1
},

{
question:"Which CSS property is used to make a container a flex container?",
options:[
"display:flex",
"flex:true",
"position:flex",
"layout:flex"
],
answer:0
},

{
question:"Which CSS property changes the order of flex items?",
options:[
"flex-order",
"order",
"item-order",
"position"
],
answer:1
},

{
question:"Which CSS property is used to create rounded corners?",
options:[
"corner-radius",
"border-round",
"border-radius",
"radius"
],
answer:2
},

{
question:"Which CSS property controls how an element is positioned?",
options:[
"position",
"location",
"place",
"align"
],
answer:0
},

{
question:"Which CSS feature is used to create responsive designs?",
options:[
"Animations",
"Media Queries",
"Transitions",
"Selectors"
],
answer:1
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

currentQuestion=0;

answers.fill(null);

timeLeft=20*60;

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


/* FIX FOR CSS CODE TEXT DISPLAY */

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
PROGRESS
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
SUBMIT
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
"🏆 Perfect Score! You are a CSS Master!";

}

else if(percentage>=80){

scoreMessage.innerHTML =
"🎉 Excellent! Great CSS Knowledge.";

}

else if(percentage>=60){

scoreMessage.innerHTML =
"👍 Good Job! Keep Learning CSS.";

}

else if(percentage>=40){

scoreMessage.innerHTML =
"🙂 Nice Attempt! Practice More CSS.";

}

else{

scoreMessage.innerHTML =
"💪 Keep Practicing CSS!";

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