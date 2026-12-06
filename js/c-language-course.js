/* =====================================================
   CODE CLASSROOM - C LANGUAGE COURSE JAVASCRIPT
===================================================== */


/* =====================================================
   WEEK ACCORDION TOGGLE
===================================================== */


function toggleWeek(element){


    let days = element.nextElementSibling;

    let icon = element.querySelector("span");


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
   LESSON SHOW / HIDE
===================================================== */


function showLesson(button){


    let lesson = button.nextElementSibling;


    if(lesson.style.display === "block"){


        lesson.style.display = "none";

        button.innerHTML = "Explore Lesson";


    }

    else{


        lesson.style.display = "block";

        button.innerHTML = "Hide Lesson";


    }


}