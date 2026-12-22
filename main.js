/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("nav-toggle"),
  navClose = document.getElementById("nav-close");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}

if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLinks = document.querySelectorAll(".nav__link");

function linkAction() {
  navMenu.classList.remove("show-menu");
}
navLinks.forEach((n) => n.addEventListener("click", linkAction));

/*=============== ADD BLUR TO HEADER ===============*/
function blurHeader() {
  const header = document.getElementById("header");
  if (!header) return;
  if (window.scrollY >= 50) {
    header.classList.add("blur-header");
  } else {
    header.classList.remove("blur-header");
  }
}
window.addEventListener("scroll", blurHeader, { passive: true });
blurHeader();

/*=============== SHOW SCROLL UP ===============*/
function scrollUp() {
  const scrollUpEl = document.getElementById("scroll-up");
  if (!scrollUpEl) return;
  if (window.scrollY >= 350) {
    scrollUpEl.classList.add("show-scroll");
  } else {
    scrollUpEl.classList.remove("show-scroll");
  }
}
window.addEventListener("scroll", scrollUp, { passive: true });
scrollUp();

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll("section[id]");

function scrollActive() {
  const scrollY = window.scrollY;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 90;
    const sectionId = current.getAttribute("id");
    const sectionLink = document.querySelector(
      `.nav__menu a[href*="#${sectionId}"]`
    );

    if (!sectionLink) return;
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      sectionLink.classList.add("active-link");
    } else {
      sectionLink.classList.remove("active-link");
    }
  });
}
window.addEventListener("scroll", scrollActive, { passive: true });
scrollActive();

/*=============== DARK / LIGHT THEME ===============*/
const themeButton = document.getElementById("theme-button");
const lightTheme = "light-theme";
const sunIcon = "ri-sun-line";
const moonIcon = "ri-moon-line";

function applyTheme(isLight) {
  document.body.classList.toggle(lightTheme, isLight);
  if (!themeButton) return;
  const icon = themeButton.querySelector("i");
  if (icon) {
    icon.classList.toggle(sunIcon, !isLight);
    icon.classList.toggle(moonIcon, isLight);
  }
  themeButton.setAttribute(
    "aria-label",
    isLight ? "Switch to dark mode" : "Switch to light mode"
  );
}

const savedTheme = localStorage.getItem("portfolio-theme");
applyTheme(savedTheme === "light");

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const isLight = !document.body.classList.contains(lightTheme);
    applyTheme(isLight);
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
  });
}

/*=============== SCROLL REVEAL ANIMATION ===============*/
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js-ready");

  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px",
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // Safety fallback: ensure above-the-fold items are immediately visible
  requestAnimationFrame(() => {
    revealElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add("is-visible");
      }
    });
  });
}
