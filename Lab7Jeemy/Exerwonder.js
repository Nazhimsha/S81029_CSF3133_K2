// 4. Automatic Slideshow
let slideIndex = 0;
showSlides();

function showSlides() {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");

    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active-dot", "");
    }

    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].className += " active-dot";

    // Switch slide every 3.5 seconds
    setTimeout(showSlides, 3500);
}

// 6. Interactive Progress Bar
let completedSessions = 13;
const totalGoal = 20;

function completeWorkout() {
    if (completedSessions < totalGoal) {
        completedSessions++;
        let percent = Math.round((completedSessions / totalGoal) * 100);

        let bar = document.getElementById("myBar");
        bar.style.width = percent + "%";
        bar.innerHTML = percent + "%";

        document.getElementById("sessionCount").innerText = completedSessions;
    } else {
        alert("Awesome work! You completed all 20 workouts in the 30-day challenge!");
    }
}

// 7. Collapsible FAQ Section
let coll = document.getElementsByClassName("collapsible");

for (let i = 0; i < coll.length; i++) {
    coll[i].addEventListener("click", function () {
        this.classList.toggle("active-faq");
        let content = this.nextElementSibling;
        if (content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
}

// Member Login Alert
function handleMemberLogin(event) {
    event.preventDefault();
    alert("Check-in successful! Welcome to PulseFit Studio.");
}
