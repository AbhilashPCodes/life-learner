// 1. Fill in the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Make the navbar darker once the user scrolls down
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
