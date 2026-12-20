// MOBILE HAMBURGER MENU

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("show");

    menuBtn.textContent = navbar.classList.contains("show") ? "✕" : "☰";
});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("show");
        menuBtn.textContent = "☰";
    });
});

// DARK AND LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("cafeTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

function updateThemeButton() {
    themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
}

updateThemeButton();

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const currentTheme = document.body.classList.contains("dark") ? "dark" : "light";

    localStorage.setItem("cafeTheme", currentTheme);

    updateThemeButton();
});

// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");
    const successMessage = document.getElementById("successMessage");

    function showError(input, message) {
        const group = input.parentElement;
        group.classList.add("invalid");
        group.querySelector(".error").textContent = message;
    }

    function clearError(input) {
        const group = input.parentElement;
        group.classList.remove("invalid");
        group.querySelector(".error").textContent = "";
    }

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let isValid = true;

        successMessage.textContent = "";

        // NAME VALIDATION

        if (nameInput.value.trim().length < 3) {
            showError(nameInput, "Name must be at least 3 characters.");
            isValid = false;
        } else {
            clearError(nameInput);
        }

        // EMAIL VALIDATION

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(emailInput.value.trim())) {
            showError(emailInput, "Please enter a valid email address.");
            isValid = false;
        } else {
            clearError(emailInput);
        }

        // MESSAGE VALIDATION

        if (messageInput.value.trim().length < 10) {
            showError(messageInput, "Message must be at least 10 characters.");
            isValid = false;
        } else {
            clearError(messageInput);
        }

        // SUCCESS MESSAGE

        if (isValid) {
            successMessage.textContent = "✓ Thank you! Your message has been submitted successfully.";
            contactForm.reset();
        }
    });

    // REMOVE ERRORS WHILE TYPING

    [nameInput, emailInput, messageInput].forEach(input => {
        input.addEventListener("input", () => {
            clearError(input);
            successMessage.textContent = "";
        });
    });
}