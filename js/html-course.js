/* =====================================================
   CODE CLASSROOM - HTML COURSE JAVASCRIPT
===================================================== */


/* =====================================================
   TOGGLE WEEK
===================================================== */

function toggleWeek(element){

    let days = element.nextElementSibling;

    if(days.style.display === "block"){

        days.style.display = "none";

        element.querySelector("span").innerHTML = "+";

    }

    else{

        days.style.display = "block";

        element.querySelector("span").innerHTML = "-";

    }

}


/* =====================================================
   TOGGLE LESSON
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