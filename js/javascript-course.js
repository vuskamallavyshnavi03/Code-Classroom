/* =====================================================
   CODE CLASSROOM - CSS COURSE JAVASCRIPT
===================================================== */


/* =====================================================
   WEEK ACCORDION
===================================================== */

function toggleWeek(element){

    const days = element.nextElementSibling;
    const icon = element.querySelector("span");

    if(days.style.display === "block"){

        days.style.display = "none";
        icon.innerHTML = "+";

    }
    else{

        days.style.display = "block";
        icon.innerHTML = "-";

    }

}



/* =====================================================
   LESSON ACCORDION
===================================================== */

function showLesson(button){

    const lesson = button.nextElementSibling;

    if(lesson.style.display === "block"){

        lesson.style.display = "none";
        button.innerHTML = "Explore Lesson";

    }
    else{

        lesson.style.display = "block";
        button.innerHTML = "Hide Lesson";

    }

}



/* =====================================================
   AUTO CLOSE OTHER WEEKS (OPTIONAL)
===================================================== */

const weekTitles = document.querySelectorAll(".week-title");

weekTitles.forEach(title => {

    title.addEventListener("click", function(){

        const currentDays = this.nextElementSibling;

        document.querySelectorAll(".days").forEach(days =>{

            if(days !== currentDays){

                days.style.display = "none";

                days.previousElementSibling.querySelector("span").innerHTML = "+";

            }

        });

    });

});



/* =====================================================
   AUTO CLOSE OTHER LESSONS (OPTIONAL)
===================================================== */

const lessonButtons = document.querySelectorAll(".day button");

lessonButtons.forEach(button =>{

    button.addEventListener("click", function(){

        const currentLesson = this.nextElementSibling;

        document.querySelectorAll(".lesson").forEach(lesson=>{

            if(lesson !== currentLesson){

                lesson.style.display = "none";

                lesson.previousElementSibling.innerHTML = "Explore Lesson";

            }

        });

    });

});



/* =====================================================
   PAGE LOAD
===================================================== */

window.onload = function(){

    document.querySelectorAll(".days").forEach(days=>{

        days.style.display = "none";

    });

    document.querySelectorAll(".lesson").forEach(lesson=>{

        lesson.style.display = "none";

    });

};