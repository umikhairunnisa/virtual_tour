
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
<<<<<<< HEAD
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
=======
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// ANIMASI SCROLL
const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".about-content, .features-heading, .feature-card, .closing-content"
).forEach(function (element) {
    observer.observe(element);
>>>>>>> d47a43efb53d39a884911c0e9fb6cdcf5d45b11d
});
