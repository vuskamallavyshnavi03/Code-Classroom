/* =====================================================
   CODE CLASSROOM - PYTHON COURSE JAVASCRIPT
===================================================== */


/* =====================================================
   WEEK ACCORDION TOGGLE
===================================================== */


function toggleWeek(element){


    let days = element.nextElementSibling;


    if(days.style.display==="block"){


        days.style.display="none";


        element.querySelector("span").innerHTML="+";


    }

    else{


        days.style.display="block";


        element.querySelector("span").innerHTML="-";


    }


}






/* =====================================================
   LESSON SHOW / HIDE
===================================================== */


function showLesson(button){


    let lesson = button.nextElementSibling;



    if(lesson.style.display==="block"){


        lesson.style.display="none";


        button.innerHTML="Explore Lesson";


    }


    else{


        lesson.style.display="block";


        button.innerHTML="Hide Lesson";


    }



}