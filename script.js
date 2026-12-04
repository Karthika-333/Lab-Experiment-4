const themeToggle = document.getElementById("themeToggle");

// Check saved theme
const savedTheme = localStorage.getItem("theme") || "light";

// Apply saved theme
document.body.setAttribute("data-theme", savedTheme);

// Update button text
function updateButton() {
    const currentTheme =
        document.body.getAttribute("data-theme");

    if (currentTheme === "dark") {
        themeToggle.textContent = "☀️ Light Mode";
        themeToggle.setAttribute(
            "aria-label", "Switch to light mode"
        );
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
        themeToggle.setAttribute(
            "aria-label", "Switch to dark mode"
        );
    }
}

updateButton();

// Toggle theme
themeToggle.addEventListener("click", function () {

    const currentTheme =
        document.body.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    document.body.setAttribute("data-theme", newTheme);

    localStorage.setItem("theme", newTheme);

    updateButton();
});