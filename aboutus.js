// =============================
// Mobile Hamburger Menu
// =============================

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const menuIcon = document.querySelector(".hamburger i");

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    if (navMenu.classList.contains("active")) {
        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-xmark");     
    } else {
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
    }
});

// =============================
// Close Menu When Clicking Link
// =============================

document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
    });
});

// =============================
// Sticky Navigation Shadow
// =============================

window.addEventListener("scroll", () => {
    const header = document.querySelector(".header");

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow = "0 3px 12px rgba(0,0,0,0.08)";
    }
});