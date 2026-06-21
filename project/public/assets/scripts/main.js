/* =========================================================
   NoiseGuard — main.js
   JavaScript básico para interactividad de la Landing Page
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  setFooterYear();
  initNavbarScroll();
  initMobileNav();
  initSmoothScrollClose();
  initScrollReveal();
  initNoiseGauge();
  initContactForm();
});


function setFooterYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}


function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  const toggleScrolled = () => {
    if (window.scrollY > 12) {
      navbar.classList.add("is-scrolled");
    } else {
      navbar.classList.remove("is-scrolled");
    }
  };

  toggleScrolled();
  window.addEventListener("scroll", toggleScrolled, { passive: true });
}


function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}


function initSmoothScrollClose() {
  const links = document.querySelectorAll(".nav-links a");
  links.forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.remove("nav-open");
      const toggle = document.getElementById("navToggle");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    });
  });
}


function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((el) => observer.observe(el));
}


function initNoiseGauge() {
  const needle = document.getElementById("needle");
  const dbValueEl = document.getElementById("dbValue");
  const dbStatusEl = document.getElementById("dbStatus");
  const zoneNameEl = document.getElementById("zoneName");

  if (!needle || !dbValueEl || !dbStatusEl || !zoneNameEl) return;

  const MIN_DB = 40;
  const MAX_DB = 90;

  const zones = [
    { max: 55, name: "Nivel seguro", color: "#2ecc71" },
    { max: 70, name: "Advertencia", color: "#ffc107" },
    { max: Infinity, name: "Nivel crítico", color: "#ff3b30" },
  ];

  function getZone(db) {
    return zones.find((z) => db <= z.max);
  }

  function render(db) {
    const clamped = Math.min(MAX_DB, Math.max(MIN_DB, db));
    const angle = -90 + ((clamped - MIN_DB) / (MAX_DB - MIN_DB)) * 180;
    needle.style.transform = `rotate(${angle}deg)`;

    const zone = getZone(clamped);
    dbValueEl.textContent = Math.round(clamped);
    dbStatusEl.textContent = zone.name;
    dbStatusEl.style.color = zone.color;
    zoneNameEl.textContent = zone.name;
    zoneNameEl.style.background = `${zone.color}26`;
    zoneNameEl.style.color = zone.color;
  }


  let current = 52;
  render(current);

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) return;

  setInterval(() => {
    // Gentle random walk so the reading feels alive without being erratic
    const drift = (Math.random() - 0.45) * 8;
    current = Math.min(MAX_DB, Math.max(MIN_DB, current + drift));
    render(current);
  }, 2600);
}


function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const statusEl = document.getElementById("formStatus");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorEl = field.querySelector(".error-msg");
    if (message) {
      field.classList.add("has-error");
      errorEl.textContent = message;
    } else {
      field.classList.remove("has-error");
      errorEl.textContent = "";
    }
  }

  function validate() {
    let valid = true;

    if (!nameInput.value.trim()) {
      setError("fieldName", "Ingresa tu nombre.");
      valid = false;
    } else {
      setError("fieldName", "");
    }

    if (!emailInput.value.trim()) {
      setError("fieldEmail", "Ingresa tu correo.");
      valid = false;
    } else if (!EMAIL_REGEX.test(emailInput.value.trim())) {
      setError("fieldEmail", "Ingresa un correo válido.");
      valid = false;
    } else {
      setError("fieldEmail", "");
    }

    if (!messageInput.value.trim()) {
      setError("fieldMessage", "Cuéntanos en qué podemos ayudarte.");
      valid = false;
    } else {
      setError("fieldMessage", "");
    }

    return valid;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    statusEl.classList.remove("success", "error");
    statusEl.textContent = "";

    if (!validate()) {
      statusEl.classList.add("error");
      statusEl.textContent = "Revisa los campos marcados antes de continuar.";
      return;
    }

    // No backend connected yet in this stage of the project.
    // We confirm receipt locally and reset the form.
    statusEl.classList.add("success");
    statusEl.textContent = "¡Gracias! Tu mensaje fue registrado, te contactaremos pronto.";
    form.reset();
  });

  [nameInput, emailInput, messageInput].forEach((input) => {
    input.addEventListener("input", () => {
      if (statusEl.classList.contains("error")) {
        statusEl.classList.remove("error");
        statusEl.textContent = "";
      }
    });
  });
}
