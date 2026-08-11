/* ========================================
FUNNGRO WEBSITE
JAVASCRIPT
======================================== */

/* ========================================
MOBILE NAVIGATION
======================================== */

document.addEventListener("DOMContentLoaded", function () {


const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (!menuButton || !navLinks) {
    console.error("Menu button or navigation links not found.");
    return;
}


/* ========================================
   OPEN / CLOSE MENU
======================================== */

menuButton.addEventListener("click", function (event) {

    event.stopPropagation();

    navLinks.classList.toggle("show");

    const isOpen =
        navLinks.classList.contains("show");

    menuButton.setAttribute(
        "aria-expanded",
        isOpen ? "true" : "false"
    );

    menuButton.setAttribute(
        "aria-label",
        isOpen
            ? "Close navigation menu"
            : "Open navigation menu"
    );

    menuButton.textContent =
        isOpen ? "✕" : "☰";

});


/* ========================================
   CLOSE MENU AFTER CLICKING A LINK
======================================== */

navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        menuButton.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuButton.textContent = "☰";

    });

});


/* ========================================
   CLOSE MENU WHEN CLICKING OUTSIDE
======================================== */

document.addEventListener("click", function (event) {

    if (!navLinks.classList.contains("show")) {
        return;
    }

    if (
        !navLinks.contains(event.target) &&
        !menuButton.contains(event.target)
    ) {

        navLinks.classList.remove("show");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        menuButton.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuButton.textContent = "☰";

    }

});


/* ========================================
   CLOSE MENU WITH ESCAPE KEY
======================================== */

document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        navLinks.classList.contains("show")
    ) {

        navLinks.classList.remove("show");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        menuButton.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuButton.textContent = "☰";

    }

});


});

/* ========================================
CURRENT YEAR
======================================== */

document.addEventListener("DOMContentLoaded", function () {


const yearElements =
    document.querySelectorAll(".copyright p");

yearElements.forEach(function (element) {

    element.textContent =
        `© ${new Date().getFullYear()} Funngro. All rights reserved.`;

});


});
