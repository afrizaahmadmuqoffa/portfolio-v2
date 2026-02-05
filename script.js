// ===== ELEMENTS =====
const navbar = document.querySelector(".navbar");
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-links");
const navLinks = document.querySelectorAll(".nav-link");

const heroItems = document.querySelectorAll(".hero-content > *");

// ===== NAVBAR SCROLL =====
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// ===== MOBILE MENU =====
hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  hamburger.innerHTML = navMenu.classList.contains("active")
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// ===== FADE IN OBSERVER =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("appear");
      }
    });
  },
  { threshold: 0.15 },
);

// ===== HERO STAGGER =====
heroItems.forEach((item, i) => {
  item.classList.add("animate-fade-in", `delay-${i}`);
  observer.observe(item);
});

// ===== ABOUT PARAGRAPHS STAGGER =====
document.querySelectorAll(".about-paragraph").forEach((p, i) => {
  p.classList.add("animate-fade-in");
  if (i === 1) p.classList.add("delay-1");
  if (i === 2) p.classList.add("delay-2");
  observer.observe(p);
});

// ===== SKILL TAGS STAGGER =====
document.querySelectorAll(".skill-tag").forEach((tag, i) => {
  tag.classList.add("animate-fade-in");
  if (i < 6) tag.classList.add("delay-1");
  else if (i < 12) tag.classList.add("delay-2");
  else tag.classList.add("delay-3");
  observer.observe(tag);
});

// ===== CONTACT SECTION =====
document
  .querySelectorAll(
    ".connect-intro, .btn-primary, .social-links, .contact-info",
  )
  .forEach((el, i) => {
    el.classList.add("animate-fade-in");
    if (i === 1) el.classList.add("delay-1");
    if (i === 2) el.classList.add("delay-2");
    observer.observe(el);
  });

// ===== GLOBAL FADE-IN (TITLE, DIVIDER, CARD, ETC) =====
document.querySelectorAll(".animate-fade-in").forEach((el) => {
  observer.observe(el);
});
