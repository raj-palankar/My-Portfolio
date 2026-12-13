/* =========================
   MAIN WEBSITE INTERACTIONS
   - Sticky navbar
   - Mobile navigation
   - Active section highlight
   - Smooth scrolling
   - Magnetic buttons
   - Ripple effect
   - Back to top button
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinksList = document.querySelector(".nav-links");
  const navLinks = document.querySelectorAll(".nav-link");
  const backToTopButton = document.querySelector("#back-to-top");
  const currentYear = document.querySelector("#current-year");
  const sections = document.querySelectorAll("main section[id]");
  const magneticButtons = document.querySelectorAll(".magnetic-btn");

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /**
   * Adds the current year to the footer.
   */
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  /**
   * Opens and closes the mobile navigation menu.
   */
  function closeMobileMenu() {
    if (!menuToggle || !navLinksList) {
      return;
    }

    menuToggle.classList.remove("active");
    navLinksList.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    document.body.classList.remove("no-scroll");
  }

  function toggleMobileMenu() {
    if (!menuToggle || !navLinksList) {
      return;
    }

    const isOpen = navLinksList.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    document.body.classList.toggle("no-scroll", isOpen);
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", toggleMobileMenu);
  }

  /**
   * Smoothly scrolls to in-page navigation targets.
   */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (!targetSection) {
        return;
      }

      event.preventDefault();

      targetSection.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start"
      });

      closeMobileMenu();
    });
  });

  /**
   * Marks the current section in the navigation bar.
   */
  function updateActiveNavigation() {
    const scrollPosition = window.scrollY + 150;
    let activeSectionId = "home";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        activeSectionId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${activeSectionId}`;

      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  /**
   * Updates navbar and back-to-top visibility while scrolling.
   */
  function handleScroll() {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 20);
    }

    if (backToTopButton) {
      backToTopButton.classList.toggle("show", window.scrollY > 500);
    }

    updateActiveNavigation();
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /**
   * Closes the mobile menu when the user clicks outside it.
   */
  document.addEventListener("click", (event) => {
    if (!menuToggle || !navLinksList || !navLinksList.classList.contains("open")) {
      return;
    }

    const clickedInsideMenu = navLinksList.contains(event.target);
    const clickedMenuButton = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedMenuButton) {
      closeMobileMenu();
    }
  });

  /**
   * Resets the menu after returning to desktop layout.
   */
  window.addEventListener("resize", () => {
    if (window.innerWidth > 991) {
      closeMobileMenu();
    }
  });

  /**
   * Magnetic hover movement for CTA buttons.
   */
  if (!prefersReducedMotion) {
    magneticButtons.forEach((button) => {
      button.addEventListener("mousemove", (event) => {
        const buttonBounds = button.getBoundingClientRect();
        const horizontalPosition =
          event.clientX - buttonBounds.left - buttonBounds.width / 2;
        const verticalPosition =
          event.clientY - buttonBounds.top - buttonBounds.height / 2;

        button.style.transform =
          `translate(${horizontalPosition * 0.12}px, ${verticalPosition * 0.16}px)`;
      });

      button.addEventListener("mouseleave", () => {
        button.style.transform = "";
      });
    });
  }

  /**
   * Adds a visual ripple where a button is clicked.
   */
  document.querySelectorAll(".btn").forEach((button) => {
    button.addEventListener("click", (event) => {
      const buttonBounds = button.getBoundingClientRect();
      const ripple = document.createElement("span");

      ripple.className = "ripple";
      ripple.style.left = `${event.clientX - buttonBounds.left}px`;
      ripple.style.top = `${event.clientY - buttonBounds.top}px`;

      button.appendChild(ripple);

      ripple.addEventListener("animationend", () => {
        ripple.remove();
      });
    });
  });

  /**
   * Lets keyboard users close an open navigation menu with Escape.
   */
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });
});