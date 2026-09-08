/* ========================================
SPICE GARDEN WEBSITE JAVASCRIPT
======================================== */

document.addEventListener("DOMContentLoaded", function () {

/* ========================================
   MOBILE NAVIGATION
======================================== */

const menuButton = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", function () {

        navLinks.classList.toggle("show");

    });


    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

        });

    });

}


/* ========================================
   HOME HERO SLIDER
======================================== */

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const prevButton = document.querySelector(".slider-btn.prev");
const nextButton = document.querySelector(".slider-btn.next");


if (slides.length === 0) {
    return;
}


let currentSlide = 0;
let slideTimer;


/* ========================================
   SHOW SLIDE
======================================== */

function showSlide(index) {

    currentSlide =
        (index + slides.length) % slides.length;


    slides.forEach(function (slide, i) {

        slide.classList.toggle(
            "active",
            i === currentSlide
        );

    });


    dots.forEach(function (dot, i) {

        dot.classList.toggle(
            "active",
            i === currentSlide
        );

    });

}


/* ========================================
   NEXT SLIDE
======================================== */

function nextSlide() {

    showSlide(currentSlide + 1);

}


/* ========================================
   PREVIOUS SLIDE
======================================== */

function previousSlide() {

    showSlide(currentSlide - 1);

}


/* ========================================
   AUTOMATIC SLIDER
   EVERY 2 SECONDS
======================================== */

function startSlider() {

    clearInterval(slideTimer);

    slideTimer = setInterval(function () {

        nextSlide();

    }, 3000);

}


/* ========================================
   NEXT BUTTON
======================================== */

if (nextButton) {

    nextButton.addEventListener("click", function () {

        nextSlide();

        startSlider();

    });

}


/* ========================================
   PREVIOUS BUTTON
======================================== */

if (prevButton) {

    prevButton.addEventListener("click", function () {

        previousSlide();

        startSlider();

    });

}


/* ========================================
   DOT BUTTONS
======================================== */

dots.forEach(function (dot, index) {

    dot.addEventListener("click", function () {

        showSlide(index);

        startSlider();

    });

});


/* ========================================
   START WITH FIRST SLIDE
======================================== */

showSlide(0);


/* ========================================
   START AUTOMATIC SLIDER
======================================== */

startSlider();


});

    