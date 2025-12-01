function loadHTML(id, file) {
    fetch(file)
        .then(response => response.text())
        .then(data => {
            document.getElementById(id).innerHTML = data;
        });
}


loadHTML("navbar", "components/navbar.html");
loadHTML("header", "components/header.html");
loadHTML("projects", "components/projects.html");
loadHTML("recommendation", "components/recommendation.html");
loadHTML("contact", "components/contact.html");
loadHTML("footer", "components/footer.html");



setTimeout(() => {
    const navLinks = document.querySelectorAll(".nav-link");

    if (navLinks.length > 0) {
        navLinks[0].classList.add("active");
    }

    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            navLinks.forEach(l => l.classList.remove("active"));
            this.classList.add("active");
        });
    });
}, 200);



document.addEventListener("DOMContentLoaded", () => {
    const reviewTrack = document.querySelector(".review-track");

    if (reviewTrack) {
        reviewTrack.addEventListener("mouseenter", () => {
            reviewTrack.style.animationPlayState = "paused";
        });

        reviewTrack.addEventListener("mouseleave", () => {
            reviewTrack.style.animationPlayState = "running";
        });
    }
});



setTimeout(() => {
    const menuBtn = document.querySelector(".menu button");
    const closeBtn = document.querySelector(".cross button");
    const verticalMenu = document.querySelector(".vertical");

    // if navbar still not loaded, do nothing
    if (!menuBtn || !closeBtn || !verticalMenu) return;

    menuBtn.addEventListener("click", () => {
        console.log("open Btn click");
        verticalMenu.classList.add("active");
    });

    closeBtn.addEventListener("click", () => {
        console.log("close Btn click");
        verticalMenu.classList.remove("active");
    });
}, 300);  // enough time for navbar to load
