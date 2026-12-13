/* =========================
   ENHANCED VISUAL ANIMATIONS
   - Hero mouse parallax
   - Soft background movement
   - Skill card tilt effect
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    return;
  }

  const heroImageWrapper = document.querySelector(".hero-image-wrapper");
  const heroOrbits = document.querySelectorAll(".hero-orbit");
  const floatingBadges = document.querySelectorAll(".floating-badge");
  const glowOne = document.querySelector(".blur1");
  const glowTwo = document.querySelector(".blur2");
  const skillCards = document.querySelectorAll(".skill-card");

  /**
   * Gives the hero illustration a small parallax movement
   * based on the cursor position.
   */
  if (heroImageWrapper) {
    heroImageWrapper.addEventListener("mousemove", (event) => {
      const bounds = heroImageWrapper.getBoundingClientRect();
      const positionX = (event.clientX - bounds.left) / bounds.width - 0.5;
      const positionY = (event.clientY - bounds.top) / bounds.height - 0.5;

      heroImageWrapper.style.transform =
        `perspective(900px) rotateY(${positionX * 6}deg) rotateX(${positionY * -6}deg)`;

      heroOrbits.forEach((orbit, index) => {
        const movement = (index + 1) * 7;

        orbit.style.transform =
          `translate(${positionX * movement}px, ${positionY * movement}px)`;
      });

      floatingBadges.forEach((badge, index) => {
        const movement = (index + 1) * 13;

        badge.style.transform =
          `translate(${positionX * movement}px, ${positionY * movement}px)`;
      });
    });

    heroImageWrapper.addEventListener("mouseleave", () => {
      heroImageWrapper.style.transform = "";

      heroOrbits.forEach((orbit) => {
        orbit.style.transform = "";
      });

      floatingBadges.forEach((badge) => {
        badge.style.transform = "";
      });
    });
  }

  /**
   * Creates a lightweight tilt effect for technology cards.
   */
  skillCards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const bounds = card.getBoundingClientRect();
      const positionX = (event.clientX - bounds.left) / bounds.width - 0.5;
      const positionY = (event.clientY - bounds.top) / bounds.height - 0.5;

      card.style.transform =
        `translateY(-9px) perspective(700px) rotateX(${positionY * -7}deg) rotateY(${positionX * 7}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  /**
   * Softly shifts the background glow according to cursor movement.
   */
  document.addEventListener("mousemove", (event) => {
    const positionX = event.clientX / window.innerWidth - 0.5;
    const positionY = event.clientY / window.innerHeight - 0.5;

    if (glowOne) {
      glowOne.style.transform =
        `translate(${positionX * 25}px, ${positionY * 25}px)`;
    }

    if (glowTwo) {
      glowTwo.style.transform =
        `translate(${positionX * -25}px, ${positionY * -25}px)`;
    }
  });
});