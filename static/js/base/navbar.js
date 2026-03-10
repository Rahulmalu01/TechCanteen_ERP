const toggleBtn = document.getElementById("themeToggle");
const body = document.body;
// Load saved theme
if (localStorage.getItem("theme") === "light") {
    body.classList.add("light-mode");
    toggleBtn.innerHTML = "☀️ Light";
} else {
    body.classList.add("dark-mode");
    toggleBtn.innerHTML = "🌙 Dark";
}
toggleBtn.addEventListener("click", () => {
    body.classList.toggle("light-mode");
    body.classList.toggle("dark-mode");

    if (body.classList.contains("light-mode")) {
        localStorage.setItem("theme", "light");
        toggleBtn.innerHTML = "☀️ Light";
    } else {
        localStorage.setItem("theme", "dark");
        toggleBtn.innerHTML = "🌙 Dark";
    }
});
