
// MENU NAVIGASI MOBILE
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");

    if (navMenu.classList.contains("active")) {
        menuToggle.innerHTML = "✕";
    } else {
        menuToggle.innerHTML = "☰";
    }
});

// MENUTUP MENU SETELAH MEMILIH NAVIGASI
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
        menuToggle.innerHTML = "☰";
    });
});

// TAHUN OTOMATIS PADA FOOTER
document.getElementById("year").textContent =
    new Date().getFullYear();

// ANIMASI SAAT SECTION MUNCUL
const sections = document.querySelectorAll(
    ".section, .tour-section"
);

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.12
});

sections.forEach(function (section) {
    observer.observe(section);
});
