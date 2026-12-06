/* ==========================================================
   CODE CLASSROOM
   PYTHON QUIZ
========================================================== */


/* ==========================================================
   QUESTIONS
========================================================== */

const quizData = [

{
question:"Who developed Python programming language?",
options:[
"James Gosling",
"Guido van Rossum",
"Dennis Ritchie",
"Brendan Eich"
],
answer:1
},

{
question:"In which year was Python first released?",
options:[
"1989",
"1991",
"2000",
"2005"
],
answer:1
},

{
question:"Which symbol is used for comments in Python?",
options:[
"//",
"/* */",
"#",
"<!-- -->"
],
answer:2
},

{
question:"Which keyword is used to define a function in Python?",
options:[
"function",
"def",
"func",
"define"
],
answer:1
},

{
question:"Which data type stores a collection of key-value pairs?",
options:[
"List",
"Tuple",
"Dictionary",
"Set"
],
answer:2
},

{
question:"Which brackets are used to create a list in Python?",
options:[
"()",
"{}",
"[]",
"<>"
],
answer:2
},

{
question:"Which function is used to display output in Python?",
options:[
"display()",
"print()",
"output()",
"show()"
],
answer:1
},

{
question:"Which keyword is used to create a class in Python?",
options:[
"object",
"class",
"define",
"struct"
],
answer:1
},

{
question:"Which Python data type is immutable?",
options:[
"List",
"Dictionary",
"Set",
"Tuple"
],
answer:3
},

{
question:"Which operator is used for exponentiation in Python?",
options:[
"^",
"**",
"//",
"%%"
],
answer:1
},

{
question:"Which keyword is used to handle exceptions in Python?",
options:[
"try",
"catch",
"error",
"exceptonly"
],
answer:0
},

{
question:"Which function returns the length of an object in Python?",
options:[
"size()",
"length()",
"len()",
"count()"
],
answer:2
},

{
question:"Which statement is used to create a loop over a sequence?",
options:[
"repeat",
"for",
"loop",
"iterate"
],
answer:1
},

{
question:"Which keyword is used to inherit a class in Python?",
options:[
"extends",
"inherit",
"super",
"Python uses class name in parentheses"
],
answer:3
},

{
question:"What is the correct extension of a Python file?",
options:[
".python",
".py",
".p",
".pt"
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
`Question ${currentQuestion + 1} of ${quizData.length}`;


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
"🏆 Perfect Score! You are a Python Master!";


}

else if(percentage>=80){


scoreMessage.innerHTML =
"🎉 Excellent! Great Python Knowledge.";


}

else if(percentage>=60){


scoreMessage.innerHTML =
"👍 Good Job! Keep Practicing Python.";


}

else if(percentage>=40){


scoreMessage.innerHTML =
"🙂 Nice Attempt! Improve Your Python Skills.";


}

else{


scoreMessage.innerHTML =
"💪 Keep Learning Python!";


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