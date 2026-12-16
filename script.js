
// MENU MOBILE
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");

    if (navMenu.classList.contains("active")) {
        menuToggle.innerHTML = "✕";
        menuToggle.setAttribute("aria-label", "Tutup menu");
    } else {
        menuToggle.innerHTML = "☰";
        menuToggle.setAttribute("aria-label", "Buka menu");
    }
});


// TUTUP MENU SETELAH LINK DIKLIK
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
        menuToggle.innerHTML = "☰";
        menuToggle.setAttribute("aria-label", "Buka menu");
    });
});


// ANIMASI SAAT SCROLL
const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".about-content, .about-image, .facility-card, .tour-box"
).forEach(function (element) {
    element.classList.add("reveal");
    observer.observe(element);
});


// TAHUN OTOMATIS
const footerText = document.querySelector(".footer-content > p");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} Laboratorium Teknik Sipil. All Rights Reserved.`;
}
