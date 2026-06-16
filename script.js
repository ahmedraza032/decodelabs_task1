/* =============================================
  Ahmed Raza Portfolio — Vanilla JS
  ============================================= */

(function () {
  "use strict";

  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const siteHeader = document.querySelector(".site-header");
  const navLinks = document.querySelectorAll(".nav-link");

  // ---------- Mobile hamburger ----------
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    navLinks.forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("click", (e) => {
      if (siteHeader && !siteHeader.contains(e.target)) closeMenu();
    });
  }

  function closeMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  // ---------- Header shadow on scroll ----------
  if (siteHeader) {
    window.addEventListener(
      "scroll",
      () => {
        siteHeader.classList.toggle("scrolled", window.scrollY > 20);
      },
      { passive: true },
    );
  }

  // ---------- Active nav link (Intersection Observer) ----------
  const sections = document.querySelectorAll("section[id]");

  if (sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${id}`,
              );
            });
          }
        });
      },
      { threshold: 0.35 },
    );

    sections.forEach((s) => sectionObserver.observe(s));
  }

  // ---------- Scroll-in animations (fade-up) ----------
  const fadeTargets = document.querySelectorAll(
    ".project-card, .skill-category, .about-grid, .contact-grid, .hero-content",
  );

  fadeTargets.forEach((el) => el.classList.add("fade-up"));

  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          fadeObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  fadeTargets.forEach((el) => fadeObserver.observe(el));

  // ---------- Skill bar animation ----------
  const skillFills = document.querySelectorAll(".skill-fill");
  const skillsSection = document.getElementById("skills");

  if (skillsSection && skillFills.length) {
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            skillFills.forEach((fill) => fill.classList.add("animated"));
            skillObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 },
    );

    skillObserver.observe(skillsSection);
  }

  // ---------- Project filter ----------
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // ---------- Contact form validation ----------
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  function setError(fieldId, errorId, msg) {
    const field = document.getElementById(fieldId);
    const err = document.getElementById(errorId);
    if (field) field.classList.add("error");
    if (err) err.textContent = msg;
  }

  function clearError(fieldId, errorId) {
    const field = document.getElementById(fieldId);
    const err = document.getElementById(errorId);
    if (field) field.classList.remove("error");
    if (err) err.textContent = "";
  }

  ["name", "email", "message"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", () => {
      clearError(id, `${id}Error`);
    });
  });

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      clearError("name", "nameError");
      clearError("email", "emailError");
      clearError("message", "messageError");

      if (!name) {
        setError("name", "nameError", "Please enter your full name.");
        valid = false;
      }
      if (!email) {
        setError("email", "emailError", "Please enter your email address.");
        valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("email", "emailError", "Please enter a valid email address.");
        valid = false;
      }
      if (!message) {
        setError("message", "messageError", "Please write your message.");
        valid = false;
      } else if (message.length < 20) {
        setError(
          "message",
          "messageError",
          "Message must be at least 20 characters.",
        );
        valid = false;
      }

      if (valid && formSuccess) {
        formSuccess.hidden = false;
        contactForm.reset();
        setTimeout(() => {
          formSuccess.hidden = true;
        }, 5000);
      }
    });
  }

  // ---------- Back to top button ----------
  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    window.addEventListener(
      "scroll",
      () => {
        backToTop.hidden = window.scrollY < 400;
      },
      { passive: true },
    );

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
