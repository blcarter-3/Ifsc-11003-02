
const themeButton = document.querySelector("#theme-toggle");
const root = document.documentElement;

function setTheme(theme) {
    root.dataset.theme = theme;

    themeButton.setAttribute(
        "aria-pressed",
        String(theme === "dark")
    );

    if (theme === "dark") {
        themeButton.textContent = "Light mode";
    } else {
        themeButton.textContent = "Dark mode";
    }
}

let savedTheme = "light";

try {
    savedTheme = localStorage.getItem("mars-rover-theme") || "light";
} catch (error) {
    savedTheme = "light";
}

setTheme(savedTheme === "dark" ? "dark" : "light");

themeButton.addEventListener("click", function () {
    let newTheme;

    if (root.dataset.theme === "dark") {
        newTheme = "light";
    } else {
        newTheme = "dark";
    }

    setTheme(newTheme);

    try {
        localStorage.setItem("mars-rover-theme", newTheme);
    } catch (error) {
        // Theme toggle still works without local storage.
    }
});
