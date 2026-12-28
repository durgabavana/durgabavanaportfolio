
console.log("Welcome to My Portfolio!");


// =====================================
// 1. MOBILE NAVIGATION MENU
// =====================================

function toggleMenu() {

    const navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");

    document.body.classList.toggle("menu-open");

}


// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        document.getElementById("navLinks")
            .classList.remove("active");

        document.body.classList.remove("menu-open");

    });

});


// =====================================
// 2. TYPING ANIMATION
// =====================================

const words = [
    "Computer Science Student",
    "Programmer",
    "Web Development Learner"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const typing = document.getElementById("typing");

    if (!typing) return;

    const word = words[wordIndex];

    typing.textContent = word.substring(0, charIndex);

    if (!deleting && charIndex < word.length) {

        charIndex++;

        setTimeout(typeEffect, 100);

    }

    else if (!deleting) {

        deleting = true;

        setTimeout(typeEffect, 1000);

    }

    else if (charIndex > 0) {

        charIndex--;

        setTimeout(typeEffect, 50);

    }

    else {

        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        setTimeout(typeEffect, 300);

    }

}

typeEffect();


// =====================================
// 3. DARK MODE / LIGHT MODE
// =====================================

const themeButton = document.getElementById("theme-toggle");

if (themeButton) {

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {

            themeButton.textContent = "🌙";

        }

        else {

            themeButton.textContent = "☀️";

        }

    });

}


// =====================================
// 4. SCROLL ANIMATION
// =====================================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.15

});

sections.forEach((section) => {

    observer.observe(section);

});


// =====================================
// 5. BACK TO TOP BUTTON
// =====================================

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    backToTop.addEventListener("click", function (event) {

        event.preventDefault();

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


// =====================================
// 6. EMAILJS THREE KEYS
// =====================================

// Replace with your actual EmailJS details

const PUBLIC_KEY = "ZlK7qJMY-fw4-zdZO";

const SERVICE_ID = "service_2kgw85m";

const TEMPLATE_ID = "template_gd4bgpo";


// =====================================
// 7. EMAILJS INITIALIZATION
// =====================================

if (typeof emailjs !== "undefined") {

    emailjs.init({

        publicKey: PUBLIC_KEY

    });

}

else {

    console.error("EmailJS library not loaded!");

}


// =====================================
// 8. CONTACT FORM EMAIL SENDING
// =====================================

const contactForm = document.getElementById("contact-form");

const sendButton = document.getElementById("send-btn");

const formStatus = document.getElementById("form-status");


if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Check form validation

        if (!contactForm.reportValidity()) {

            return;

        }

        // Check EmailJS library

        if (typeof emailjs === "undefined") {

            formStatus.textContent =
                "Email service is not available. Please try again later.";

            formStatus.style.color = "red";

            return;

        }

        // Disable button while sending

        sendButton.disabled = true;

        sendButton.textContent = "Sending...";

        formStatus.textContent = "Sending your message...";

        formStatus.style.color = "blue";


        // Send Email using EmailJS

        emailjs.sendForm(

            SERVICE_ID,

            TEMPLATE_ID,

            contactForm,

            {

                publicKey: PUBLIC_KEY

            }

        )

        .then(function (response) {

            console.log("SUCCESS!", response.status, response.text);

            formStatus.textContent =
                "Message sent successfully! Thank you.";

            formStatus.style.color = "green";

            // Clear form after successful sending

            contactForm.reset();

        })

        .catch(function (error) {

            console.error("EMAIL FAILED:", error);

            formStatus.textContent =
                "Message sending failed! Please try again.";

            formStatus.style.color = "red";

        })

        .finally(function () {

            // Enable button again

            sendButton.disabled = false;

            sendButton.textContent = "Send Message";

        });

    });

}
