/*!
* Start Bootstrap - Personal v1.0.1 (https://startbootstrap.com/template-overviews/personal)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-personal/blob/master/LICENSE)
*/
// This file is intentionally blank
// Use this file to add JavaScript to your project
const phrases = [
      "Développeuse créative",
      "Étudiante en Informatique",
      "Passionnée par le Web",
      "Future Ingénieure Logicielle"
    ];

    let i = 0;
    let j = 0;
    let current = "";
    let isDeleting = false;

    function type() {
        current = phrases[i];
        const typedElement = document.getElementById("typed");

        if (!isDeleting) {
            typedElement.textContent = current.slice(0, j++);
        } else {
            typedElement.textContent = current.slice(0, j--);
        }

        if (j === current.length + 1) {
            isDeleting = true;
            setTimeout(type, 1200); // pause avant suppression
            return;
        }

        if (j === 0 && isDeleting) {
            isDeleting = false;
            i = (i + 1) % phrases.length; 
        }

        const speed = isDeleting ? 55 : 90;
        setTimeout(type, speed);
    }

    type();
  document.addEventListener("DOMContentLoaded", () => {
    const reveals = document.querySelectorAll(".reveal");
    const bars = document.querySelectorAll(".progress-bar");

    function animateOnScroll() {
        reveals.forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight - 120) {
                el.classList.add("active");
            }
        });

        bars.forEach(bar => {
            if (bar.getBoundingClientRect().top < window.innerHeight - 100) {
                bar.style.width = bar.dataset.value + "%";
            }
        });
    }

    window.addEventListener("scroll", animateOnScroll);
    animateOnScroll();
  });
var scrollSpy = new bootstrap.ScrollSpy(document.body, {
  target: '#navbarNav',
  offset: 100
});
new Typed('#typed', {
    strings: ["Étudiante en informatique"],
    typeSpeed: 60,
    backSpeed: 40,
    loop: true,
});
