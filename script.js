/* ================================
   SCRIPT PRINCIPAL
================================ */

// --- MENU RESPONSIVE ---
const navToggle = document.createElement("button");
navToggle.innerText = "☰";
navToggle.classList.add("nav-toggle");
document.querySelector("nav").prepend(navToggle);

navToggle.addEventListener("click", () => {
  const navLinks = document.querySelector(".nav-lien");
  navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex";
});

// --- SCROLL FLUIDE ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// --- ANIMATION AU SCROLL ---
const revealElements = document.querySelectorAll(
  ".service, .project, .stat-item, .testimonial"
);

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // lancer au chargement

// --- VALIDATION FORMULAIRE ---
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const inputs = form.querySelectorAll("input, textarea");
    let valid = true;

    inputs.forEach(input => {
      if (!input.value.trim()) {
        valid = false;
        input.style.borderColor = "red";
      } else {
        input.style.borderColor = "#ccc";
      }
    });

    if (valid) {
      alert("Message envoyé avec succès !");
      form.reset();
    } else {
      alert("Veuillez remplir tous les champs.");
    }
  });
}