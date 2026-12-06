/* ==========================================================
   CODE CLASSROOM
   JAVA QUIZ
========================================================== */


/* ==========================================================
   QUESTIONS
========================================================== */

const quizData = [

{
question:"What does Java stand for?",
options:[
"Java is not an acronym",
"Just Another Virtual Application",
"Java Virtual Access",
"Joint Application Virtual Environment"
],
answer:0
},

{
question:"Who developed Java?",
options:[
"James Gosling",
"Dennis Ritchie",
"Guido van Rossum",
"Bjarne Stroustrup"
],
answer:0
},

{
question:"Which keyword is used to create an object in Java?",
options:[
"create",
"object",
"new",
"class"
],
answer:2
},

{
question:"Which method is the entry point of a Java program?",
options:[
"start()",
"main()",
"run()",
"execute()"
],
answer:1
},

{
question:"Which of these is not a primitive data type in Java?",
options:[
"int",
"float",
"String",
"boolean"
],
answer:2
},

{
question:"Which symbol is used for single-line comments in Java?",
options:[
"//",
"/*",
"#",
"<!--"
],
answer:0
},

{
question:"Which keyword is used to inherit a class in Java?",
options:[
"implements",
"extends",
"inherits",
"super"
],
answer:1
},

{
question:"Which keyword refers to the current object in Java?",
options:[
"current",
"self",
"this",
"object"
],
answer:2
},

{
question:"Which collection does not allow duplicate values?",
options:[
"ArrayList",
"LinkedList",
"HashSet",
"Vector"
],
answer:2
},

{
question:"Which access modifier allows access from anywhere?",
options:[
"private",
"default",
"protected",
"public"
],
answer:3
},

{
question:"Which concept allows one interface to have multiple implementations?",
options:[
"Encapsulation",
"Polymorphism",
"Inheritance",
"Compilation"
],
answer:1
},

{
question:"Which keyword is used to prevent inheritance?",
options:[
"static",
"final",
"constant",
"private"
],
answer:1
},

{
question:"Which JVM component converts bytecode into machine code?",
options:[
"Compiler",
"Interpreter",
"JIT Compiler",
"Debugger"
],
answer:2
},

{
question:"Which exception occurs when dividing a number by zero?",
options:[
"NullPointerException",
"ArithmeticException",
"IOException",
"ClassNotFoundException"
],
answer:1
},

{
question:"Which feature makes Java platform independent?",
options:[
"Object-Oriented Programming",
"Bytecode and JVM",
"Multiple inheritance",
"Pointers"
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


const option=document.createElement("div");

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


const minutes=Math.floor(timeLeft/60);

const seconds=timeLeft%60;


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
"🏆 Perfect Score! You are a Java Master!";

}

else if(percentage>=80){

scoreMessage.innerHTML =
"🎉 Excellent! Great Java Knowledge.";

}

else if(percentage>=60){

scoreMessage.innerHTML =
"👍 Good Job! Keep Practicing Java.";

}

else if(percentage>=40){

scoreMessage.innerHTML =
"🙂 Nice Attempt! Learn More Java Concepts.";

}

else{

scoreMessage.innerHTML =
"💪 Keep Practicing Java!";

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