const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeLabel = document.getElementById("theme-label");

function applyTheme(theme) {
    const isDark = theme === "dark";

    document.documentElement.classList.toggle("dark", isDark);

    themeIcon.textContent = isDark ? "☀️" : "🌙";
    themeLabel.textContent = isDark ? "Light" : "Dark";

    localStorage.setItem("linuxscope-theme", theme);
}

themeToggle.addEventListener("click", () => {
    const currentTheme =
        document.documentElement.classList.contains("dark")
            ? "dark"
            : "light";

    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(nextTheme);
});

// Synchronize if the preference changes in another browser tab.
window.addEventListener("storage", (event) => {
    if (event.key === "linuxscope-theme" && event.newValue) {
        applyTheme(event.newValue);
    }
});

// Initialize the button's label and icon.
applyTheme(
    localStorage.getItem("linuxscope-theme") || "dark"
);