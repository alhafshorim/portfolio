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

const scrollTopBtn = document.getElementById("scrollTopBtn");

if (scrollTopBtn) {

    window.addEventListener("scroll", () => {
<<<<<<< HEAD
        if (window.scrollY > 250) {
            scrollTopBtn.classList.add("active");
        } else {
            scrollTopBtn.classList.remove("active");
=======
        if (window.scrollY > 300) {
            scrollTopBtn.style.display = "flex";
        } else {
            scrollTopBtn.style.display = "none";
>>>>>>> 69df9714c473ca4df481d87a7f5360072ea2bd80
        }
    });

    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

}

// ========================================
// PORTFOLIO JAVASCRIPT - PART 3
// Active Navigation Link on Scroll
// ========================================

function activeMenu() {

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    if (!sections.length || !navLinks.length) return;

    let current = "";
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    const windowHeight = window.innerHeight;
    const scrollHeight = document.documentElement.scrollHeight;
    const checkPoint = 180; // 180px from top of screen (just below fixed header)

    // 1. Check if scrolled near the bottom of the page (activates Contact / last section)
    if (windowHeight + scrollY >= scrollHeight - 60) {
        current = sections[sections.length - 1].getAttribute("id");
    } 
    // 2. Check if near very top of page (activates Home)
    else if (scrollY < 100) {
        current = sections[0].getAttribute("id");
    } 
    // 3. Find section that currently covers checkPoint on screen
    else {
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= checkPoint && rect.bottom >= checkPoint) {
                current = section.getAttribute("id");
            }
        });
    }

    // Update active class on navigation links
    navLinks.forEach(link => {
        const href = link.getAttribute("href");
        if (current && href === `#${current}`) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

}

window.addEventListener("scroll", activeMenu);
window.addEventListener("load", activeMenu);
window.addEventListener("resize", activeMenu);

// ========================================
// PORTFOLIO JAVASCRIPT - PART 4
// Fade-Up Animation on Scroll
// ========================================

const fadeElements = document.querySelectorAll(".fade-up");

function revealOnScroll() {
    fadeElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {
            element.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// ========================================
// PORTFOLIO JAVASCRIPT - PART 5
// Typing Text Animation
// ========================================

const typingText = document.getElementById("typing-text");

if (typingText) {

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

}

// ========================================
// PORTFOLIO JAVASCRIPT - PART 7
// Navbar Background on Scroll
// ========================================

const header = document.querySelector("header");

if (header) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 80) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}

// ========================================
// PORTFOLIO JAVASCRIPT - PART 8
// Contact Form Validation
// ========================================

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const nameEl = document.getElementById("name");
        const emailEl = document.getElementById("email");
        const subjectEl = document.getElementById("subject");
        const messageEl = document.getElementById("message");

        const name = nameEl ? nameEl.value.trim() : "";
        const email = emailEl ? emailEl.value.trim() : "";
        const subject = subjectEl ? subjectEl.value.trim() : "";
        const message = messageEl ? messageEl.value.trim() : "";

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

if (counters.length > 0) {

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

}

// ========================================
// PORTFOLIO JAVASCRIPT - PART 10
// Final Effects
// ========================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

<<<<<<< HEAD
// React SPA-like Instant Section Jump (Direct Open without slow scrolling)
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            // Direct instant open without slow scrolling
            window.scrollTo({
                top: offsetPosition,
                behavior: "instant"
            });

            // Highlight nav link instantly
            document.querySelectorAll('.nav-links a').forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
=======
// Smooth Scroll for Navigation Links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
>>>>>>> 69df9714c473ca4df481d87a7f5360072ea2bd80
        }
    });
});


// ===============================
// Console Message
// ===============================

<<<<<<< HEAD
// ========================================
// Projects Carousel Control
// ========================================

const projPrevBtn = document.getElementById("proj-prev");
const projNextBtn = document.getElementById("proj-next");
const projectsContainer = document.getElementById("projects-container");

if (projPrevBtn && projNextBtn && projectsContainer) {
    projPrevBtn.addEventListener("click", () => {
        const cardWidth = projectsContainer.querySelector(".project-card")?.offsetWidth || 340;
        projectsContainer.scrollBy({
            left: -(cardWidth + 30),
            behavior: "smooth"
        });
    });

    projNextBtn.addEventListener("click", () => {
        const cardWidth = projectsContainer.querySelector(".project-card")?.offsetWidth || 340;
        projectsContainer.scrollBy({
            left: cardWidth + 30,
            behavior: "smooth"
        });
    });
}

// ========================================
// Education Carousel Control
// ========================================

const eduPrevBtn = document.getElementById("edu-prev");
const eduNextBtn = document.getElementById("edu-next");
const educationContainer = document.getElementById("education-container");

if (eduPrevBtn && eduNextBtn && educationContainer) {
    eduPrevBtn.addEventListener("click", () => {
        const cardWidth = educationContainer.querySelector(".education-card")?.offsetWidth || 340;
        educationContainer.scrollBy({
            left: -(cardWidth + 30),
            behavior: "smooth"
        });
    });

    eduNextBtn.addEventListener("click", () => {
        const cardWidth = educationContainer.querySelector(".education-card")?.offsetWidth || 340;
        educationContainer.scrollBy({
            left: cardWidth + 30,
            behavior: "smooth"
        });
    });
}

// ========================================
// Blog Category Filtering
// ========================================

const filterBtns = document.querySelectorAll(".filter-btn");
const blogCards = document.querySelectorAll(".blog-card");

if (filterBtns.length && blogCards.length) {
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.getAttribute("data-filter");

            blogCards.forEach(card => {
                if (filter === "all" || card.getAttribute("data-category") === filter) {
                    card.style.display = "flex";
                    card.style.animation = "fadeIn 0.5s ease forwards";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });
}

=======
>>>>>>> 69df9714c473ca4df481d87a7f5360072ea2bd80
console.log("%cWelcome to Dure Haram Portfolio", "color:#3b82f6; font-size:18px; font-weight:bold;");
console.log("%cDesigned & Developed with HTML, CSS & JavaScript", "color:#22c55e; font-size:14px;");