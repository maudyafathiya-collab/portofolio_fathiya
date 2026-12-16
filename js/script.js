// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");

  const icon = menuToggle.querySelector("i");

  if (navMenu.classList.contains("show")) {
    icon.classList.replace("bi-list", "bi-x-lg");
  } else {
    icon.classList.replace("bi-x-lg", "bi-list");
  }
});

// Tutup menu setelah link diklik
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");

    const icon = menuToggle.querySelector("i");
    icon.classList.replace("bi-x-lg", "bi-list");
  });
});

// ==============================
// SCROLL REVEAL ANIMATION
// ==============================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
  }
);

revealElements.forEach((element) => {
  observer.observe(element);
});

// ==============================
// ACTIVE NAVIGATION
// ==============================

const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    const sectionBottom = sectionTop + section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
});

// ==============================
// AUTOMATIC FOOTER YEAR
// ==============================

document.getElementById("year").textContent = new Date().getFullYear();



document.addEventListener("DOMContentLoaded", function () {
  const themeToggle = document.getElementById("themeToggle");

  // Pastikan tombol ditemukan
  if (!themeToggle) {
    console.error("Tombol tema tidak ditemukan!");
    return;
  }

  const themeIcon = themeToggle.querySelector("i");

  // Ambil tema tersimpan
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  }

  // Fungsi mengatur ikon
  function updateThemeIcon() {
    if (document.body.classList.contains("light-mode")) {
      themeIcon.className = "bi bi-sun-fill";
    } else {
      themeIcon.className = "bi bi-moon-stars-fill";
    }
  }

  updateThemeIcon();

  // Tombol pergantian tema
  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    const currentTheme = document.body.classList.contains("light-mode")
      ? "light"
      : "dark";

    localStorage.setItem("theme", currentTheme);

    updateThemeIcon();

    console.log("Tema sekarang:", currentTheme);
  });
});

