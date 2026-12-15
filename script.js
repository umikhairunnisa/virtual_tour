
// MENU NAVIGASI MOBILE
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("show");

    if (navMenu.classList.contains("show")) {
        menuToggle.setAttribute("aria-expanded", "true");
    } else {
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

// TUTUP MENU SETELAH LINK DIKLIK
const navLinks = navMenu.querySelectorAll("a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// TAHUN OTOMATIS PADA FOOTER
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
});
