// ==========================================
// CODE CLASSROOM - MAIN JAVASCRIPT
// ==========================================


// ==========================================
// DARK MODE
// ==========================================


const themeButton =
document.getElementById("themeButton");


const savedTheme =
localStorage.getItem("codeClassroomTheme");



if(savedTheme === "dark"){

    document.body.classList.add("dark-mode");

    if(themeButton){

        themeButton.textContent="☀️";

    }

}




if(themeButton){


themeButton.addEventListener("click",()=>{


document.body.classList.toggle("dark-mode");



if(document.body.classList.contains("dark-mode")){


themeButton.textContent="☀️";


localStorage.setItem(
"codeClassroomTheme",
"dark"
);


}
else{


themeButton.textContent="🌙";


localStorage.setItem(
"codeClassroomTheme",
"light"
);


}



});


}





// ==========================================
// QUIZ SECTION OPEN
// ==========================================



function showQuizzes(){



const quizSection =
document.getElementById("quizContainer");



if(quizSection){



quizSection.style.display="block";



setTimeout(()=>{


quizSection.scrollIntoView({

behavior:"smooth",

block:"start"

});


},100);



}



}






// ==========================================
// INTERVIEW ANSWER
// ==========================================



const practiceButton =
document.getElementById(
"practiceButton"
);



const practiceAnswer =
document.getElementById(
"practiceAnswer"
);



if(practiceButton && practiceAnswer){



practiceButton.addEventListener(
"click",
()=>{



if(
practiceAnswer.style.display==="none" ||
practiceAnswer.style.display===""

){



practiceAnswer.style.display="block";


practiceButton.textContent=
"Hide Answer";



}

else{


practiceAnswer.style.display="none";


practiceButton.textContent=
"Show Answer";


}



}

);



}








// ==========================================
// FEEDBACK FORM
// ==========================================



const feedbackForm =
document.getElementById(
"feedbackForm"
);



const feedbackStatus =
document.getElementById(
"feedbackStatus"
);





if(feedbackForm){



feedbackForm.addEventListener(
"submit",
(event)=>{



event.preventDefault();




const name =
document.getElementById(
"feedbackName"
).value.trim();




const email =
document.getElementById(
"feedbackEmail"
).value.trim();




const rating =
document.getElementById(
"feedbackRating"
).value;





const message =
document.getElementById(
"feedbackMessage"
).value.trim();






if(
name==="" ||
email==="" ||
rating==="" ||
message===""

){



if(feedbackStatus){

feedbackStatus.textContent=
"Please complete all fields.";

feedbackStatus.style.color=
"#dc2626";

}


return;



}







const feedbackData={


name:name,

email:email,

rating:rating,

message:message,

date:
new Date()
.toLocaleDateString()


};






let oldFeedback=[];



try{


oldFeedback =
JSON.parse(
localStorage.getItem(
"codeClassroomFeedback"
)
) || [];



}

catch(error){


oldFeedback=[];


}






oldFeedback.push(
feedbackData
);






localStorage.setItem(

"codeClassroomFeedback",

JSON.stringify(oldFeedback)

);







if(feedbackStatus){


feedbackStatus.textContent =
"🎉 Thank you, "
+name+
"! Your feedback was saved successfully.";



feedbackStatus.style.color=
"#16a34a";


}




feedbackForm.reset();



}

);



}








// ==========================================
// COURSE CARD HOVER
// ==========================================



const courseCards =
document.querySelectorAll(
".course-card"
);



courseCards.forEach((card)=>{



card.addEventListener(
"mouseenter",
()=>{


card.style.zIndex="10";


});




card.addEventListener(
"mouseleave",
()=>{


card.style.zIndex="1";


});



});







// ==========================================
// SCROLL ANIMATION
// ==========================================



const animatedItems =
document.querySelectorAll(

".course-card,"+

".feature-grid article,"+

".career-text,"+

".interview-box,"+

".quiz-card"

);





if(animatedItems.length){



const observer =
new IntersectionObserver(

(entries)=>{


entries.forEach(
(entry)=>{



if(entry.isIntersecting){



entry.target.style.opacity="1";


entry.target.style.transform=
"translateY(0)";


observer.unobserve(
entry.target
);


}



});


},

{

threshold:0.15

}


);






animatedItems.forEach(
(item)=>{


item.style.opacity="0";


item.style.transform=
"translateY(35px)";


item.style.transition=
"0.7s ease";



observer.observe(item);



});


}




// ==========================================
// CERTIFICATE GENERATION
// ==========================================


function showCertificate(){


    const certificateSection =
    document.getElementById("certificateSection");


    if(certificateSection){


        certificateSection.style.display="block";


        certificateSection.scrollIntoView({

            behavior:"smooth"

        });


    }


}





function generateCertificate(){


    const name =
    document.getElementById("studentName").value.trim();


    const email =
    document.getElementById("studentEmail").value.trim();


    const course =
    document.getElementById("courseName").value;



    if(
        name === "" ||
        email === "" ||
        course === ""
    ){

        alert("Please fill all details before generating certificate.");

        return;

    }





    document.getElementById("certificateName")
    .textContent =
    name;



    document.getElementById("certificateCourse")
    .textContent =
    course;



    const today =
    new Date()
    .toLocaleDateString();



    document.getElementById("certificateDate")
    .textContent =
    today;





    document.getElementById("certificate")
    .style.display="block";



    document.getElementById("downloadCertificate")
    .style.display="block";



}



// ==========================================
// DOWNLOAD CERTIFICATE
// ==========================================


const downloadButton =
document.getElementById("downloadCertificate");



if(downloadButton){


downloadButton.addEventListener("click",()=>{


    window.print();


});


}

// ==========================================
// INTERVIEW PREPARATION
// ==========================================


const interviewQuestions =
document.getElementById(
    "interviewQuestions"
);




const interviewData = {


programming:[

{
question:
"What is the difference between Python list and tuple?",

answer:
"List is mutable and can be changed after creation. Tuple is immutable and cannot be changed."
},


{
question:
"What is OOP in Java?",

answer:
"OOP is a programming approach based on objects and classes. It supports concepts like inheritance, polymorphism and encapsulation."
},


{
question:
"What is JavaScript DOM?",

answer:
"DOM allows JavaScript to access and modify HTML elements dynamically."
},


{
question:
"What is a pointer in C?",

answer:
"A pointer is a variable that stores the memory address of another variable."
}

],




dsa:[

{
question:
"What is an array?",

answer:
"An array is a collection of elements stored in continuous memory locations."
},


{
question:
"Difference between stack and queue?",

answer:
"Stack follows LIFO. Queue follows FIFO."
},


{
question:
"What is time complexity?",

answer:
"Time complexity describes how the execution time of an algorithm grows with input size."
}

],





database:[

{
question:
"What is SQL?",

answer:
"SQL is a language used to store, manage and retrieve data from databases."
},


{
question:
"What is normalization?",

answer:
"Normalization organizes database tables to reduce data redundancy."
},


{
question:
"Difference between primary key and foreign key?",

answer:
"Primary key uniquely identifies records. Foreign key creates relationships between tables."
}

],





core:[

{
question:
"What is an operating system?",

answer:
"An OS manages computer hardware and software resources."
},


{
question:
"What is a process?",

answer:
"A process is a program currently under execution."
},


{
question:
"What is polymorphism?",

answer:
"Polymorphism allows objects to take multiple forms."
}

],






hr:[

{
question:
"Tell me about yourself.",

answer:
"Introduce your education, technical skills, projects and career goals."
},


{
question:
"Why should we hire you?",

answer:
"Explain your skills, willingness to learn and how you can contribute to the company."
},


{
question:
"Explain your project.",

answer:
"Describe project objective, technologies used, your role and challenges solved."
}

]


};







function showInterview(category){



if(!interviewQuestions){

return;

}



let title =
category
.toUpperCase();



let html = `

<h2>

${title} Interview Questions

</h2>

`;





interviewData[category].forEach((item,index)=>{



html += `


<div class="interview-question">


<h4>

Q${index+1}. ${item.question}

</h4>


<button

class="show-answer"

onclick="showAnswer(this)"

>

Show Answer

</button>



<p class="answer">

${item.answer}

</p>



</div>



`;



});





interviewQuestions.innerHTML = html;



interviewQuestions.scrollIntoView({

behavior:"smooth"

});


}








function showAnswer(button){



const answer =

button.nextElementSibling;



if(answer.style.display==="block"){


answer.style.display="none";


button.textContent="Show Answer";


}

else{


answer.style.display="block";


button.textContent="Hide Answer";


}


}

// ==========================================
// END OF FILE
// ==========================================