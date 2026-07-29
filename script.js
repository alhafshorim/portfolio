// ===============================
// DARK / LIGHT THEME
// ===============================

const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {

    // Load saved theme
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        document.body.classList.remove("light-mode");
        themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }

    // Toggle Theme
    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {

            localStorage.setItem("theme", "light");
            themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';

        } else {

            localStorage.setItem("theme", "dark");
            themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';

        }

    });
}
// ========================================
// PORTFOLIO JAVASCRIPT - PART 2
// Scroll To Top Button
// ========================================

// Select Scroll Button
const scrollTopBtn = document.getElementById("scrollTopBtn");

// Show / Hide Button
window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollTopBtn.style.display = "flex";

    } else {

        scrollTopBtn.style.display = "none";

    }

});

// Scroll To Top
scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});
// ========================================
// PORTFOLIO JAVASCRIPT - PART 3
// Active Navigation Link on Scroll
// ========================================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

function activeMenu() {

    let scrollY = window.pageYOffset;

    sections.forEach(section => {

        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute("id");

        if (
            scrollY >= sectionTop &&
            scrollY < sectionTop + sectionHeight
        ) {

            navLinks.forEach(link => {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(
                `.nav-links a[href="#${sectionId}"]`
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }

        }

    });

}

window.addEventListener("scroll", activeMenu);
window.addEventListener("load", activeMenu);
// ========================================
// PORTFOLIO JAVASCRIPT - PART 4
// Fade-Up Animation on Scroll
// ========================================

// Select All Elements with fade-up Class
const fadeElements = document.querySelectorAll(".fade-up");

// Function
function revealOnScroll() {

    fadeElements.forEach((element) => {

        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {

            element.classList.add("show");

        }

    });

}

// Run on Scroll
window.addEventListener("scroll", revealOnScroll);

// Run on Page Load
window.addEventListener("load", revealOnScroll);
// ========================================
// PORTFOLIO JAVASCRIPT - PART 5
// Typing Text Animation
// ========================================

const typingText = document.getElementById("typing-text");

const professions = [
    "Computer Science Student",
    "Python Programmer",
    "UI/UX Designer"
];

let professionIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentText = professions[professionIndex];

    if (!isDeleting) {

        typingText.textContent = currentText.substring(0, characterIndex++);
        
        if (characterIndex > currentText.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1200);
            return;

        }

    } else {

        typingText.textContent = currentText.substring(0, characterIndex--);

        if (characterIndex < 0) {

            isDeleting = false;
            professionIndex++;

            if (professionIndex >= professions.length) {

                professionIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 60 : 100);

}

typeEffect();
// ========================================
// PORTFOLIO JAVASCRIPT - PART 7
// Navbar Background on Scroll
// ========================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});
// ========================================
// PORTFOLIO JAVASCRIPT - PART 8
// Contact Form Validation
// ========================================

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || subject === "" || message === "") {

            alert("Please fill in all fields.");
            return;

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address.");
            return;

        }

        alert("Message sent successfully!");

        contactForm.reset();

    });

}
// ========================================
// PORTFOLIO JAVASCRIPT - PART 9
// Skills Progress Animation
// ========================================

// Select Progress Bars
const progressBars = document.querySelectorAll(".progress-bar");

function animateSkills() {

    progressBars.forEach((bar) => {

        const progress = bar.getAttribute("data-progress");

        const position = bar.getBoundingClientRect().top;
        const screenPosition = window.innerHeight - 100;

        if (position < screenPosition) {

            bar.style.width = progress + "%";

        }

    });

}

window.addEventListener("scroll", animateSkills);
window.addEventListener("load", animateSkills);

// ========================================
// Counter Animation
// ========================================

const counters = document.querySelectorAll(".counter");

const startCounter = () => {

    counters.forEach(counter => {

        const target = +counter.getAttribute("data-target");

        let count = 0;

        const speed = target / 100;

        function updateCounter() {

            if (count < target) {

                count += speed;
                counter.innerText = Math.ceil(count);

                requestAnimationFrame(updateCounter);

            } else {

                counter.innerText = target;

            }

        }

        updateCounter();

    });

};

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            startCounter();
            observer.disconnect();

        }

    });

});

const statsSection = document.querySelector(".stats");

if (statsSection) {

    observer.observe(statsSection);

}
// ========================================
// PORTFOLIO JAVASCRIPT - PART 10
// Final Effects
// ========================================

// ===============================
// Current Year in Footer
// ===============================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}

// ===============================
// Disable Right Click
// ===============================

document.addEventListener("contextmenu", function (e) {

    e.preventDefault();

});

// ===============================
// Disable F12 / Developer Shortcut
// ===============================

document.addEventListener("keydown", function (e) {

    if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && e.key === "I") ||
        (e.ctrlKey && e.shiftKey && e.key === "J") ||
        (e.ctrlKey && e.key === "U")
    ) {

        e.preventDefault();

    }

});

// ===============================
// Smooth Scroll for Navigation
// ===============================

document.querySelectorAll('.nav-links a').forEach(link => {

    link.addEventListener('click', function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ===============================
// Button Ripple Effect
// ===============================

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const diameter = Math.max(this.clientWidth, this.clientHeight);

        const radius = diameter / 2;

        circle.style.width = circle.style.height = `${diameter}px`;

        circle.style.left = `${e.clientX - this.offsetLeft - radius}px`;

        circle.style.top = `${e.clientY - this.offsetTop - radius}px`;

        circle.classList.add("ripple");

        const ripple = this.querySelector(".ripple");

        if (ripple) {

            ripple.remove();

        }

        this.appendChild(circle);

    });

});

// ===============================
// Console Message
// ===============================

console.log("%cWelcome to Dure Haram Portfolio", "color:#3b82f6; font-size:18px; font-weight:bold;");
console.log("%cDesigned & Developed with HTML, CSS & JavaScript", "color:#22c55e; font-size:14px;");