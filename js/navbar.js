// js/navbar.js — បើក/បិទ Menu លើទូរស័ព្ទ
const toggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu");

function setOpen(open) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.textContent = open ? "✕" : "☰";
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

toggle.addEventListener("click", function () {
    setOpen(!menu.classList.contains("open"));
});

// សម្រាប់ Demo៖ navbar.html#open បើក Menu ស្រាប់
if (location.hash === "#open") setOpen(true);
