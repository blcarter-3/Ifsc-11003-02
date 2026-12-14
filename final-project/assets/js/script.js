// Select website elements

const body = document.body;
const themeToggle = document.querySelector("#theme-toggle");
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");


// ------------ Dark Mode ------------

if (themeToggle) {

    // Check for a previously saved theme

    try {

        if (localStorage.getItem("theme") === "dark") {
            body.classList.add("dark-mode");
            themeToggle.textContent = "Light Mode";
        }

    } catch (error) {
        // The website still works if browser storage is unavailable.
    }

    themeToggle.hidden = false;

    themeToggle.addEventListener("click", function () {

        body.classList.toggle("dark-mode");

        if (body.classList.contains("dark-mode")) {

            themeToggle.textContent = "Light Mode";

            try {
                localStorage.setItem("theme", "dark");
            } catch (error) {}

        } else {

            themeToggle.textContent = "Dark Mode";

            try {
                localStorage.setItem("theme", "light");
            } catch (error) {}

        }

    });

}


// ------------ Mobile Navigation ------------

if (menuToggle && navLinks) {

    body.classList.add("js-enabled");

    menuToggle.hidden = false;

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("open");

        if (navLinks.classList.contains("open")) {

            menuToggle.textContent = "Close Menu";
            menuToggle.setAttribute("aria-expanded", "true");

        } else {

            menuToggle.textContent = "Menu";
            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

    // Close the menu when the Escape key is pressed

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && navLinks.classList.contains("open")) {

            navLinks.classList.remove("open");
            menuToggle.textContent = "Menu";
            menuToggle.setAttribute("aria-expanded", "false");

            if (window.innerWidth <= 768) {
                menuToggle.focus();
            }

        }

    });

}