// Week Accordion

document.querySelectorAll(".week-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        btn.classList.toggle("active");

        const content = btn.nextElementSibling;

        if (content.style.display === "block") {
            content.style.display = "none";
            btn.querySelector("span").textContent = "+";
        } else {
            content.style.display = "block";
            btn.querySelector("span").textContent = "-";
        }

    });

});


// Day Accordion

document.querySelectorAll(".day-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        const lesson = btn.nextElementSibling;

        if (lesson.style.display === "block") {
            lesson.style.display = "none";
            btn.textContent = "Explore Lesson";
        } else {
            lesson.style.display = "block";
            btn.textContent = "Hide Lesson";
        }

    });

});